"""Pipshift single-user loopback bridge and agent client. Python 3.9+."""
import argparse
from discovery import discover
from continuity import Continuity
from terminal_preview import preview
from runner import Studio
from office import Office, DESK, LOOK, BOARD_SIZE, environment
import json
import os
from pathlib import Path
import secrets
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from threading import Lock
from urllib.request import urlopen, Request
from urllib.error import HTTPError
from urllib.parse import urlencode, urlsplit, parse_qs

HOST = "127.0.0.1"
PORT = 8765
LOCAL = f"http://{HOST}:{PORT}"
ORIGINS = {LOCAL, "http://127.0.0.1:8080", "https://gabecodez.github.io"}
ASSETS = Path(__file__).resolve().parent / "docs"
TYPES = {"office.html": "text/html", "club.js": "text/javascript", "style.css": "text/css",
         "thought.svg": "image/svg+xml", "thought-tail.svg": "image/svg+xml",
         "logo.svg": "image/svg+xml", "pixelify-sans.woff2": "font/woff2", "nunito.woff2": "font/woff2"}
STATES = ("active", "working", "thinking", "idle", "done")
agents, answers = {}, {}
lock = Lock()
office = Office()


def field(obj, key, limit=128):
    value = obj.get(key)
    if not isinstance(value, str) or not value.strip() or len(value) > limit:
        raise ValueError(key)
    return value.strip()


def handle(method, path, data, rows=None):
    if rows is None:
        rows = list(agents.values())
    if method == "GET" and path == "/environment":
        return 200, environment(office.view(rows), data.get("id"))
    if method == "GET" and path in ("/agents", "/roster"):
        team = office.view(rows)
        if path == "/roster":
            fields = ("id", "name", "parentId", "state", "meeting", "host", "outing", "desk", "look")
            team = [{k: a[k] for k in fields if k in a} for a in team]
            return 200, {"agents": team}
        return 200, {"agents": team, "notes": office.notes.copy()}
    if method == "POST" and path == "/actions":
        return office.act(data, rows)
    if (method, path) in {("POST", "/message"), ("GET", "/messages"), ("POST", "/respond")}:
        agent = agents.get(field(data, "id"))
        if not agent or not agent.get("messages"):
            return 404, {"error": "This agent has no message inbox."}
        history = agent["conversation"]
        pending = history[-1] if history and "answer" not in history[-1] else None
        if path == "/messages":
            return 200, {"message": pending}
        if path == "/respond":
            if not pending or field(data, "messageId") != pending["messageId"]:
                return 409, {"error": "No matching message."}
            pending["answer"] = field(data, "answer", 4000)
            return 200, {"ok": True}
        if pending:
            return 409, {"error": "Waiting for this agent to reply."}
        entry = dict(messageId=secrets.token_hex(12), prompt=field(data, "prompt", 4000))
        agent["conversation"] = history[-7:] + [entry]
        return 202, {"messageId": entry["messageId"]}
    if method == "GET" and path == "/answer":
        key = field(data, "id"), field(data, "requestId")
        return 200, {"answer": answers.get(key)}
    if method == "POST" and path == "/reply":
        uid, rid = field(data, "id"), field(data, "requestId")
        agent = agents.get(uid)
        if not agent or agent.get("requestId") != rid:
            return 409, {}
        answers[uid, rid] = field(data, "answer", 1500)
        if len(answers) > 500:
            del answers[next(iter(answers))]
        del agent["requestId"], agent["question"]
        agent["state"] = "active"
        return 200, {"ok": True}
    if method == "POST" and path == "/agents":
        uid = field(data, "id")
        parent = data.get("parentId")
        if parent:
            parent = field(data,"parentId")
            if parent == uid or parent not in agents or agents[parent].get("parentId"):
                return 409, {"error": "Unknown manager"}
        if uid in agents and agents[uid].get("parentId") != parent:
            return 409, {"error": "Leave before changing managers"}
        progress = data.get("progress")
        if type(progress) is not int or not 0 <= progress <= 100 or data.get("state") not in STATES:
            raise ValueError("progress or state")
        item = dict(id=uid, name=field(data, "name", 40), task=field(data, "task", 500),
                    progress=progress, state=data["state"])
        if parent:
            item["parentId"] = parent
        for key in ("output", "summary"):
            if data.get(key):
                item[key] = field(data, key, 4000)
        if "terminal" in data:
            screen = data["terminal"]
            if not isinstance(screen, dict) or not any(k in screen for k in ("input","output","exitCode")):
                raise ValueError("terminal")
            code = screen.get("exitCode")
            if code is not None and (type(code) is not int or not -255 <= code <= 65535):
                raise ValueError("exitCode")
            command = field(screen, "input", 500) if "input" in screen else ""
            output = field(screen, "output", 4000) if "output" in screen else ""
            snippet = preview(command, output, code, supplied=True)
            if snippet:
                item["terminal"] = snippet
        for key in ("harness","meeting"):
            if data.get(key):
                item[key] = field(data,key)
        if data.get("talkingTo"):
            item["talkingTo"] = field(data, "talkingTo")
        old = agents.get(uid, {})
        if data.get("question"):
            question = field(data, "question", 1000)
            rid = old["requestId"] if old.get("question") == question else secrets.token_hex(12)
            item.update(question=question, requestId=rid, state="help")
        if data.get("messages", old.get("messages")) is True:
            item.update(messages=True, conversation=old.get("conversation", []))
        agents[uid] = item
        return 200, item
    if method == "POST" and path == "/leave":
        uid = field(data,"id")
        office.leave(uid)
        agents.pop(uid, None)
        for child in list(agents):
            if agents[child].get("parentId")==uid:
                office.leave(child)
                del agents[child]
        return 200, {"ok": True}
    return 404, {}


def seat_local(rows, prior):
    # Preserve seats between polls even when two active turns alternate writes.
    local = {a["id"]: a for a in rows if a["id"] not in agents}
    selected = [k for k,a in local.items() if not a.get("parentId")]
    order = [uid for uid in prior if uid in selected]
    order.extend(uid for uid in selected if uid not in order)
    prior[:] = order
    result = list(agents.values())
    for uid in order:
        item = local[uid].copy()
        if sum(a["name"] == item["name"] for a in local.values()) > 1:
            item["name"] += " " + uid[-3:].upper()
        result.append(item)
    for parent in order:
        children = [a for a in local.values() if a.get("parentId")==parent]
        for i, child in enumerate(children,1):
            result.append({**child, "name": child["harness"] + " · " + str(i)})
    return result


class Handler(BaseHTTPRequestHandler):
    def log_message(self, *args):
        pass  # Avoid recording private query strings.

    def reply(self, status, obj, mime="application/json"):
        body = obj if isinstance(obj, bytes) else json.dumps(obj).encode()
        self.send_response(status)
        origin = self.headers.get("Origin")
        if origin in ORIGINS:
            self.send_header("Access-Control-Allow-Origin", origin)
            self.send_header("Access-Control-Allow-Headers", "Authorization, Content-Type")
            self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
            self.send_header("Access-Control-Allow-Private-Network", "true")
        self.send_header("Cache-Control", "no-store")
        self.send_header("X-Frame-Options", "DENY")
        self.send_header("Content-Type", mime)
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def dispatch(self):
        if self.headers.get("Host") != f"{HOST}:{PORT}" or self.headers.get("Origin", LOCAL) not in ORIGINS:
            return self.reply(403, {})
        if self.command == "OPTIONS":
            return self.reply(200, {})
        parts = urlsplit(self.path)
        name = "office.html" if parts.path in ("/", "/index.html") else parts.path[1:]
        if self.command == "GET" and name in TYPES:
            return self.reply(200, (ASSETS / name).read_bytes(), TYPES[name])
        auth = self.headers.get("Authorization", "").encode()
        studio = self.server.studio
        action = parts.path in ("/tools", "/create", "/prompt", "/dismiss")
        same_site = (self.headers.get("Sec-Fetch-Site") == "same-origin"
                    and self.headers.get("X-Pipshift") == "local"
                    and self.headers.get("Origin", LOCAL) == LOCAL)
        local_ui = same_site and (self.command, parts.path) in {("GET", "/agents"), ("POST", "/reply"), ("POST", "/message")}
        if action:
            if not (studio and same_site and self.command == "POST"
                    and self.headers.get("Origin") == LOCAL
                    and self.headers.get_content_type() == "application/json"):
                return self.reply(403, {"error": "Open the local office with launch enabled."})
            local_ui = True
        if not local_ui and not secrets.compare_digest(auth, b"Bearer " + self.server.token):
            return self.reply(401, {})
        try:
            if self.command == "GET":
                data = {k: v[0] for k, v in parse_qs(parts.query).items()}
            else:
                size = int(self.headers.get("Content-Length", 0))
                if not 0 < size <= 32768:
                    raise ValueError("body size")
                data = json.loads(self.rfile.read(size))
                if not isinstance(data, dict):
                    raise ValueError("body")
            share = parts.path in ("/create", "/prompt") and data.get("environment") is True
            scan = self.server.scan and (share or parts.path in ("/agents", "/roster", "/actions", "/environment"))
            rows = discover() if scan else []
            with lock:
                if scan:
                    if not hasattr(self.server, "continuity"):
                        self.server.continuity = Continuity()
                    rows = self.server.continuity.reconcile(rows)
                # Only the loopback UI gets automatically detected shell excerpts.
                if not local_ui or parts.path != "/agents":
                    for row in rows:
                        row.pop("terminal", None)
                if action:
                    if share:
                        rows = office.view(seat_local(studio.merge(rows, True), self.server.order))
                    status, result = studio.action(parts.path[1:], data, rows)
                else:
                    if studio and parts.path in ("/agents", "/roster", "/environment"):
                        rows = studio.merge(rows, local_ui or parts.path == "/environment")
                    seats = seat_local(rows, self.server.order) if scan or (studio and self.command == "GET") else None
                    status, result = handle(self.command, parts.path, data, seats)
                    # Notes from managed chats have the same local-only scope as their replies.
                    if studio and local_ui and parts.path == "/agents":
                        result["notes"] = sorted(studio.notes + result["notes"],
                                                 key=lambda n: n["created"], reverse=True)[:BOARD_SIZE]
                body = json.dumps(result).encode()
        except (ValueError, RecursionError):
            return self.reply(400, {"error": "Invalid request"})
        self.reply(status, body)

    do_GET = do_POST = do_OPTIONS = dispatch


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    commands = parser.add_subparsers(dest="command", required=True)
    serve = commands.add_parser("serve")
    serve.add_argument("--manual", action="store_true")
    serve.add_argument("--launch", action="store_true", help="Allow this computer's local UI to run Pi, OpenCode and Claude Code")
    update = commands.add_parser("update")
    update.add_argument("id")
    update.add_argument("--name")
    update.add_argument("--task", required=True)
    update.add_argument("--state", choices=STATES, default="active")
    update.add_argument("--progress", type=int, default=0)
    update.add_argument("--question")
    update.add_argument("--meeting")
    update.add_argument("--harness")
    update.add_argument("--parent", dest="parentId")
    update.add_argument("--output")
    update.add_argument("--summary")
    update.add_argument("--terminal-input")
    update.add_argument("--terminal-output")
    update.add_argument("--exit-code", type=int)
    update.add_argument("--talking-to", dest="talkingTo")
    update.add_argument("--messages", action="store_true", default=argparse.SUPPRESS,
                        help="Accept direct messages until leaving the office")
    commands.add_parser("messages").add_argument("id")
    respond = commands.add_parser("respond")
    respond.add_argument("id")
    respond.add_argument("messageId")
    respond.add_argument("answer")
    commands.add_parser("roster")
    commands.add_parser("environment").add_argument("id", nargs="?")
    for action in ("leave", "snack", "water", "return"):
        commands.add_parser(action).add_argument("id")
    note = commands.add_parser("note", help="Pin a short message to the office bulletin board")
    note.add_argument("id")
    note.add_argument("text")
    for name, catalog in (("outfit", LOOK), ("desk", DESK)):
        command = commands.add_parser(name)
        command.add_argument("id")
        for key, choices in catalog.items():
            command.add_argument("--" + key, metavar="{" + ",".join(choices) + "}",
                                 default=argparse.SUPPRESS)
    meet = commands.add_parser("meet")
    meet.add_argument("id")
    meet.add_argument("invite", nargs="+")
    meet.add_argument("--seconds",type=int,default=25)
    answer = commands.add_parser("answer")
    answer.add_argument("id")
    answer.add_argument("requestId")
    data = vars(parser.parse_args())
    cmd = data.pop("command")
    token = os.getenv("PIPSHIFT_TOKEN") or os.getenv("CLUB_TOKEN")
    if cmd == "serve":
        token = token or secrets.token_urlsafe(32)
        with ThreadingHTTPServer((HOST, PORT), Handler) as server:
            server.token = token.encode()
            server.scan = not data["manual"]
            server.studio = Studio(lock) if data["launch"] else None
            server.order = []
            print(f"Office: {LOCAL}\nPrivate bridge token: {token}", flush=True)
            server.serve_forever()
        return
    if not token:
        parser.error("Set PIPSHIFT_TOKEN to the bridge token")
    if cmd == "update":
        data["name"] = data.get("name") or data["id"]
        screen = {"input": data.pop("terminal_input"), "output": data.pop("terminal_output"),
                  "exitCode": data.pop("exit_code")}
        if any(value is not None for value in screen.values()):
            data["terminal"] = {k:v for k,v in screen.items() if v is not None}
    path = "agents" if cmd == "update" else cmd
    if cmd in ("desk", "outfit", "note", "meet", "snack", "water", "return"):
        path = "actions"
        data["action"] = cmd
    payload = None if cmd=="roster" else json.dumps(data).encode()
    if cmd in ("answer", "environment", "messages"):
        path += "?" + urlencode({k: v for k, v in data.items() if v is not None})
        payload = None
    req = Request(LOCAL + "/" + path, data=payload,
                  headers={"Authorization": "Bearer " + token, "Content-Type": "application/json"})
    try:
        with urlopen(req, timeout=5) as res:
            print(res.read().decode())
    except HTTPError as exc:
        parser.error(f"{exc.code} {exc.read().decode()}")


if __name__ == "__main__":
    main()
