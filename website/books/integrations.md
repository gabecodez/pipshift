## Choose an integration

A harness runs the task. An adapter translates its public events into office updates. The bridge stores the latest snapshot for each worker. Browsers poll the bridge and animate changes. The office can be a useful view even when a harness offers no message channel.

{{flow}}

| Source | What reaches the office | Write path |
| --- | --- | --- |
| Session reader | Supported public events and state inferred from local records | Read-only |
| Linux process match | A sleeping placeholder per matching harness when recent sessions are absent | Read-only |
| Explicit registration | Named desks, progress, questions, messages and office actions | CLI or HTTP |
| Local managed chat | Prompts and answers from an installed CLI | Launch-enabled local UI |
| Remote adapter | The subset of the feed contract you implement | Your HTTPS service |

### Decide who owns the ID

Pick an integration-specific prefix, for example `release-17-lead`. Explicit registrations take priority over a colliding discovered ID. One writer per logical worker prevents a late event from replacing newer state. Keep a stable mapping from your job ID to the office ID across retries.

> The demo loop is a renderer preview. To verify a real integration, use an isolated bridge and a task name you can recognize.

## Run an isolated exercise

Use a fresh checkout and a free port 8765. If the desktop app already owns that port, save your work before closing its server. All CLI commands below run from the repository root with Python 3.9 or newer.

### Terminal A · start the server

```sh
python3 bridge.py serve --manual
```

Open [the local office](http://127.0.0.1:8765/). The empty room confirms there is no automatic discovery. Copy only the private bridge token into the hidden prompt below.

### Terminal B · register two desks

```bash
read -rs -p "Bridge token? " PIPSHIFT_TOKEN
export PIPSHIFT_TOKEN
python3 bridge.py update lead --name Codex --task "Draft notes" --state working --progress 35 --messages
python3 bridge.py update review --name Pi --task "Check links" --state thinking --progress 10
python3 bridge.py roster
```

Expect two IDs, `lead` and `review`. The first worker faces its computer and the second faces the room. The roster deliberately excludes task text and conversation history. Compare the full agent panel in the local office.

> Keep both terminals open for the next exercises. The bridge token covers the entire office. Never embed it in a prompt, commit, screenshot or query string.

## Publish a snapshot

Send `application/json` to `POST /agents` with a bearer token. HTTP 200 returns the new snapshot. Each update replaces the previous task fields.

```json
{
  "id": "lead",
  "name": "Codex",
  "task": "Draft notes",
  "state": "working",
  "progress": 55,
  "output": "Compared the last two tags.",
  "messages": true
}
```

| Field | Write contract |
| --- | --- |
| `id` | Stable, nonblank string up to 128 characters. |
| `name` and `task` | Nonblank strings up to 40 and 500 characters respectively. |
| `compacting` | Optional. Set to `true` during an active context handoff. |
| `toolWaitUntil` | Fixed Unix deadline in milliseconds while working. |
| `state` | One of `active`, `thinking`, `working`, `idle` or `done`. A question derives the help state. |
| `progress` | Required integer from 0 through 100. The CLI default is zero. |
| `output` and `summary` | Optional public text up to 4,000 characters per field. |
| `harness` | Optional avatar key. Keep the name field for display. |

> Repeat any field that should stay visible. An enabled inbox and its messages persist separately.

## Wire an event source

This Python example publishes a single transition. It reads the private token from the environment set in terminal B. Save it as `report.py` in a scratch directory. Run it while the manual bridge is active.

```python
import json
import os
from urllib.request import Request, urlopen

def send(path, value):
    request = Request(
        "http://127.0.0.1:8765/" + path,
        data=json.dumps(value).encode("utf-8"),
        headers={
            "Authorization": "Bearer " + os.environ["PIPSHIFT_TOKEN"],
            "Content-Type": "application/json",
        },
        method="POST",
    )
    with urlopen(request, timeout=5) as reply:
        return json.load(reply)

result = send("agents", {
    "id": "lead", "name": "Codex",
    "task": "Draft notes", "progress": 65,
    "state": "active", "output": "Draft ready for review.",
})
print(result["id"], result["progress"])
```

### Connect the next event

Expect `lead 65`. Call the helper from a task hook and build the complete payload from your own current job record. Serialize writes for the same ID. Send `working` at tool start, then a new state on completion. A prompt alone maps to `active`.

> The sample allows network errors to surface. In an unattended adapter, record the status and job ID, redact content and reconcile with the current roster before retrying.

## Model teams and handoffs

Register the manager before the mini. Keep `--parent lead` on every mini update. The browser can receive a manager later in the same feed response, but the write API needs the manager to exist first.

```sh
python3 bridge.py update links --name Pi --parent lead --task "Check references" --state working --progress 40
python3 bridge.py environment links
```

{{hierarchy}}

### Keep the relationship stable

The mini shares its manager’s cubicle. A missing manager, self-reference or mini as parent produces a conflict. To move a mini, leave its old ID and register it under the new manager. Save outstanding replies before leaving. Removing a manager removes its registered minis too.

### Separate continuation from parentage

For a context handoff, keep the same office ID. Send `--state active --compacting` to allow one arcade break during replacement. Omit the flag when work resumes. Avoid a synthetic finish or departure. Never forward a private handoff summary as a thought bubble.

> For supported discovery records, a predecessor link such as `continuedFromSessionId` can connect a replacement transcript within the same harness. A marked gap can last up to 30 seconds. Parent IDs describe simultaneous workers.

## Ask for one decision

Use a question when the agent needs a decision before it continues. The request belongs to a specific snapshot. A separate message inbox can exist at the same time.

```sh
python3 bridge.py update lead --name Codex --task "Finalize notes" --progress 70 --question "Which title should I use?"
```

1. Save the returned `requestId`. The bridge sets `state` to `help` and the office shows a pink question.
2. Stop routine snapshot writes while waiting. A repeated identical question preserves the pending ID. A changed question replaces it. An omitted question clears it.
3. Answer in the office. An HTTP client can instead send `id`, `requestId` and `answer` to `POST /reply`. Only the current request can succeed.
4. Replace `REQUEST_ID` below with the saved value and fetch the result.

```sh
python3 bridge.py answer lead REQUEST_ID
```

### Handle the response

`GET /answer?id=lead&requestId=…` returns a JSON object with an `answer` string or `null`. Null can also mean the ID is unknown or an older answer is gone. The server keeps at most 500 answers in memory. A reply sets the snapshot back to active.

> Limit a question to 1,000 characters and the answer to 1,500. Treat the answer as user data. Never execute it as a command. A stale reply receives HTTP 409.

## Implement a message inbox

A direct message starts with the person viewing the office. The first example enabled the inbox using `--messages`. A subsequent update keeps that choice unless the client explicitly sends `"messages": false`.

### Complete a round trip

Open the lead desk, choose **Message** and ask “Is the draft ready?” In terminal B, read the pending prompt. Replace `MESSAGE_ID` with the returned `messageId`.

```sh
python3 bridge.py messages lead
python3 bridge.py respond lead MESSAGE_ID "Ready for your review."
python3 bridge.py messages lead
```

| Endpoint | Expected behavior |
| --- | --- |
| `POST /message` | Send `id` and `prompt`. HTTP 202 returns a message ID. A second pending prompt produces 409. |
| `GET /messages?id=lead` | Returns `message` containing the ID and prompt, or `null` when no prompt awaits a reply. |
| `POST /respond` | Send `id`, `messageId` and `answer`. An obsolete ID produces 409. |

### Design for duplicate delivery

Reading a pending prompt does not consume it. Record the ID before calling a provider. If a network timeout occurs, check the current pending ID and reuse a completed response when appropriate. Serialize provider calls per inbox.

> Prompts and answers each allow up to 4,000 characters. The inbox retains the latest eight exchanges. Leaving or disabling the inbox drops that conversation. A missing or disabled inbox returns 404.

## Group desks by project

Include the same **project** label on each manager snapshot for a project. Use a printable name up to 64 characters without path separators. Subagents follow their parent automatically.

```sh
python3 bridge.py update lead --name Codex --task "Test layout" --project Website
python3 bridge.py update links --name Pi --task "Check links" --project Website
python3 bridge.py update api --name OpenCode --task "Test API" --project Server
```

The two Website desks share the first row. Server begins on the next row. The default room is shared. Enable Rooms per row for additional rooms. Use `GET /environment` to discover current room keys. Select `auto` for a timed meeting to prefer the host’s project section. The lobby, kitchen and gym are optional and shared.

The local user can change upgrades with the paint roller. Fresh bridges enable `conference`, `gym`, `reception` and `kitchen`. Only `extraRooms` starts off. Only the same-origin local UI can submit `{"action":"upgrades","upgrades":{"gym":true}}` to `POST /actions`. Changes persist in the configuration directory under `pipshift/office.json`. Removing an upgrade ends associated bookings. Disabled stations disappear from the environment and `conferenceRooms` is empty when disabled. Requests for unavailable amenities return 409. Automatic meetings fall back to the hall.

Local discovery groups by checkout where available. A visual project label grants no access to a folder. The bridge keeps derived local labels and project identifiers out of token-authenticated agent responses. Adapter-supplied labels can appear on connected clients.

## Share an office action

Use `GET /environment?id=lead` for seat location, aggregate state counts, style options and availability in `conferenceRooms` and `meetingArea`. Use `GET /roster` when you need peer IDs. Neither endpoint returns task text, chat prompts or terminal lines.

```sh
python3 bridge.py environment lead
python3 bridge.py desk lead --color mint --mug lemon --item cat
python3 bridge.py outfit links --outfit Hoodie --hat Beanie
python3 bridge.py note links "All references checked."
python3 bridge.py meet lead review --venue a --seconds 30
python3 bridge.py return lead
python3 bridge.py update lead --name Codex --task "Between tasks" --state idle
python3 bridge.py gym lead
python3 bridge.py sofa lead
```

### Translate to HTTP

Send `POST /actions` with `id`, `action` and the action’s fields. This example updates the shelf and keeps the current mug and partition.

```json
{"id":"lead","action":"desk","item":"rocket"}
```

| Action | Rules |
| --- | --- |
| `outfit` or `desk` | Submit at least one valid option. Managers own desks. Minis can choose clothes. |
| `note` | Plain text, 1–600 characters. The server records author and time. |
| `meet` | Unique peers in `invite`. Choose a room key from the environment, hall or auto. Default 25 seconds, allowed 10–600. |
| `gym`, `water`, `snack` or `return` | Idle agents only. Work cancels a break. Gym visits reserve 30 seconds, snacks and water 12. Recall early with `return`. |

> Actions can conflict even after a free-space check. Re-read availability on 409. A meeting only animates the participants. Deliver task messages through the harness itself.

## Report files and health

Add any of these optional fields to an existing agent snapshot. The example describes one shared text file and a context window with 52,000 tokens free.

```json
{
  "context": {"used": 12000, "limit": 64000},
  "files": [{"name": "review.md", "text": "Mobile checks passed."}]
}
```

- **Context** takes nonnegative integer token counts and a positive limit, each up to ten billion. Use the latest window occupancy. Cumulative usage across turns would double-count earlier prompts. Omit unknown readings.
- **Files** accepts up to 24 items with names up to 180 characters. Optional plain text is limited to 16,000 characters per item. The entire request must still fit 32 KiB. Only share information suitable for all authorized feed clients.
- **Failure** uses the lowercase key `failure` with a short explanation of up to 4,000 characters. Remove it after recovery. Keep tokens and private logs out of diagnostics.

The local viewer uses a separate same-origin route for managed desks. A bearer token cannot grant access to that file browser. Detected sessions share no project directory. In Health, a successful office check confirms the feed responded. Use the original tool to check provider access.

## Publish terminal excerpts

A monitor can show a short command, recent output and an exit code. Explicit excerpts are shared with clients of the feed. Decide what the audience may read before sending anything.

```sh
python3 bridge.py update lead --name Codex --task "Verify release" --state working --progress 90 --terminal-input "npm test"
python3 bridge.py update lead --name Codex --task "Verify release" --state active --progress 95 --terminal-output "24 passed" --exit-code 0
```

### The terminal object

```json
{
  "terminal": {
    "input": "npm test",
    "output": "24 passed",
    "exitCode": 0
  }
}
```

Include the object inside a full agent write. Input accepts up to 500 characters, output up to 4,000. The integer exit code ranges from −255 to 65,535. Provide at least one field. The display keeps up to 64 characters of command and three short output lines.

### Choose a safe summary

Prefer a fixed command label and test counts. Drop file paths, credentials, client names, private environment variables and entire logs. The built-in filter is a fallback. A later snapshot without `terminal` clears the preview.

> Automatic discovery applies a narrower filter to recognized shell records. Those excerpts stay in the local UI. An adapter’s explicitly supplied text follows the sharing rules of its feed.

## Serve a remote feed

Implement `GET /agents` on a trusted HTTPS service. The browser validates each complete roster before replacing its previous view. This minimal response shows a manager and a mini awaiting a decision.

```json
{
  "agents": [
    {"id":"lead", "name":"Codex", "task":"Edit notes",
     "state":"working", "progress":60},
    {"id":"mini", "parentId":"lead", "name":"Pi",
     "task":"Review examples", "state":"help",
     "question":"Keep both examples?",
     "requestId":"decision-7", "progress":null}
  ],
  "notes": []
}
```

### Validate before publishing

- IDs must be unique. Include a nonempty name, task and valid state. For feeds, set progress to a number from 0 to 100 or `null` when unknown. The write API always needs an integer.
- Every mini must point directly to a manager present in this response. Help requires a question and a request ID.
- If you include `conversation`, supply an array of entries with nonempty `messageId`, a string `prompt` and an optional string `answer`. Only send `managed` for valid managed history.
- Optional notes use `id`, `author`, `text` and a positive Unix millisecond `created` value. Include `agentId` for attribution. Put newest first.

> To test rejection, duplicate a worker ID in a fixture. The client should retain the previous roster. A malformed note is filtered separately from the worker list.

## Operate the connection

Keep the included Python server bound to `127.0.0.1:8765`. A remote service must independently authenticate clients and own its authorization policy. Use a separate credential for each deployment. Keep the office token out of application URLs.

### Browser and device setup

Use an HTTPS base URL without a query, fragment, embedded credentials or redirect. Allow the specific client origin to perform GET, POST and OPTIONS with Authorization and Content-Type headers. The Pages origin is `https://gabecodez.github.io`. The native preview origins are `https://localhost` on Android and `capacitor://localhost` on iOS.

| Result | What to inspect |
| --- | --- |
| 400 | Verify JSON object shape, valid field lengths and the Python server’s 32,768-byte request limit. |
| 401 | Confirm the bearer token belongs to this server instance. Check for a restart. |
| 403 | Check the host and origin. Launch operations require an enabled local UI. |
| 404 | Confirm the endpoint, registered ID, inbox setting and invitees. |
| 409 | Re-read current state before retrying. Look for a replaced request, unavailable member or occupied room. |

### Recover after an interruption

Reconnect with the current credential. Check the roster before replaying state. Re-register managers first, then children. Restore unfulfilled questions from your own records and record their new IDs. Avoid replaying completed actions and provider calls.

> The server’s token is office-wide. An integration controlling one worker should use an intermediary that enforces that restriction.

## Finish and test a release

Keep completion distinct from departure. A consumer can acknowledge the result in the office, but the adapter still owns the lifetime of the registered desk.

```sh
python3 bridge.py update lead --name Codex --task "Publish notes" --state done --progress 100 --output "Release notes are ready."
```

Wait for the wave. Read and acknowledge the result. Then remove the two managers and confirm the mini disappears with its parent.

```sh
python3 bridge.py leave review
python3 bridge.py leave lead
python3 bridge.py roster
unset PIPSHIFT_TOKEN
```

### Acceptance checks

1. A fresh manual server starts empty. A registered worker gains exactly one seat and a child shares it.
2. A replaced question rejects the older request ID. Inbox polling returns the pending message until it has a matching reply.
3. Competing reservations for the same space conflict. Different spaces can run concurrently. An interrupted meeting releases participants. A note remains after its author leaves.
4. A malformed remote snapshot preserves the previous view. A valid update recovers it.
5. After shutdown, a fresh server has no old roster. Start the exercise again with a fresh credential.

> Stop the manual bridge with Ctrl+C in terminal A. For code changes, run `npm ci` and `npm run check` at the repository root. Consult the [contributor guide](https://github.com/gabecodez/pipshift/blob/main/CONTRIBUTING.md) for focused tests and source locations.
