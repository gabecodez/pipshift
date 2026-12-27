"""Small, display-only excerpts from structured shell events."""
import json
import re
import shlex
from pathlib import PurePath
from continuity import boundary

SHELLS = {"shell", "bash", "exec_command", "shell_command", "run_shell_command",
          "powershell", "run_terminal_cmd", "run_in_terminal", "exec"}
ANSI = re.compile(r"\x1b(?:\[[0-?]*[ -/]*[@-~]|\][^\x07\x1b]*(?:\x07|\x1b\\|$))")
CONTROL = re.compile(r"[\x00-\x1f\x7f-\x9f\u200b-\u200f\u202a-\u202e\u2066-\u2069]")
PRIVATE = re.compile(r"(?i)password|passwd|secret|token|api.?key|credential|authorization|bearer|"
                     r"cookie|private key|://|\.env\b|[a-z0-9_+/=-]{25,}|[\w.]+@[\w.]+|"
                     r"(?:^|\s)\w+\s*=|/(?:home|Users)/|\b(?:sk-|gh[pousr]_)")
# Only recognize command names and common verbs. Do not copy free-form shell
# arguments, paths, scripts, environment variables or model prompts.
PROGRAMS = set("npm npx yarn pnpm bun node deno git gh cargo go rustc make cmake gcc g++ clang "
               "tsc vite eslint prettier jest vitest python python3 pip pip3 pytest ruff uv "
               "java javac gradle mvn dotnet ruby bundle rspec swift flutter dart docker kubectl "
               "ls pwd cd cat head tail sed awk echo printf rg grep find wc diff mkdir cp mv rm "
               "curl wget tar zip unzip bash sh zsh pwsh powershell".split())
VERBS = set("run test tests build dev start check lint fmt format install add update clean status "
            "diff log show branch commit push pull fetch clone checkout switch init version "
            "compile serve watch list ls ci typecheck --version -v -m pytest unittest --test "
            "tsc vite eslint prettier jest vitest pip audit coverage release -B -la --short --watch --check --help".split())


def label(command):
    if isinstance(command, list) and all(isinstance(v, str) for v in command):
        command = command[-1] if len(command) >= 3 and command[-2] in ("-c", "-lc", "/c") else shlex.join(command)
    if not isinstance(command, str):
        return ""
    line = command.strip()[:1024]
    line = re.sub(r"^cd\s+[^;&\n]+(?:&&|;)\s*", "", line)
    try:
        parts = shlex.split(re.split(r"[;&|\n]", line, 1)[0])
    except ValueError:
        return "shell"
    if not parts:
        return ""
    exe = PurePath(parts[0]).name
    if exe not in PROGRAMS:
        return "shell"
    words = [exe]
    for part in parts[1:4]:
        if part not in VERBS:
            break
        words.append(part)
    return " ".join(words)


def clean(text):
    return CONTROL.sub("", ANSI.sub("", text)).strip()


def preview(command, output=None, code=None, *, supplied=False):
    """Automatic readers only show short, recognizable terminal output."""
    result = {}
    name = clean(command)[:64] if supplied else label(command)
    if name:
        result["input"] = "[hidden]" if PRIVATE.search(name) else name
    if isinstance(output, str):
        rows = []
        for raw in ANSI.sub("", output[-4096:]).splitlines()[-40:]:
            line = clean(raw)
            if not line or PRIVATE.search(line):
                continue
            if not supplied:
                status = re.fullmatch(r"Process exited with code (-?\d{1,5})", line)
                if status:
                    if code is None:
                        code = int(status[1])
                    continue
                if not SAFE_LINE.fullmatch(line):
                    continue
            rows.append(line[:64])
        if rows:
            result["output"] = "\n".join(rows[-3:])
    if type(code) is int and -255 <= code <= 65535:
        result["exitCode"] = code
    return result


# Match complete lines only. Preserve the real spelling and counts. Arbitrary
# stdout (for example a printed file, environment or transcript) stays local
# to the original harness.
SAFE_LINE = re.compile(
    r"(?:[✔✓✖✗ℹ#>\s]*)(?:"
    r"(?:tests?|suites?|pass|fail|skipped|cancelled|todo|duration_ms)[: ]+\d+(?:\.\d+)?|"
    r"(?:=+\s*)?(?:\d+ (?:passed|failed|skipped|warnings?|errors?|tests?)(?:, )?)+"
    r"(?: in [\d.]+s)?(?:\s*=+)?|"
    r"Ran \d+ tests? in [\d.]+s|(?:v|Python |node )?\d+\.\d+(?:\.\d+)?|"
    r"(?:done|built|finished)(?: in [\d.]+m?s)?[.!]?|OK!?|PASS|FAIL|success|"
    r"(?:build|tests?|compilation) (?:succeeded|passed|failed|complete)[.!]?|"
    r"nothing to commit, working tree clean|Already up to date\.|Everything up-to-date|"
    r"On branch (?:main|master|develop)|(?:added|removed|audited) \d+ packages?(?: in [\d.]+s)?|"
    r"found \d+ vulnerabilities|\d+ (?:files?|modules?) (?:changed|transformed)\.?|"
    r"(?:command not found|permission denied|no such file or directory)|"
    r"Tests?: +(?:\d+ (?:passed|failed|skipped|total)(?:, )?)+|"
    r"test result: (?:ok|FAILED)\. \d+ passed; \d+ failed|"
    r"FAIL(?:ED)? \(failures=\d+\)|"
    r"(?:process exited with code|exit code:?) -?\d+)", re.I)


def text_content(value):
    if isinstance(value, str):
        return value
    if isinstance(value, list):
        return "\n".join(b["text"] for b in value if isinstance(b, dict)
                         and b.get("type") == "text" and isinstance(b.get("text"), str))
    return ""


def tool(name, args, output=None, code=None):
    if not isinstance(name, str) or name.lower() not in SHELLS:
        return {}
    if isinstance(args, str):
        try:
            args = json.loads(args)
        except ValueError:
            return {}
    if not isinstance(args, dict):
        return {}
    return preview(args.get("command") or args.get("cmd"), text_content(output), code)


def latest(lines, source):
    """Pair results by call ID. Stop at a new user prompt, even without a tool."""
    results = {}
    for raw in reversed(lines):
        try:
            event = json.loads(raw)
        except ValueError:
            continue
        if not isinstance(event, dict):
            continue
        if boundary(event):
            break
        kind = event.get("type")
        if source == "Codex":
            msg = event.get("payload") or {}
            if not isinstance(msg, dict) or kind not in ("event_msg", "response_item"):
                continue
            action = msg.get("type")
            if action in ("user_message", "task_started") or msg.get("role") == "user":
                break
            if action in ("exec_command_begin", "exec_command_end"):
                snippet = preview(msg.get("command"), msg.get("aggregated_output") or msg.get("stdout")
                                  or msg.get("stderr"), msg.get("exit_code"))
                if snippet:
                    return snippet
            key = msg.get("call_id")
            if action == "function_call_output" and isinstance(key, str):
                results[key] = msg.get("output")
            if action == "function_call":
                snippet = tool(msg.get("name"), msg.get("arguments"), results.get(str(key)))
                if snippet:
                    return snippet
        elif source == "GitHub Copilot":
            data = event.get("data") or {}
            if kind == "user.message":
                break
            if not isinstance(data, dict):
                continue
            key = data.get("toolCallId")
            if kind == "tool.execution_complete" and isinstance(key, str):
                result = data.get("result")
                if isinstance(result, dict):
                    results[key] = result.get("content")
            if kind == "tool.execution_start":
                snippet = tool(data.get("toolName"), data.get("arguments"), results.get(str(key)))
                if snippet:
                    return snippet
        else:
            msg = event.get("message") or event
            if not isinstance(msg, dict):
                continue
            role, blocks = msg.get("role"), msg.get("content")
            if role in ("toolResult", "tool"):
                key = msg.get("toolCallId") or msg.get("tool_call_id")
                if isinstance(key, str):
                    results[key] = blocks
                continue
            if role == "user":
                if not isinstance(blocks, list) or not blocks or not all(
                        isinstance(b, dict) and b.get("type") == "tool_result" for b in blocks):
                    break
                for b in blocks:
                    if isinstance(b.get("tool_use_id"), str):
                        results[b["tool_use_id"]] = b.get("content")
            if role == "assistant" and isinstance(blocks, list):
                for b in reversed(blocks):
                    if not isinstance(b, dict) or b.get("type") not in ("tool_use", "toolCall", "tool_call"):
                        continue
                    snippet = tool(b.get("name"), b.get("input") or b.get("arguments"),
                                   results.get(str(b.get("id"))))
                    if snippet:
                        return snippet
    return {}
