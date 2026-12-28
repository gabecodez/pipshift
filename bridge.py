"""Pipshift single-user loopback bridge and agent client. Python 3.9+."""
import argparse
import json
import os
import secrets
import socket
import time
from collections import Counter, defaultdict
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Lock
from urllib.error import HTTPError
from urllib.parse import parse_qs, urlencode, urlsplit
from urllib.request import Request, urlopen

from continuity import Continuity
from discovery import discover
from office import BOARD_SIZE, DESK, LOOK, ROOM_CAPACITY, Office, environment, room_enabled
import projects
from launchers import config_root
from runner import Studio
import inspection
from terminal_preview import preview

HOST = "127.0.0.1"
PORT = 8765
LOCAL = f"http://{HOST}:{PORT}"
ORIGINS = {LOCAL, "http://127.0.0.1:8080", "https://gabecodez.github.io", "https://pipshift.tech"}
ASSETS = Path(__file__).resolve().parent / "docs"
TYPES = {"office.html": "text/html", "club.js": "text/javascript", "style.css": "text/css",
         "thought.svg": "image/svg+xml", "thought-tail.svg": "image/svg+xml",
         "logo.svg": "image/svg+xml", "pixelify-sans.woff2": "font/woff2", "nunito.woff2": "font/woff2"}
STATES = ("active", "working", "thinking", "idle", "done")
ROSTER_FIELDS = ("id", "name", "parentId", "state", "meeting", "venue", "host", "outing", "desk", "look")
INBOX_ROUTES = {("POST", "/message"), ("GET", "/messages"), ("POST", "/respond")}

# Only adapter registrations live here. Discovery and Studio produce a separate
# snapshot for each poll. Serialize mutations and response snapshots with lock.
agents, answers = {}, {}
lock = Lock()
office = Office(config_root() / "pipshift/office.json")


def field(obj, key, limit=128):
    value = obj.get(key)
    if not isinstance(value, str) or not value.strip() or len(value) > limit:
        raise ValueError(key)
    return value.strip()


def adapter_terminal(screen):
    """Validate an explicitly shared excerpt before applying the display limits."""
    if not isinstance(screen, dict) or not any(k in screen for k in ("input", "output", "exitCode")):
        raise ValueError("terminal")
    code = screen.get("exitCode")
    if code is not None and (type(code) is not int or not -255 <= code <= 65535):
        raise ValueError("exitCode")
    command = field(screen, "input", 500) if "input" in screen else ""
    output = field(screen, "output", 4000) if "output" in screen else ""
    return preview(command, output, code, supplied=True)


def baby_name(harness):
    return "Baby " + ("Grok Build" if harness == "Grok" else harness)


def update_agent(data):
    """Replace a validated snapshot, carrying over the current question ID and opted-in inbox."""
    uid = field(data, "id")
    parent = data.get("parentId")
    if parent:
        parent = field(data, "parentId")
        if parent == uid or parent not in agents or agents[parent].get("parentId"):
            return 409, {"error": "Unknown manager"}
    if uid in agents and agents[uid].get("parentId") != parent:
        return 409, {"error": "Leave before changing managers"}
    progress = data.get("progress")
    if type(progress) is not int or not 0 <= progress <= 100 or data.get("state") not in STATES:
        raise ValueError("progress or state")
    item = dict(id=uid, name=field(data, "name", 40), task=field(data, "task", 500),
                progress=progress, state=data["state"])
    if data.get("project"):
        item["project"] = projects.label(data["project"])
    if parent:
        item["parentId"] = parent
    if "context" in data:
        stats = data["context"]
        reading = isinstance(stats, dict) and inspection.context(stats.get("used"), stats.get("limit"))
        if not reading:
            raise ValueError("context")
        item["context"] = reading
    if "files" in data:
        item["files"] = inspection.shared_files(data["files"])
    for key in ("output", "summary", "failure"):
        if data.get(key):
            item[key] = field(data, key, 4000)
    if "terminal" in data:
        snippet = adapter_terminal(data["terminal"])
        if snippet:
            item["terminal"] = snippet
    for key in ("harness", "meeting", "talkingTo"):
        if data.get(key):
            item[key] = field(data, key)
    if parent:
        harness = item.setdefault("harness", agents[parent].get("harness") or agents[parent]["name"])
        item["name"] = baby_name(harness)
    if data.get("venue") is not None:
        if not item.get("meeting") or data["venue"] not in ("hall", *projects.seating(list({**agents, uid:item}.values()))[1]):
            raise ValueError("venue")
        venue = data["venue"]
        if not room_enabled(office.upgrades, venue):
            return 409, {"error": "That conference room is disabled. Use the hall."}
        peers = [a for a in agents.values() if a["id"] != uid and a.get("meeting")]
        same = [a for a in peers if a["meeting"] == item["meeting"]]
        if any(a.get("venue", "hall") != venue for a in same):
            return 409, {"error": "Choose the same venue for the whole meeting."}
        if venue != "hall" and len(same) >= ROOM_CAPACITY:
            return 409, {"error": "Conference room full."}
        if (any(a.get("venue") == venue and a["meeting"] != item["meeting"] for a in peers)
                or any(v.get("venue") == venue and v["end"] > time.monotonic()
                       for v in office.activities.values())):
            if venue != "hall":
                office.contest(item, venue, office.view(list(agents.values()), office.activities))
            return 409, {"error": "Meeting space occupied."}
        item["venue"] = venue
    old = agents.get(uid, {})
    if data.get("compacting") is not None:
        if type(data["compacting"]) is not bool:
            raise ValueError("compacting")
        if data["compacting"]:
            if item["state"] != "active" or data.get("question"):
                raise ValueError("compacting")
            item["compacting"] = True
    if data.get("toolWaitUntil") is not None:
        until = data["toolWaitUntil"]
        if (item["state"] != "working" or data.get("question") or type(until) is not int
                or not 0 < until <= int(time.time() * 1000) + 86400000):
            raise ValueError("toolWaitUntil")
        item["toolWaitUntil"] = until
        item["toolEvent"] = (old["toolEvent"] if old.get("toolWaitUntil") == until
                             else secrets.token_hex(8))
    if data.get("question"):
        question = field(data, "question", 1000)
        rid = old["requestId"] if old.get("question") == question else secrets.token_hex(12)
        item.update(question=question, requestId=rid, state="help")
    if data.get("messages", old.get("messages")) is True:
        item.update(messages=True, conversation=old.get("conversation", []))
    agents[uid] = item
    return 200, item


def inbox(path, data):
    """Keep one pending prompt per inbox and correlate replies by message ID."""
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


def reply_to_question(data):
    """Resolve only the current help request, even if a stale bubble is still open."""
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


def handle(method, path, data, rows=None, hidden=()):
    """Route parsed requests under the bridge lock. Rows may include discovered agents."""
    if rows is None:
        rows = list(agents.values())
    if method == "GET" and path == "/environment":
        return 200, environment(office.view(rows), data.get("id"), office.upgrades)
    if method == "GET" and path in ("/agents", "/roster"):
        team = office.view(rows, hidden)
        if path == "/roster":
            # Roster clients never receive prompts, answers, or terminal excerpts.
            team = [{k: a[k] for k in ROSTER_FIELDS if k in a} for a in team]
            return 200, {"agents": team}
        return 200, {"agents": team, "notes": office.notes.copy(), "upgrades": office.upgrades.copy()}
    if method == "POST" and path == "/actions":
        return office.act(data, rows, hidden)
    if (method, path) in INBOX_ROUTES:
        return inbox(path, data)
    if method == "GET" and path == "/answer":
        key = field(data, "id"), field(data, "requestId")
        return 200, {"answer": answers.get(key)}
    if method == "POST" and path == "/reply":
        return reply_to_question(data)
    if method == "POST" and path == "/agents":
        return update_agent(data)
    if method == "POST" and path == "/leave":
        uid = field(data, "id")
        office.leave(uid)
        agents.pop(uid, None)
        for child in list(agents):
            if agents[child].get("parentId") == uid:
                office.leave(child)
                del agents[child]
        return 200, {"ok": True}
    return 404, {}


def seat_local(rows, prior):
    """Keep manager seats stable and give each child its harness display name.

    Explicit registrations win ID collisions and are seated first. Local minis
    are only visible with their local manager. Never rename the cached rows.
    """
    local = {row["id"]: row for row in rows if row["id"] not in agents}
    counts = Counter(row["name"] for row in local.values() if not row.get("parentId"))
    managers = {}
    children = defaultdict(list)
    for uid, row in local.items():
        parent = row.get("parentId")
        if parent:
            children[parent].append(row)
        else:
            managers[uid] = row

    # Retain the old order for returning managers, appending newcomers once.
    order = {uid: managers[uid] for uid in prior if uid in managers}
    order.update(managers)
    prior[:] = list(order)
    result = list(agents.values())
    for uid, manager in order.items():
        item = manager.copy()
        if counts[item["name"]] > 1:
            item["name"] += " " + uid[-3:].upper()
        result.append(item)
    for uid in prior:
        for child in children.get(uid, ()):
            result.append({**child, "name": baby_name(child["harness"])})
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
        action = parts.path in ("/tools", "/create", "/prompt", "/dismiss", "/terminal", "/files", "/providers", "/models", "/handoff")
        same_site = (self.headers.get("Sec-Fetch-Site") == "same-origin"
                    and self.headers.get("X-Pipshift") == "local"
                    and self.headers.get("Origin", LOCAL) == LOCAL)
        local_ui = same_site and (self.command, parts.path) in {("GET", "/agents"), ("POST", "/reply"), ("POST", "/message")}
        booking = (same_site and self.command == "POST" and parts.path == "/actions"
                   and self.headers.get("Origin") == LOCAL
                   and self.headers.get_content_type() == "application/json")
        if booking:
            local_ui = True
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
            if booking and data.get("action") not in ("meet", "return", "project", "upgrades"):
                return self.reply(403, {})
            if not booking and parts.path == "/actions" and data.get("action") in ("project", "upgrades"):
                return self.reply(403, {})
            if parts.path in ("/providers", "/models", "/handoff"):
                status, result = studio.external(parts.path[1:], data)
                return self.reply(status, result)
            share = parts.path in ("/create", "/prompt") and data.get("environment") is True
            scan = self.server.scan and (share or parts.path in ("/agents", "/roster", "/actions", "/environment"))
            rows = discover() if scan else []
            with lock:
                if getattr(self.server, "updating", False) and self.command == "POST":
                    return self.reply(503, {"error": "Pipshift is restarting for an update."})
                if scan:
                    if not hasattr(self.server, "continuity"):
                        self.server.continuity = Continuity()
                    rows = self.server.continuity.reconcile(rows)
                    # Mark only the returned copies. Continuity retains the
                    # previous seat and activity until the replacement arrives.
                    for row in rows:
                        if row["id"] in self.server.continuity.holds:
                            row["compacting"] = True
                # Only the loopback UI gets automatically detected shell excerpts.
                if not local_ui or parts.path != "/agents":
                    for row in rows:
                        row.pop("terminal", None)
                        row.pop("context", None)
                if action:
                    if share:
                        rows = office.view(seat_local(studio.merge(rows, True), self.server.order))
                    status, result = studio.action(parts.path[1:], data, rows, office.upgrades)
                else:
                    if studio and (booking or parts.path in ("/agents", "/roster", "/environment")):
                        rows = studio.merge(rows, local_ui or parts.path == "/environment")
                    seats = seat_local(rows, self.server.order) if scan or (studio and (booking or self.command == "GET")) else None
                    hidden = studio.sessions if studio and not local_ui else ()
                    status, result = handle(self.command, parts.path, data, seats, hidden)
                    # Notes from managed chats have the same local-only scope as their replies.
                    if studio and local_ui and parts.path == "/agents":
                        result["notes"] = sorted(studio.notes + result["notes"],
                                                 key=lambda n: n["created"], reverse=True)[:BOARD_SIZE]
                if not local_ui and parts.path == "/agents" and self.command == "GET":
                    for row in result["agents"]:
                        if row.get("detected") or row["id"] in office.projects:
                            row.pop("project", None)
                            row.pop("projectId", None)
                body = json.dumps(result).encode()
        except (ValueError, RecursionError):
            return self.reply(400, {"error": "Invalid request"})
        self.reply(status, body)

    do_GET = do_POST = do_OPTIONS = dispatch


class OfficeServer(ThreadingHTTPServer):
    # On Windows SO_REUSEADDR can give two processes the same listening port.
    allow_reuse_address = os.name != "nt"

    def server_close(self):
        if getattr(self, "studio", None):
            self.studio.close()
        super().server_close()

    def server_bind(self):
        if os.name == "nt":
            self.socket.setsockopt(socket.SOL_SOCKET, socket.SO_EXCLUSIVEADDRUSE, 1)
        super().server_bind()


def create_server(token, *, scan, launch):
    """Bind before initializing the studio so a second UI can share an existing bridge."""
    server = OfficeServer((HOST, PORT), Handler)
    server.token = token.encode()
    server.scan = scan
    server.studio = Studio(lock) if launch else None
    server.order = []
    return server


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    commands = parser.add_subparsers(dest="command", required=True)
    serve = commands.add_parser("serve")
    serve.add_argument("--manual", action="store_true")
    serve.add_argument("--launch", action="store_true", help="Allow this computer's local UI to launch installed agents")
    update = commands.add_parser("update")
    update.add_argument("id")
    update.add_argument("--name")
    update.add_argument("--task", required=True)
    update.add_argument("--state", choices=STATES, default="active")
    update.add_argument("--compacting", action="store_true", help="Context replacement in progress")
    update.add_argument("--progress", type=int, default=0)
    update.add_argument("--question")
    update.add_argument("--meeting")
    update.add_argument("--venue")
    update.add_argument("--project")
    update.add_argument("--harness")
    update.add_argument("--parent", dest="parentId")
    update.add_argument("--output")
    update.add_argument("--summary")
    update.add_argument("--terminal-input")
    update.add_argument("--tool-wait-seconds", type=int, help="Known time before this working tool can return")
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
    for action in ("leave", "snack", "water", "sofa", "gym", "return"):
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
    meet.add_argument("--venue", default="auto")
    meet.add_argument("invite", nargs="+")
    meet.add_argument("--seconds", type=int, default=25)
    answer = commands.add_parser("answer")
    answer.add_argument("id")
    answer.add_argument("requestId")
    data = vars(parser.parse_args())
    cmd = data.pop("command")
    token = os.getenv("PIPSHIFT_TOKEN") or os.getenv("CLUB_TOKEN")
    if cmd == "serve":
        token = token or secrets.token_urlsafe(32)
        with create_server(token, scan=not data["manual"], launch=data["launch"]) as server:
            print(f"Office: {LOCAL}\nPrivate bridge token: {token}", flush=True)
            server.serve_forever()
        return
    if not token:
        parser.error("Set PIPSHIFT_TOKEN to the bridge token")
    if cmd == "update":
        data["name"] = data.get("name") or data["id"]
        seconds = data.pop("tool_wait_seconds")
        if seconds is not None:
            if not 1 <= seconds <= 86400 or data["state"] != "working":
                parser.error("Tool waits need --state working and 1 to 86400 seconds.")
            data["toolWaitUntil"] = int(time.time() * 1000) + seconds * 1000
        screen = {"input": data.pop("terminal_input"), "output": data.pop("terminal_output"),
                  "exitCode": data.pop("exit_code")}
        if any(value is not None for value in screen.values()):
            data["terminal"] = {k: v for k, v in screen.items() if v is not None}
    path = "agents" if cmd == "update" else cmd
    if cmd in ("desk", "outfit", "note", "meet", "snack", "water", "sofa", "gym", "return"):
        path = "actions"
        data["action"] = cmd
    payload = None if cmd == "roster" else json.dumps(data).encode()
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
