## Pick an office

Start with the kind of work you want to see. A robot can represent a real conversation, a process the bridge can see, or an example in the demo. The controls available at its desk tell you which one you have.

{{office}}

| If you want to… | Start here |
| --- | --- |
| Explore without signing in | [Web demo](https://pipshift.tech/office/). Try the example team and its scripted replies. |
| Follow existing sessions | Desktop app or local bridge. Discovered desks are read-only. |
| Start a conversation | Desktop app or local browser with launch enabled. Install and sign in to a supported CLI first. |
| Answer questions from another tool | Connect an adapter that publishes questions or accepts messages. |
| Check in from a phone | Use a mobile preview with a trusted HTTPS adapter. |

> Try this first. Select a pink bubble, answer the question and open **Activity**. You can practice the entire interaction in the demo before connecting a real project.

## Set up your first desk

Pippy leads the first-run guide. Entering the office zooms in as your team walks through the door. Refreshing restores occupied desks. **Skip** takes you straight to the room. Reopen it from **Settings → Replay setup guide**. A browser or app with local storage disabled may show the guide again.

1. **Check the connection.** Desktop and mobile apps start with sound on and remember a mute choice. Web sound starts off. The web demo uses a sample team. Choose **Connect my office** at the end to enter a trusted bridge URL and token. The local office checks which chat tools are installed. Authenticate them separately. Detection alone cannot confirm account access.
2. **Choose your office.** Select a design. The choice applies immediately. Change it later with the paint roller.
3. **Meet your agents.** Enter the room or choose the shortcut to create a desk. Sending a live prompt may use a paid provider.

### Choose a view

Select a robot for a short conversation or use **Agents** for the full panel. **Chat** shows the available conversation and accepts messages on writable desks. **Details** shows task progress, team links, outfit controls and results. Questions and tasks awaiting acknowledgment open there directly.

**Terminal** opens the agent console. Type `help` to list commands. Try `status`, `history` and `output`. Use ↑ and ↓ to recall commands. Type `ask What remains?` to message a writable agent. Switch back to Chat to see the reply. The `clear` command clears the visible log only.

> **Open system terminal** is available for locally created desks with launch enabled. It opens a separate shell with your permissions. Save files elsewhere before closing a temporary desk. The console never submits commands to a detected process.

## Install the desktop app

[Choose a package](https://pipshift.tech/#setup) for the computer that runs your agents. The download button uses browser platform hints. If it offers a choice, check your system settings for the CPU type. Pick **Other platforms** to see every build.

| Platform | What to do after downloading |
| --- | --- |
| Windows x64 | Extract the entire ZIP. Open `Pipshift.exe` inside the extracted folder. The executable depends on the files beside it. |
| macOS 14 or newer | Choose Apple silicon or Intel. Unzip and move `Pipshift.app` to Applications. |
| Linux x64 | Extract the tarball. From the extraction folder run `./Pipshift/Pipshift` in a graphical session with WebGL 2. |

### Check the first launch

1. Use the [release notes and checksums](https://github.com/gabecodez/pipshift/releases/latest) to check the download. The builds are unsigned. macOS builds are also unnotarized. If your device blocks the app, use the browser setup on the next page.
2. Open **Office → Local office**. A quiet room can be normal. Open a supported harness and start a short task to confirm detection.
3. Choose **View → Always on top** to keep the room above an editor. **Office → Open in browser** shares the running bridge with a tab.

From desktop 0.8.0, **Update now** verifies the signed checksum, installs and restarts. Keep 2 GB free in a writable folder. Finish tasks and save notes first. Older copies require one manual upgrade. **Settings** controls daily checks. You can defer or skip a version.

## Run from a terminal

Use Git and Python 3.9 or newer. The checkout already contains the browser app. The following commands use a POSIX shell. On Windows, use Command Prompt and substitute `py -3` for `python3`.

```sh
git clone https://github.com/gabecodez/pipshift
cd pipshift
python3 bridge.py serve --launch
```

Open [127.0.0.1:8765](http://127.0.0.1:8765/) on that computer. Leave the terminal open. It prints a private token for external adapters. The local tab connects automatically. Keep screenshots of the terminal private.

### Choose one startup mode

| Command suffix after `bridge.py serve` | Capabilities |
| --- | --- |
| No flags | Discover sessions and accept explicit updates. |
| `--launch` | Also let the local office start chats and send follow-ups. |
| `--manual` | Skip discovery. Ideal for testing an adapter with fictional data. |
| `--manual --launch` | Start local chats without scanning for other sessions. |

### Return tomorrow

Stop your own foreground server with Ctrl+C. To restart, change into the same checkout and run only the server command. Cloning again into a populated folder will fail. If Pipshift is already running in a desktop window, use its browser menu to open the existing office.

> A launch-enabled office can use signed-in provider accounts. Keep it on a trusted single-user machine and leave its loopback address private.

## Find a project

Open **Agents** to see each project’s tasks and status. Select the project heading to focus on its cubicles. Use **Reset view** to see everyone. Questions and finished tasks from every project still appear in **Inbox**.

On a phone, tap a face in **Agents** to zoom in and follow that worker or mini. Drag, zoom or use **Reset view** to stop following. Use the button beside the face for chat, replies or review.

Walls with open doorways separate projects. A team can fill several rows without a wall between them. Subagents stay with their manager. Hover over one to see its harness name, such as **Baby Codex**. Siblings can share a name. Their tasks and messages stay separate. Project signs hang on the walls. Hover over an agent for its name.

### Arrange shared spaces

New offices include **Conference room**, **Kitchen**, **Reception** and **Gym**. Use the paint roller to remove any of these or choose **Rooms per row** for extra meeting space. The local bridge remembers the choices after restart. The public demo remembers them in browser storage.

### Choose a room

Pipshift groups local desks by reported working directory, Git checkout or workspace. Desks without this information share General. When creating a desk, enter a **Project room** or choose an existing one. To move a manager and its subagents, open **Details → Project**. **Automatic** restores the original grouping. Seating changes leave the harness and its working directory alone. Manual assignments last for the bridge session.

### Read activity

When Orca identifies a Codex or OpenCode provider, one desk follows the journal across known thread changes. Independent sessions keep their own desks. Linux can also detect presence by process name. Without session records, Pipshift cannot tell what that process is doing.

A robot with a question raises one hand. Agents and reception blink and glance at passers-by. Readers scan the monitor. Thinking robots tap their chins when they have a public summary. Tool calls and thinking without a shared summary show typing at the monitor. Use **Settings → Reduce motion** for still poses.

## Read the room

Use the left and right buttons or **←** and **→** to turn between eight views. Walls fade above desks. **↑** and **↓** jump to north and south. Drag or hold **Shift** with the arrows to pan. Zoom with **+**, **−** or the mouse wheel.

The film button holds a compass angle at each desk. The tour favors the front and the two front diagonals. Side and back views appear occasionally. Nearby sounds stand out. Help calls and cheers carry farther. Drag or turn to take control. Press **Esc** or Stop for the overview. **Reset view** faces southeast.

{{states}}

### Inspect a result

Hover over or tap a cloud to read a shared summary when available. Click a worker for a conversation or its monitor for the latest work. Completed tasks earn a wave from the chair and a cheer from idle coworkers and reception.

Open **Inbox**, read the result and choose **Acknowledge**. The agent can resume work, take a break or leave if its session has ended. **Acknowledge & say goodbye** clears a result whose worker already left. Sending a follow-up also clears the wave.

> A command can finish between two refreshes. A neutral pose tells you the office has no more specific activity signal at that instant. Check the harness before interpreting silence as a stalled job.

## Read files and check health

Click a computer or choose **Files** in the agent panel. Read the task, recent output and any terminal lines. The desk stays linked while the worker is away.

- **Local managed desk.** Choose a file to read up to 32 KiB of text. Use **Refresh files** after a change. Build project files stay in the displayed folder. Copy important files out of other desks before closing them.
- **Detected session.** The monitor shows what the harness reported. The viewer has no access to the project directory.
- **Connected adapter.** The adapter decides which files and previews to share.

### Include a file in chat

Choose **+ File**. Pipshift copies the name and UTF-8 text into an editable draft. Check for secrets, trim it to the 4,000 character message limit and choose **Send**. Switching tabs in the same office preserves typed drafts.

### Check a connection

**Health** shows the latest bridge reply and any reported agent failure. **Check connection** requests a new office snapshot without submitting a prompt. An offline office keeps its last good data. Check the server or token first. If the office responds but a turn failed, check the harness sign-in and model settings.

The battery on the back of the head shows remaining context in five steps. Health shows the token count. A harness that supplies no measurement keeps its regular vents. A new context window can refill the battery.

## Start and continue a chat

Install and sign in to a [supported CLI](guide.html#launch-profiles). **Create** checks again each time you open it. A desktop app may inherit a different PATH from a terminal. Use **Missing a harness?** for setup details and custom ACP profiles.

### A first conversation

1. Select **+ Create** to open a full-screen gallery. Search or pick an avatar. Installed harnesses appear first. Unavailable options stay visible so you can check what is missing. Choose a model if offered, then enter a short request such as “Suggest three names for a release branch.”
2. Use **All agents** to return to the gallery without losing the task draft. Review the options, then select **Start harness**. A blank prompt requests a greeting. Both paths contact your configured provider and can incur fees.
3. Select the new desk. Ask “Which one is easiest to scan in a log?” in **Follow-up prompt**. Inspect the answer in the same conversation.
4. Save any output you need. Select **Close desk** when finished.

**Harness default** uses the tool’s settings. A model choice stays with this desk for follow-ups. Check **Details** to see your selection. Use **Enter model ID…** where offered. For ACP, **Load models** opens a temporary session without sending a prompt. Orca lists models per provider.

## Build a project with OpenCode

Choose **Create → OpenCode → Build project**. Pick a tool-capable model. Set an optional room name and enter your task. Try “Build a recipe website and ask a General helper to make the recipe cards.” Review the permission description and click **Start project**. For a chat-only OpenCode desk, **Details → Reuse task in Build project** copies the task into a new form for review.

OpenCode can read, search and edit files and delegate to General and Explore. Pipshift requests that shell commands and external folders stay disabled. Your installed harness enforces these permissions. Only use trusted local configurations. Provider fees may apply to helpers too.

Open **Files** for the exact location. Each project starts in a unique directory under `~/Pipshift Projects` and keeps that directory between messages. Closing the desk ends the conversation but preserves the folder. A room name groups desks visually. It never grants access to an existing repository.

**Office options** holds the team snapshot, personalization and bulletin board controls. **Activity** on the left opens a scrollable stack of up to 80 recent updates. Scroll away from the top to keep your place when another note arrives. Close with Escape or ×.

### What the local chat can do

Native and ACP chats keep a session. Headless CLI chats pass recent messages to a new process each turn. Tools can use their own permissions. Check them before sending prompts. Pipshift allows 24 created desks and four running prompts at once. Build turns time out after 15 minutes. Chat turns time out after three. The office keeps up to eight completed turns, with up to 16,000 characters per answer.

> **Open in another app** starts an Orca agent in the active workspace or opens a task file in Windsurf for you to send to Cascade. Continue working in that app.

## Talk, dictate and reply

Choose **Talk** or the microphone icon on a phone. Check the selected recipient before sending. For a specific agent, select its desk and choose **Chat**. A detected session needs an adapter inbox before it can accept chat through Pipshift.

| Control | What happens |
| --- | --- |
| Type | Enter sends. Shift+Enter adds a line. |
| Dictate | Recognition fills an editable draft. Review names and commands before sending. |
| Voice mode | Each completed utterance is sent automatically. Pipshift waits for the matching answer, reads it aloud and listens again. |
| End voice | Stops listening and playback. A message already sent can still finish. |

### When a robot asks for help

Select its pink bubble or open **Inbox**. Read the exact question, type your answer and submit. A reply belongs to that request. If the question changes while you type, reopen it and check the new wording before answering.

### Microphone checklist

Use HTTPS or the local loopback office. Grant microphone permission only when you want speech input. Browser speech recognition can send audio to an online service. Voice playback can expose a response to anyone nearby. For confidential work, type in a private space.

> Changing recipients, hiding the tab or closing the panel stops the voice loop. Each live voice turn may cost money. If you only want a transcript, choose **Dictate**.

## Manage a team

When a new baby joins, its manager steps away from the chair. The baby pops out of a small door on the manager’s back. When it needs to type, it hops onto the fixed desk. A typist pulls the keyboard into reach. Two babies can share it with a manager, pressing individual keys. The rest open laptops on the floor nearby. Use **Agents** to find a specific baby. A paper report signals a review and sends no messages or approvals.

Idle babies can roam and visit the kitchen while their manager works. After review, closed sessions return through the hatch. Reduced motion skips these trips.

Tap the pink **Whistle** near **Activity** to bring everyone back to their desks. After eight seconds together, routines resume. Tasks and bookings continue. Mute silences the whistle.

{{hierarchy}}

### Follow a handoff

A manager may visit the arcade during context compaction and return when work resumes. Brief gaps in the transcript are normal. If the worker appears at another desk, check whether the integration preserved its ID or linked it to the previous session.

## Watch agents exchange messages

When a supported Codex or OpenCode record identifies both participants, Pipshift briefly shows them talking. This also works for supported Orca-hosted Codex sessions. Babies can visit a manager or another baby across the office. Pipshift uses the recipient ID for this animation and keeps the message body out of the cue. An adapter can supply `talkingTo` for a direct chat or a common `meeting` name for a group.

If two agents stay at their keyboards, check that both sessions are visible and still active. A process-only desk, missing recipient ID or expired event cannot start an exchange.

### Understand a meeting

Open **Agents → Meet in the hall** in any layout. With reception enabled, click Pippy or the bell and choose **Meetings**. Conflicting requests from different projects can trigger a ten-second paper-ball fight. The existing booking stays in place. Choose the hall or a conference room, select managers and start a 45-second meeting. Each room holds four. Reopen the space to end it early. Direct chats still happen at desks. Meetings move avatars. Send real messages through your harness.

> Keep an eye on the selected desk’s task and activity history. A process-only placeholder can represent multiple processes with no readable session. Check the session record to confirm its workload.

## Personalize the office

Open the paint roller or **Settings → Office design**. Switch among Studio, Tea room, Arcade and Seaside. Your current tasks keep their place. The desktop app and your browser save room choices separately.

{{looks}}

### Give a robot its own look

Select a robot, choose **Outfit** and rotate the preview with the arrows. Set clothing, fabric color, hat and accessory. Choose **Wear it** to keep the selection for this agent in this browser. To restore its original appearance choose **Reset**, then **Wear it**.

### Let the agent decide

In a created chat, leave **Let agent choose clothes and desk decor** checked to include appearance options in each prompt. The agent can skip a choice. This adds prompt text within the same turn. A saved outfit takes precedence until you choose **Let agent choose again**. The robot can still decorate its desk.

Minis have individual outfits and share the manager’s shelf, partition and mug. Select **Pet** or hold a robot for half a second to see hearts. Petting makes no request to the provider.

### Seasonal decorations

Your local calendar changes the office automatically. Look for portraits on Martin Luther King Jr. Day and Reformation Day, a shamrock on March 17, eggs and a cross on Easter Sunday, and the US flag on July 4. December brings a tree, lights and presents. The Hanukkah menorah advances at 6 pm local time for eight evenings. This approximation keeps your location private.

## Use the shared spaces

The yellow note button beside the paint roller opens the bulletin board. You can also select the board behind reception. A red dot marks new posts. The six newest pins appear on the wall, and the board lists up to 30 notes with author and local time.

### Leave a note from a chat

1. Select a locally created desk and enable **Pin reply to bulletin board**.
2. Ask for a concise handoff, such as “List the two checks left before release.”
3. Send the prompt. Read the full answer in chat and check the board for a note of up to 600 characters. A managed chat’s note stays in the local office.

### Take a break

Reception waves when the door opens. Idle workers can dance or cheer. New mini reports can trigger a visual review with the manager. This grants no approval. After typing a tool call, the worker watches the screen quietly. A timed wait permits a break if the whole trip fits. An early result calls the worker back.

Enable sound to hear footsteps, speech, snores and object effects. Soft mouse clicks accompany typing and stop when work pauses. Closer agents sound louder. Minis have a higher voice. Speech synthesis depends on your device.

Follow the kitchen aisle to the lounge, then the arcade. Click a couch or the arcade cabinet to invite an idle agent. Between trips, agents stretch or nod off before a short nap. For keyboard access use **Settings → Explore office items**.

Click the gym mat behind reception to invite an idle agent for two sets of five presses. An adapter can also request workouts, snacks or drinks. A busy station may decline.

> Adapter notes can be seen by connected office clients and survive a desk departure. Post information suitable for everyone who can open the feed. Restarting the bridge clears its notes.

## Connect another device

The public website starts in demo mode. To view a compatible remote feed, open **Demo office** and enter the URL and bridge token you received from the service operator. Use an HTTPS adapter you trust. Never paste a provider API key into this field.

{{flow}}

### On a phone

The Android and iOS previews bundle an offline demo. They need a reachable HTTPS adapter for live sessions. A phone’s loopback address points to the phone itself. Keep the desktop bridge on its original loopback address. See the [mobile build notes](https://github.com/gabecodez/pipshift/blob/main/mobile/README.md) for simulator and test builds.

### Check a new connection

Ask the operator to publish a disposable test agent with a unique name. Confirm it appears, send an answer to a test question and check the reply at the adapter. Try messaging only if the agent enabled an inbox. Use **Live office → Return to demo** to leave.

> Create and launch real harnesses on the computer hosting them. The phone can inspect updates and send supported replies. It cannot scan a laptop’s sessions or launch its tools.

## Troubleshoot the office

Start with a single test desk. Change one variable at a time. Keep the original harness open so you can compare its actual progress with the display.

| Symptom | First check | Next action |
| --- | --- | --- |
| No workers | Is the label **Demo office**, or is this a live connection? | Start a recent supported session. Check whether the bridge uses `--manual`. |
| Missing Create option | Does the local server allow launch? | Open the desktop office or restart your own bridge with `--launch`. |
| No installed tools | Does the same account see the CLI? | Check PATH and sign-in. Restart the bridge from that shell. |
| Sleeping worker | Is this a Linux process placeholder? | Check the original session for activity. A process name alone gives no progress. |
| Blank room | Can the browser run WebGL 2? | Try a supported browser with graphics acceleration. Reset the view. |
| Flicker on Windows | Compare **Office → Open in browser**. | Try **View → Graphics compatibility mode**. Save chats before restarting. |
| Remote roster looks old | Was the last poll rejected? | Ask the operator to inspect feed validation, origin settings and credentials. |
| No microphone | Is speech available in this browser? | Check permission. Try the local browser or use typing. |

### Before reporting an issue

Open **Settings → Report a bug** and describe the shortest way to reproduce the problem. Use invented examples and omit secrets. **Review on GitHub** sends the draft, platform and app version to [GitHub Issues](https://github.com/gabecodez/pipshift/issues). Sign in and select **Create** to publish it.

## Know what stays behind

A desk is a view of a session. Before shutting down, copy any final result you need to retain and check the original tool for its own history settings.

| Location | What it can contain | How to clear it |
| --- | --- | --- |
| Browser tab | Current connection, activity and held results | Return to demo or reload. |
| Browser or desktop storage | Room selection and saved looks keyed by agent identity | Reset individual choices or clear local site data. |
| Local bridge memory | Updates, recent answers, inboxes and notes | Stop the bridge that owns the session. |
| Created desk | Working directory and chat | Close the desk. Remove saved Build folders manually. |
| External provider | Provider-specific history or logs | Use the provider’s controls. |

### Sharing an office safely

Before screen sharing, check the board, agent names and visible replies. Automatic command previews filter details but agent output can still include project information. With **Include office layout, desk and team counts** enabled, a provider receives the chosen layout snapshot with that turn.

Quitting the desktop window that started the bridge stops that server. A window attached to an existing server leaves it running. Minimize the owning window to keep its session alive.

> For a presentation, use a fictional team and the public demo. Review the [privacy policy](https://pipshift.tech/privacy.html) before connecting real work.
