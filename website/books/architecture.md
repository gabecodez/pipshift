## Follow one agent

Suppose a coding agent starts running tests. Its harness records a tool call. A few seconds later a robot turns toward a computer and starts typing. Three pieces of software made that happen.

```text
  Harness           Python bridge          Web client
  records a    ->   reads the event   ->   draws a robot
  tool call         and labels it          at a desk
                    "working"
```

The **harness** is the program that runs the agent. Examples include Orca, Codex and Pi. The **bridge** is a small server that translates their different formats into the same set of fields. The **client** is the office you interact with.

### Two clocks

The client usually asks the bridge for a new snapshot every 2.5 seconds. A snapshot is a description of the office at one moment. Between requests, the browser draws the office about 30 times per second.

That gives the renderer roughly 75 chances to draw motion between two readings. A tap of the robot’s fingers is animation. The decision to face the keyboard comes from the last reported work event. A very short command can finish between two readings.

> Start with `src/main.js`. Find `poll` to see how data arrives, then `frame` to see how the browser spends the time between polls.

## The tools in the stack

| Part | What it does | Where to start |
| --- | --- | --- |
| Python | Serves local requests and combines sessions. | `bridge.py` |
| SQLite and JSON Lines | Store events for some harnesses. A reader queries tables or reads one JSON record per line. | `discovery.py` |
| JavaScript modules | Manage the current roster, input, dialogs and timing. | `src/main.js` |
| HTML and CSS | Draw the clickable buttons, chat, labels and speech bubbles. | `docs/office.html` and `docs/style.css` |
| Three.js and WebGL | Describe the 3D room and draw it using the graphics hardware. | `src/world.js` |
| Web Audio | Decodes sound effects and mixes them when the user enables sound. | `src/sounds.mjs` |
| esbuild | Combines source modules, images and sounds into the browser bundle. | `scripts/build.mjs` |

### Why so many files?

Most modules own one decision. For instance, `src/activity.mjs` decides whether a worker should type. It knows nothing about drawing hands. That lets you test the decision from a terminal without creating a 3D scene.

> Edit the source modules. Running `npm run build` generates `docs/club.js` again, which overwrites edits made directly to the bundle.

## How a desk gets its data

The bridge can learn about a worker in three ways.

1. **Detect a session.** `discovery.py` reads supported local journals and recent transcript records. A running process on Linux can establish presence even when there is no detailed activity.
2. **Start a desk.** `runner.py` keeps a collection of managed sessions. The local UI can ask a configured harness to answer a prompt.
3. **Receive a report.** An adapter can send a snapshot to the bridge. A remote office can also implement the same HTTP interface.

### One shape for many tools

Here is a simplified example of one row in `GET /agents`.

```json
{
  "id": "build-17",
  "name": "Codex",
  "project": "Website",
  "task": "Run browser tests",
  "state": "working",
  "progress": null,
  "context": { "used": 12000, "limit": 64000 }
}
```

The agent is working, but the fraction of tasks completed is unknown. The context reading means 52,000 tokens remain. These are independent measurements. A job can be almost finished while its model still has plenty of context.

`src/bridge.mjs` checks each incoming roster. When a response fails validation, the client keeps the last good office visible.

## Identity survives a handoff

The hardest question in a moving office is often “Is this the same worker I saw last time?”

### Three different identifiers

- An **agent ID** follows a session. Two agents called Pi can have different IDs.
- An **array index** locates a row in the current snapshot. It may change after a departure.
- A **bay** is a physical cubicle in the scene. It may change when a project is rearranged.

```text
   agent ID        current row       physical bay
   build-17   ->       0        ->        2
   tests-02   ->       1        ->        0
   helper-5   ->       2        ->        2 (mini)
```

A helper’s `parentId` points to its manager. The client can label two helpers “Baby Pi” and still deliver a reply to the right one.

### What happens during compaction?

A harness may compress a long conversation or continue it under a new session ID. `continuity.py` recognizes explicit markers and predecessor links. The bridge passes a compacting flag on the outgoing copy while retaining the previous seat in memory. The break controller can request a route to the arcade once per pause. Clearing the flag cancels the visit. There is no completion or door animation.

Orca can also host Codex and OpenCode. The journal and the provider transcript may describe the same work. `discovery.py` merges known provider identities so the office can keep a single desk.

> If a duplicate appears, inspect the pairing of session IDs first. Hiding every worker with the same harness name would also hide independent sessions.

## How does a conversation reach the screen?

1. `communication.py` looks for an explicit sender and recipient in recent supported events. Codex task paths are scoped to their own team. OpenCode can identify a delegated session in a tool record.
2. The bridge maps provider and handoff IDs to the desks the user sees. It sends a temporary `talkingTo` ID. The cue carries no message body.
3. `src/bridge.mjs` drops a link when its peer is unavailable. `src/meetings.mjs` picks the visitor. `src/navigation.mjs` reserves the route, then `src/world.js` turns the two characters toward one another and alternates their talking poses.

The whistle in `src/recall.mjs` pauses visual trips. Visitors retrace the path they walked as soon as it clears. The bridge keeps running.

The small door also uses the traffic system. `src/homecoming.mjs` reserves space for the manager to stand in the aisle. The baby follows the same route in reverse on arrival. Each sibling waits its turn. Refreshing with an existing roster skips the entrance.

## From a state to a pose

Read `src/activity.mjs` first. Its `deskPose` function chooses a short pose name from the report and any interruptions.

| Input | Visual result |
| --- | --- |
| Active | A neutral, attentive worker |
| Thinking | A thought cloud for a shared summary, otherwise a working pose |
| Working | Turn to the monitor and move the hands |
| Question | Raise a hand and offer a reply |
| Idle | Breaks, stretches, occasional dozing and a nap |
| Finished | Wave until the result is acknowledged |

### Drawing one frame

`src/world.js` checks who is walking, talking or visiting a station. It positions the worker, then applies the appropriate gestures. `src/robot.mjs` builds a robot from groups of parts. Rotating the head also rotates its eyes, hat and battery because they belong to the head.

The face and the UI live in different coordinate systems. The face has a position in 3D space. A button on the page has a position in screen pixels. Projecting the head through the camera tells the browser where to put its bubble.

`src/tails.mjs` points the tail at that projected position after bubbles have shifted to avoid a collision. CSS hides the separate tail layer along with the bubbles when a dialog opens.

> A thought cloud can only show a summary supplied by the harness. Animation cannot recover missing or private reasoning.

## How robots move safely

`src/navigation.mjs` starts by grouping managers by project. Each project starts on a new row. Only managers occupy cubicles. Helpers reserve individual floor spots at the same desk. Two can share the keyboard. Other typists use laptops on the floor. Large groups get more floor space without changing desk numbers.

### A trip to the kitchen

```text
     chair      wall        wall       counter
       |                                  ^
       |                                  |
       +---------- clear aisle -----------+
```

A path is an ordered list of points. A snack run follows the center aisle through the back hallway to the counter. The worker moves along one axis at a time. A diagonal shortcut would risk crossing a cubicle wall.

`Traffic` compares the proposed route with other reserved routes. If two paths come too close, one worker waits. The moving worker releases each passed segment so a teammate can cross behind it. `src/chair.mjs` handles the small hop and turn near a seat.

### A booking is a different problem

Traffic answers “Can I walk there?” A booking answers “Who gets to use the room?” The bridge keeps the reservation in `office.py`. A competing project can trigger a paper-ball fight in `src/disputes.mjs` without taking over the booking.

Small social events also stay in the client. A party does not complete a real task. A departing avatar can linger by its old desk after its managed session has already closed.

## A prompt and its reply

Imagine sending “Check the headings” from a managed desk.

```text
  Chat form -> POST /prompt -> Studio.action
                                    |
                             background thread
                                    |
  chat log  <- GET /agents  <- harness result
```

1. `deliver` in `src/main.js` chooses the route. A managed desk uses `/prompt`. A connected inbox uses `/message`. A detected session alone is read only.
2. The local handler checks the request. `Studio.action` in `runner.py` looks up the desk, assigns the turn an ID and starts a background thread.
3. `Studio.turn` calls the harness. The agent might use a command-line interface or the Agent Client Protocol (ACP), a structured way for an editor and agent to communicate.
4. When the result arrives, the studio updates the history. A later poll refreshes the chat and starts the completion animation.

### Why a thread?

An agent might take a minute to reply. If the bridge held its shared lock throughout the call, other requests could stall. The worker does the long wait outside the lock and takes the lock to publish its result.

A second race can happen in the browser. If an old poll finishes after a newer one, its result is stale. A sequence number in `poll` tells the client which answer it can still accept.

## Inspect a problem

Click a monitor to open its work, then select **Health**. Start with the narrowest test that explains what you see.

| Symptom | Check first |
| --- | --- |
| Every desk looks stale | Check the last office reply and retry the connection. Is the local bridge running? |
| One prompt failed | Read that desk’s error and check the harness sign-in and model settings. |
| No keyboard animation | Check whether the harness reported actual tool work. A listening agent can be busy. |
| Battery missing | Check whether the snapshot contains both a used count and a limit. |
| No files | Check whether the desk is managed, detected or connected through an adapter. |
| A helper sits in the wrong place | Follow its parent ID and the bay assignment in `layout`. |

### What files can the page read?

`inspection.py` lists supported text files from a locally managed desk’s working folder. OpenCode Build creates a persistent folder under `~/Pipshift Projects`. Other managed desks use temporary directories. An adapter can explicitly send a filename and text. A file mentioned in a message cannot grant access to your computer.

**+ File** uses the browser’s picker. It puts the selected text into your draft. Check it before sending. The configured provider may retain messages.

> An office check only tests the bridge. It cannot prove that a provider will accept the next prompt.

## One office on several platforms

The same JavaScript renderer runs in several containers.

- **Website.** GitHub Pages serves static files from `docs/`. The animated homepage drives the scene with `src/showcase.mjs`. It works with a scripted roster.
- **Local browser.** `python3 bridge.py serve` starts a server on the computer’s loopback interface. The browser can use the office and read the local snapshot from one origin.
- **Desktop.** The desktop application packages the local service with Python and Qt WebEngine. PyInstaller builds packages for the target operating systems. `desktop_app.py` is the entry point.
- **Mobile previews.** Capacitor wraps the web client. A phone needs a reachable HTTPS adapter for live data. Its own loopback address refers to the phone.

### What gets rebuilt?

```text
  src/ + assets  ->  esbuild   ->  docs/club.js
  book sources   ->  Markdown  ->  public HTML
  public HTML    ->  Chromium  ->  PDF guides
```

The release workflows build the different packages. The desktop updater checks a signed manifest and the downloaded archive before replacing the installed application.

> The demo is a convenient place to experiment. A change to the animation does not require a paid model or a real project.

## Try one small change

Change how dramatically a thinking worker tilts its head. This is a small way to practice tracing behavior through independent modules.

### 1. Find the decision

Open `src/activity.mjs` and locate the branch for `thinking`. Then find `ponder` in `src/play-poses.mjs`. Notice which function chooses the pose and which moves the parts.

### 2. Make one edit

Change the size of one head rotation slightly. Leave the reduced-motion branch intact. From a checkout with Python and Node.js installed, run these commands.

```sh
npm ci
npm run build
npm start
```

Open [the local demo](http://127.0.0.1:8080/office/?demo). Watch a thinking worker, then a typing one. Try Reduce motion. Stop the local server with Ctrl+C.

### 3. Test the result

```sh
node --test test_activity.mjs
npm run check
```

The first command tests decisions about activity. The second runs the wider Python and JavaScript suites and checks the generated files. Neither test can judge how cute the animation looks. That is why the visual check matters.

> Next exercise. Trace a single completed task through `src/lifecycle.mjs`. Explain why a repeated poll does not restart the cheer.
