# Pipshift

[Project site](https://pipshift.tech/) · [Documentation](https://pipshift.tech/guide.html) · [Open the web demo](https://pipshift.tech/office/) · [Download the desktop app](https://github.com/gabecodez/pipshift/releases/latest) · [MIT license](LICENSE) · [Contributor guide](CONTRIBUTING.md)

**An open-source visual workspace for AI agents.** Choose an installed harness, start a conversation and click the agent to follow up. See your other coding sessions alongside it in a PS1-inspired office.

[Start your office](#start-your-office) · [Supported sessions](#what-gets-detected) · [Connect an adapter](#explicit-integrations) · [HTTP API](#http-and-cloud-integration) · [Development](#development)

![Pipshift demo with harnesses and their subagents](preview.png)

[Inside Pipshift](https://pipshift.tech/architecture.html) · [Office manual](https://pipshift.tech/manual.html) · [Integration handbook](https://pipshift.tech/integrations.html) · [Brand and design guide](https://pipshift.tech/brand.html) · [PDF downloads and brand kit](https://pipshift.tech/guide.html#library)

## Explore the office

Pippy, the office secretary, shows you around on first launch. Choose **Skip** at any step to enter the office. The desktop and mobile apps start with sound on and remember when you mute it. The web office starts muted. Pick a design and enter the office. The camera zooms in while agents arrive. Reloading restores occupied desks. Replay the guide from **Settings → Replay setup guide**.

Select an avatar for a short conversation. Click a computer for its current task, output, terminal excerpt and files. **Agents** opens the full panel with **Chat**, **Files**, **Terminal**, **Health** and **Details**. Use **+ File** in chat to copy a UTF-8 text file into a draft. Review it before sending. The message limit is 4,000 characters including the filename.

**Health** shows the last successful office check, round-trip time and agent errors. Check connection refreshes the roster. The back of the avatar’s head shows remaining context when reported by Orca, Codex, a compatible ACP session or an adapter. The office leaves the vents visible when usage is unknown. A context reset can refill the battery independently of task progress.

The agent console accepts `help`, `status`, `output`, `history`, `clear` and `ask <message>`. Use ↑ and ↓ to recall commands. A local managed desk also offers **Open system terminal**. This launches a separate shell in its working folder with your user permissions. OpenCode Build folders persist. Copy important files out of temporary desks before closing them. The local-only `POST /terminal` action requires launch mode and accepts just the managed desk ID. Browser text never becomes shell input.

The [homepage](https://pipshift.tech/) shows a 20-second loop at one cubicle with a manager and two helpers. Click the scene to enter the interactive demo. The preview stops offscreen and has a pause button. A still image takes its place with reduced motion or without WebGL.

[Talk to an agent](https://pipshift.tech/#meet) opens a simulated chat. The microphone stays off until you choose dictation or voice mode. In the [wardrobe showcase](https://pipshift.tech/#wardrobe), pet the agent, browse four outfits and open the selected look in the demo.

[Preview the rooms](https://pipshift.tech/#rooms) on the homepage. In the office, select the **paint roller** next to the zoom controls or open **Settings → Office design**. Try the original **Studio**, a lantern-lit **Tea room**, a neon **Arcade**, or **Seaside** with striped awnings. The room changes immediately, including the kitchen and any extra rows. Desk positions, agent outfits and tasks stay in place. Your browser remembers the design separately for the local app and the public demo.

The office grows in rows of two cubicles as more managers arrive. The right wall of each occupied cubicle carries its harness mark or a pixel monogram. Subagents appear as miniatures named Baby plus their harness. Hover to reveal a name, select a worker or speech bubble to read its update, or open **Agents** to browse the team. Speech, thoughts and help requests type out letter by letter. Arrows and thought dots point toward the speaker even as bubbles move to avoid one another. Ordinary bubbles stay up for at least four seconds. Hover over or tap a thought cloud to expand a shared summary if available. Enable Reduce motion for instant text. Pink questions stay visible until answered. Sleep, water breaks and snack runs are shown through animation alone. Turn with the arrows or tap the film button for a tour of working desks. Drag to pan and scroll to zoom. Exterior walls fade as you turn. Cubicle backs stay solid below desktop height.

Manual turns take about a quarter second. The tour alternates close-ups and wider views, with a 3.6–6 second glide between desks in each 14-second shot. It starts from the nearest of eight fixed angles. Seven shots in each eight-shot cycle favor the front and its two diagonals, with an occasional side or rear view. Everyday sounds follow the center of the shot. Zoom out for quiet background activity or move closer to hear the nearest desk. Help calls and cheers carry farther. Workers, minis and reception blink independently and glance at people nearby. At a monitor, eyes move across short lines. These movements are animations and use no camera or screen capture.

When a subagent joins, the manager steps into the aisle and opens a tiny door on its back. Siblings pop out one by one and return the same way after their sessions close. Refreshing restores an existing crew in place.

Working minis hop onto the fixed edge of the desk and balance on their toes to share their manager’s keyboard. All siblings gather at their manager’s cubicle. Two can type alongside the manager at a time. Other working minis sit on the floor and open laptops. Every mini stays the same size, even in a large crew. Occasionally a mini loses its balance, lands beside the desk and hops back up if it still has work. A working agent grips the keyboard and slides it into place. If interrupted, the agent leaves it where it stopped. Individual keys dip under each hand and spring back between taps. Typing sounds pause during the slide.

Idle minis can roam while their manager works. They play peekaboo, explore the aisles and visit the kitchen for cookies or water. New work brings them back. **Settings → Reduce motion** keeps them at their desks.

Click the pink **Whistle** near **Activity** to call everyone back from breaks, visits and meetings. The team stays put for eight seconds after the last return, then normal routines resume. This changes only your view. Tasks, messages and meeting bookings continue. The whistle respects mute.

When a task completes, the robot hops onto its chair to wave. A short “hey” calls for attention. Idle teammates and the receptionist raise their hands with a “yay”. A finished manager leaving the office pauses for a drink before walking out. Select the robot or open **Inbox** and choose **Acknowledge**. The agent sleeps until new work arrives, or walks out if its session has ended. A follow-up also clears the wave. Unreviewed results from departed sessions stay in the current tab until acknowledgment or reload. Minis celebrate beside their manager and speak in a higher register. Speech and thought previews grow to five lines on desktop and four on small screens.

The public demo starts with a simulated team and requires WebGL 2. The demo uses simulated terminal commands, walks, water and snack breaks. Those animations never execute commands, send messages or pause a real task. Use Settings for reduced motion, demo pause and sound effects. Zoom toward a worker to hear it more clearly. Water breaks include a sip as the cup lifts. Brief dance parties bring out pixel confetti. [Sound credits](src/fx/README.md) list the recordings and original effects.

### Project rooms

Open **Agents** to see tasks and status grouped by project. Select a project heading to center its cubicles. Use **Reset view** to see the entire office. The Inbox covers every room.

Walls separate projects. Teams span as many open rows as they need, with a central doorway between projects. Project signs hang on the walls. Watch for typing hands, a chin tap while thinking or a raised hand for help. Hover for names. Subagents stay with their manager and use names like **Baby Codex**. Each keeps its own ID.

Use the **paint roller → Office upgrades** to add or remove conference rooms, a gym, a kitchen or reception. New offices include all four, with a single shared conference room for four people. Enable **Rooms per row** to add more. Existing settings are preserved. The other upgrades are shared across projects. The local bridge saves these choices in its configuration folder under `pipshift/office.json`. The public demo stores a separate selection in your browser.

Orca-hosted Codex sessions appear as **Codex · Orca** when the journal provides the provider identity. Pipshift uses the Orca session for activity and matches Codex thread IDs across handoffs. An independent Codex session can still have its own desk.

The local bridge uses a reported working directory, the nearest Git worktree or Orca workspace when available. Separate checkouts with the same name stay distinct. Desks without a project use General. Set **Project room** when creating a desk, or use **Details → Project** to move an existing manager and its crew. **Automatic** restores the original grouping. A room assignment changes seating only and lasts for the bridge session. For adapters, send a short project label on every update, for example `python3 bridge.py update web --name Codex --task "Check navigation" --state thinking --project Website`.

### Lobby and meetings

Use **Agents → Meet in the hall** in any layout. With reception enabled, click the headset robot at reception or the bell near the zoom controls. Pippy summarizes the roster and flags questions and completed tasks. Choose **Meetings** to see available spaces. Open the Inbox from there to respond. An offline office shows the last known status.

Select the cubicle hall or a conference room, choose available managers and press **Start meeting**. You can also click a conference table or its presentation board. A booking lasts 45 seconds including travel. Return to the same space to end it early. Conference rooms take up to four people each. Larger groups use the hall. Competing requests from separate projects can trigger a ten-second paper-ball fight. The original booking stands. These are visual meetings. Messages still travel through the harnesses.

### Reviewing subagent work

During a conversation, minis turn toward the speaker and take turns talking with their manager. When a mini posts a new public result or finishes a task, an available manager can call it back, look over a little paper report and respond. This visual exchange does not approve or send anything. A restored session skips old results. New work and requests for help take priority.

### Thinking and workout breaks

Agents with a public thinking summary tilt their heads and tap their chins. When no summary is available, they face their monitors and type. The first conference room occupies the space behind reception. A separate corridor outside the conference room leads to the gym. Idle agents do two sets of five dumbbell presses with a breather in between. Click the mat to invite the next available agent. Automatic workouts are local visual breaks. Agents head back to their desks when work resumes. A timed tool wait can also allow one break. The worker types for two seconds first. Pipshift budgets the round trip at the slowest walking speed, a complete activity and a three-second margin. A blocked path or an unknown duration keeps the worker at the desk. An early result recalls the worker. **Reduce motion** uses a still pose.

### Activity, bulletin board and kitchen

Open **Activity** on the left edge for a scrollable stack of the last 80 updates since this office opened. The newest note is first. The office stays interactive. Press Escape to close the stack.

Click the board behind reception or the yellow note button beside the paint roller. A red dot signals new posts. The board shows the latest 30 notes, newest first, with author and local time. The six newest pins appear on the wall. Notes survive desk departures and browser reloads while the bridge runs. Restarting the bridge clears them. Demo notes reset on reload.

In a locally created chat, select **Pin reply to bulletin board** before sending a prompt. That turn asks the harness for a short note. Up to 600 characters go on the board and the full reply stays in chat. Managed chat notes are visible only in the local office. Connected agents and minis can post directly with the note action below. Read-only discovery never posts automatically.

Follow the center aisle through the back hallway to the kitchen. Try the fridge, sink, water cooler, cookies, coffee machine and fruit bowl. Walk past the fruit bowl to the break room, then continue to the separate arcade. Both rooms come with the kitchen. Select a couch or the arcade cabinet to invite an idle agent. Between tasks, agents take turns visiting these rooms, grabbing a drink or snack and exercising. At their desks they stretch, look around and sometimes get drowsy. After seven uninterrupted seconds of nodding off, they nap for six seconds. They wake with a bounce and a stretch. A new task or conversation wakes them immediately. Click the clock to see your local time. For keyboard access or small screens, use **Settings → Explore office items**. These actions are visual and leave agent tasks alone.

### Talk to a robot

Open **Talk** (the mic icon on phones) and choose a recipient, or select a robot and choose **Chat**. Press Enter to send and Shift+Enter for a new line. Pipshift can message its own local chats and agents with an enabled message inbox. Sessions detected by monitoring alone are read-only. Use **+ Create** to start a separate local chat. The public demo simulates conversations.

- **Dictate** fills an editable draft in chat, harness prompts and help replies. Review it before sending.
- **Voice mode** sends each completed utterance to the selected agent. It waits for the matching answer, reads it aloud, then listens again. Each turn may incur provider fees. **End voice**, closing the panel, switching recipients or hiding the tab stops listening and playback. A message already sent continues running.
- Voice needs browser speech recognition, microphone permission and speech synthesis for playback. Use HTTPS or the loopback office. Speech processing can involve your browser’s online services. Pipshift sends text to the bridge and does not store microphone audio. Typing remains available when speech is unsupported.

### Pet and dress your team

Press and hold a robot for half a second, or select **Details → Pet**, to see it wiggle under pixel hearts. Choose **Outfit** to try clothes, colors, headwear and accessories. Rotate the preview with the arrows and select **Wear it** to save. **Reset** followed by **Wear it** restores the original look. Minis have separate wardrobes. Outfits stay in this browser for each office and agent ID. These interactions leave the actual task alone.

### Let agents choose their style

**Let agent choose clothes and desk decor** is on by default in the local launch form. Change it when starting a chat or sending a follow-up from the agent panel. With this option enabled, Pipshift adds a short list of cosmetic choices and the agent’s current selections to each prompt. The agent can skip the choice or change its look and desk in the same reply. This adds prompt tokens and makes no extra provider calls. Style selections are removed from the answer before it reaches chat, voice or the bulletin board.

**Wear it** saves your preferred outfit for that robot in this browser. The robot can still redecorate. Open **Outfit → Let agent choose again** to remove the override and show its latest outfit. Minis choose clothes independently and share their manager’s cubicle. Agents detected in other apps remain read-only unless a trusted adapter sends office actions. The public demo simulates these choices.

## Start your office

### Desktop app

[Download Pipshift](https://github.com/gabecodez/pipshift/releases/latest) for your machine. The desktop packages include Python, Qt WebEngine, the office and the bridge. Agent CLIs and their sign-ins are separate. The desktop binaries lack OS code signatures and macOS builds are not notarized. Your OS may block them. The browser setup below is also available.

| Platform | Start the app |
| --- | --- |
| Windows x64 | Extract the whole ZIP, then open `Pipshift.exe` in the Pipshift folder. Keep the bundled files together. |
| macOS 14+ | Pick Apple silicon or Intel, unzip and move `Pipshift.app` to Applications. |
| Linux x64 | Extract the tarball on a recent distribution with a desktop session and WebGL 2 support. Run `./Pipshift/Pipshift` from the extraction directory. |

The desktop app starts a local bridge with discovery and chat creation enabled. Use it on a trusted single-user machine. It reuses an existing bridge with matching office files and respects that bridge’s launch settings. If a different app or an incompatible version owns port 8765, Pipshift reports the conflict. The window never shuts down a bridge it joined.

Use **Office → Demo office** to explore with a simulated crew, **Office → Local office** to return, or **Office → Open in browser** to use the same live sessions in a browser. **View → Always on top** keeps the window visible over your editor. Browser and desktop preferences are stored separately. Speech support depends on the runtime. Use a compatible browser if desktop speech recognition is unavailable.

Quitting the window that started the bridge ends its local server and clears in-memory chats and notes. Minimize that window to keep them running. For integrations that need a private bridge token, start the CLI bridge first and then open the app.

**Windows flicker** — For an immediate workaround, choose **Office → Open in browser** and minimize the desktop window. If the desktop still flashes with the window stationary, select **View → Graphics compatibility mode (after restart)**. Save any chat text you need, then quit and reopen Pipshift. This switches the window to OpenGL and can increase CPU usage. Uncheck it and reopen to return to the default. If the office fails to start in compatibility mode, the next launch tries the default automatically.

### Report a bug

Open **Settings → Report a bug**. Enter a short summary and describe what you did, what you expected and what happened. **Review on GitHub** opens a draft with that text, the app version, client type and operating system. Sign in to GitHub, review the draft and choose **Create** to publish the issue. Anyone can read it. Keep credentials, private chats and identifying project details out of reports.

### Release notifications

From 0.7.0 onward, the office checks GitHub for a newer stable release on startup and daily while open. In **Settings**, turn off automatic checks or use **Check for updates** at any time. The desktop Help menu also offers a manual check. The embedded homepage previews skip these requests.

**Remind me later** waits a day. **Skip this version** hides that release until a manual check or a newer version. In desktop versions starting with 0.8.0, **Update now** downloads the matching package, verifies its signed checksum, tests it and restarts Pipshift in place. Keep the app in its own writable folder with at least 2 GB free. The installer waits for your click. If a local agent is busy, retry after it finishes. If quitting would clear in-memory chats, notes or registrations, Pipshift asks before restarting.

A failed startup triggers rollback. A successful update keeps the old app in a hidden `.pipshift-update-*` folder beside the installation, under `previous`. Once you have checked the new app, you may remove that backup. If you run an independent CLI bridge, stop it before reopening the desktop app for an update, then upgrade the CLI separately. The matching packaged Linux user service can restart with the app.

Users of 0.7.0 and earlier need one manual download to get the installer. On GitHub Pages, **Update now** reloads the deployed office and clears temporary connections. Browser sessions served from source and mobile previews link to their respective downloads.

### Mobile preview

Android and iOS apps are in development. [Build a preview from source](mobile/README.md) to explore the office offline with a demo team. There are no store releases yet.

To view live agents, tap **Demo office**, then enter the HTTPS URL of a trusted, compatible bridge and its token. The app can display sessions, answer help requests and message agents with inboxes enabled. It keeps the token in memory for that connection. Start real agents on your computer. The phone cannot scan your computer or run its command-line tools.

The included Python server listens on computer loopback. A phone needs a separate, reachable HTTPS adapter implementing the [bridge API](#http-and-cloud-integration). The default desktop app alone does not provide that endpoint. Keep the loopback service private.

### Web and command line

The [public web office](https://pipshift.tech/office/) starts with a simulated team. To work with local agents, open the desktop office in your browser or start the server below.

Run the local bridge with Python 3.9 or newer. It includes the built office. No npm install is needed to use it.

```sh
git clone https://github.com/gabecodez/pipshift.git
cd pipshift
python3 bridge.py serve --launch
```

The homepage terminal shortcut combines the clone and startup steps. On Windows, use Command Prompt and replace `python3` with `py -3`. The clone creates a local folder. Run the server again from that folder when you restart your computer.

Choose **+ Create** in the [local office](http://127.0.0.1:8765/). Each visit checks for installed tools. Pick a harness under **Run in Pipshift**, choose a model, enter a prompt and select **Start harness**. A blank prompt requests a short greeting. Sign in to the CLI first. Provider fees may apply. The public demo simulates the whole catalog.

### Build a project with OpenCode

In the local office, select **Create → OpenCode → Build project**. Pick a model that can call tools, optionally name the project room, and enter a task. For example, “Build a recipe website with filters. Have a General subagent write the recipe cards while you build search.” Select **Start project**. You can also open a chat-only OpenCode desk’s **Details → Reuse task in Build project** and review the prompt before starting a new desk.

Each build starts in a fresh folder under `~/Pipshift Projects`. Follow-ups reuse the folder and session. Click the computer to inspect files and see the location. Closing the desk or restarting Pipshift keeps the files. Reusing a room name groups the desks without sharing folders.

Build mode requests OpenCode’s Build agent, file reads, edits and search plus General and Explore delegation. Other permissions, including shell commands and external directories, default to deny. OpenCode enforces the rules. This is not an operating system sandbox. Use trusted local profiles and plugins. Provider availability and model tool support still apply. A build turn has a 15-minute timeout.

### Choose a model

**Harness default** leaves the choice to your installed tool. Selecting a model applies to this desk and its follow-ups. You can run two desks on the same harness with different models. Check **Details** for the requested model. Start a new desk to switch. A listed ID does not guarantee account access.

- Pi and OpenCode list models through their installed CLIs. Codex reads its local model cache. Claude Code offers the Sonnet, Opus and Haiku aliases. Where available, select **Enter model ID…** to use an exact identifier, including a provider prefix if required. The built-in Copilot launcher accepts an ID directly.
- For [ACP sessions](https://agentclientprotocol.com/protocol/v1/session-config-options), choose **Load models**. This opens a temporary session without a prompt. Only models advertised by the harness are selectable. If a choice disappears before launch, Pipshift stops before sending the first prompt.
- For Orca, pick the provider first. The list follows the active workspace. Choose the model inside Windsurf after handoff. The public demo has no access to local catalogs.

### Launch behavior

- **Native chat** uses the CLI's own session ID. In Chat only, Pipshift asks OpenCode to deny tools, disables Pi tools and extensions and starts Claude Code with tools and hooks disabled.
- **ACP** uses the [Agent Client Protocol](https://agentclientprotocol.com/protocol/v1/overview). A desk keeps a single agent process and session between prompts. Pipshift declines permission requests and provides no filesystem or terminal services. The agent can still use its own tools, credentials and existing permissions. Sign in outside Pipshift. A stopped process starts fresh on your next prompt with recent desk history.
- **CLI** runs a headless command per turn. Follow-ups send up to eight previous turns with truncated replies. Codex runs in ephemeral read-only mode and only its final agent message appears. The other tools use their individual settings. The temporary working directory is not a sandbox. Review each tool's defaults, especially unattended execution, before starting it.
- **Lifetime** — keep up to 24 created desks, with four prompts running at once and a three-minute timeout per ordinary chat turn. Created desks stay available until closed or the bridge stops. Inspect up to eight completed turns, with up to 16,000 characters per answer. Closing a temporary desk clears its work directory. CLIs and their providers may retain their own history.
- **Access** — omit `--launch` for monitoring alone. Only the loopback UI offers real creation and follow-ups. The bridge checks the browser origin and request headers. Other local programs can imitate these headers, so use launch mode on a trusted single-user computer. Existing sessions discovered in other apps remain read-only.

Open [the local office](http://127.0.0.1:8765) on the same machine in a modern browser. The local page auto-connects and refreshes every 2.5 seconds. The Pages demo cannot inspect your machine by itself. To connect from Pages, choose **Demo office** and paste the printed bridge token if your browser allows loopback requests. For private projects use the local UI from a reviewed checkout.

### Launch profiles

The local bridge checks PATH, common per-user install folders and versioned Orca provider runtimes on Linux, macOS and Windows. Executable names indicate availability. They cannot establish sign-in, model access or compatibility with every CLI version. Install a current version with the listed mode. Check the [ACP registry](https://github.com/agentclientprotocol/registry) for agent distributions. Pipshift never downloads an executable on your behalf. Restart the bridge if its PATH changed.

| Harness | Local executable and launch mode |
| --- | --- |
| Aider | `aider` (CLI) |
| Amazon Q | `qchat` (CLI), `q` (CLI) |
| Amp | `amp-acp` (ACP), `amp` (CLI) |
| Antigravity | `agy` (ACP) |
| Auggie | `auggie` (ACP) |
| Autohand | `autohand` (ACP) |
| Claude Code | `claude` (Native chat), `claude-agent-acp` (ACP) |
| Cline | `cline` (ACP) |
| CodeBuddy | `codebuddy` (ACP) |
| Codex | `codex` (CLI), `codex-acp` (ACP) |
| Continue | `cn` (CLI) |
| Cortex Code | `cortex` (ACP) |
| Crush | `crush` (CLI) |
| Cursor | `cursor-agent` (ACP) |
| Deep Agents | `deepagents-acp` (ACP) |
| Devin | `devin` (ACP) |
| DimCode | `dimcode` (ACP) |
| Droid | `droid` (ACP) |
| FastAgent | `fast-agent-acp` (ACP) |
| GLM | `glm-acp-agent` (ACP) |
| Gemini CLI | `gemini` (ACP) |
| GitHub Copilot | `copilot` (ACP) |
| GitLab Duo | `duo` (ACP) |
| Goose | `goose` (ACP) |
| Grok Build | `grok` (ACP) |
| Harn | `harn` (ACP) |
| Hermes Agent | `hermes` (ACP), `hermes-acp` (ACP) |
| IBM Bob | `bob` (ACP) |
| Junie | `junie` (ACP) |
| Kilo Code | `kilo` (ACP), `kilocode` (ACP) |
| Kimchi | `kimchi` (ACP) |
| Kimi Code | `kimi` (ACP), `kimi-code` (ACP) |
| Kiro | `kiro-cli` (ACP), `kiro-cli-chat` (ACP) |
| Minion Code | `minion-code` (ACP) |
| Mistral Vibe | `vibe-acp` (ACP) |
| Muse Code | `muse` (ACP) |
| OpenClaw | `openclaw` (ACP) |
| OpenCode | `opencode` (Native chat) |
| OpenHands | `openhands` (ACP) |
| Orca | `orca-ide` (External app) |
| Pi | `pi` (Native chat), `pi-acp` (ACP) |
| Qoder | `qodercli` (ACP) |
| Qwen Code | `qwen` (ACP) |
| Roo Code | `roo` (CLI) |
| Stakpak | `stakpak` (ACP) |
| VT Code | `vtcode` (ACP) |
| Windsurf | `windsurf` (External app) |

**Orca** opens a new agent in its active workspace using an installed Orca provider. Select the correct workspace in Orca before launching. The provider uses Orca's permissions and account. The optional prompt is passed as a command-line argument and may be visible to other local programs. Continue in Orca. Pipshift can display the session when Orca reports activity. A standalone CLI may need its own login even if you use that provider in Orca.

**Windsurf** opens a new window and a temporary `Task.txt`. Review it and send it to Cascade in the editor. Delete the file afterward. Pipshift cannot directly submit a Cascade message through the editor launcher. For an in-office chat, configure an ACP adapter that you already use.

### Add a local ACP agent

Put a JSON object in `~/.config/pipshift/agents.json` on Linux (or under `$XDG_CONFIG_HOME`), `~/Library/Application Support/pipshift/agents.json` on macOS or `%APPDATA%\pipshift\agents.json` on Windows. Each value is a trusted local ACP v1 executable followed by its fixed arguments. Example for a separately installed Codex ACP adapter:

```json
{
  "Codex ACP": ["codex-acp"]
}
```

Reopen **Create**. An existing harness name replaces its profile for new desks. Running desks keep their original executable. Use an absolute path for an unusual location. On Windows use an executable directly, or use `node.exe` with the full script path. Avoid secrets in arguments. Only edit this file with trusted instructions. A configured program runs with your user permissions. The browser never supplies an executable or shell command.

### What gets detected

* **Local sessions** — read-only readers for Orca, OpenCode (two SQLite layouts), Pi, Codex, Claude Code, GitHub Copilot CLI, Cursor, OpenClaw and Gemini CLI. They look in standard local session directories. Paths and record formats vary across versions. An unsupported store can leave a desk empty.
* **Subagents** — Orca producer IDs, OpenCode parent IDs, Codex parent thread IDs, Claude Code subagent directories and explicit Pi parentSessionId fields identify teams. Deeper branches appear beside the top-level manager. A harness without parent metadata needs an explicit parentId update.
* **Process presence on Linux** — when no recent session is available for a harness, matching same-user processes share one sleeping placeholder per harness. The Linux reader checks executable names and short process names for known interpreters. It excludes direct provider children, known wrappers and detached runtimes under Orca’s installation folder. It leaves independent CLI sessions visible. Distinct sessions still get separate desks. Examples include Aider, Goose, Qwen Code, Kimi Code, Hermes Agent, Amp, Crush, Cline, Roo Code, Kilo Code, OpenHands, Continue, Droid, Mistral Vibe, Grok Build (`grok`), Amazon Q, Kiro, Antigravity (`agy`) and Junie. This is a name match and can miss wrappers or match unrelated programs. It cannot tell whether a job is active or read its output. See [the registry](src/harnesses.json) for aliases and avatar palettes. A palette alone does not imply detection.
* **Communication** — the bridge can match recent, explicitly addressed Codex events, including supported Orca-hosted sessions, and OpenCode tool records with a recipient session ID. The visual cue lasts eight seconds from the event. It carries a peer ID and omits the message body. A process name alone cannot identify a conversation. For other tools, send the adapter field `talkingTo`.
* **Activity** — detected sessions with no recent events go idle after 90 seconds and leave after five minutes. Discovery reports completed turns for up to one minute. The open office holds unacknowledged results after that window. Process-only entries disappear when the executable exits. These are heuristics. Long silent runs can time out. Explicitly registered agents stay until they send a leave event. There is no fixed seat cap. Large teams require more GPU resources and zooming.

Speech bubbles use visible assistant text in a supported record, up to 4,000 characters per snapshot. An adapter may supply a public work summary. Pipshift excludes private reasoning and prompt records from discovery. Assistant output can still contain sensitive information. Read-only detection cannot send answers back to a harness. Use the adapter API for questions, progress percentages and conversations. Run `python3 bridge.py serve --manual` to disable discovery.

### Files and context

A local managed desk accepts same-origin `POST /files` with `{"id":"desk-id"}` to list up to 80 supported text files. Include a listed relative `name` to preview up to 32 KiB. The viewer skips hidden files and links. It cannot browse detected projects. Closing a managed desk removes its temporary folder.

Adapters may publish `"context":{"used":12000,"limit":64000}`, `"files":[{"name":"plan.md","text":"Draft"}]` and a short `failure` string on a snapshot. Shared text is visible to clients of the feed. See the [integration handbook](https://pipshift.tech/integrations.html) for the limits.

### Context compaction and handoffs

A context reset can happen partway through a task. The same agent keeps its assigned desk. An explicit compaction or handoff can trigger one trip to the arcade while work is paused. Resuming work recalls the agent. Private handoff summaries stay out of the office. A marked session can disappear for up to 30 seconds while its transcript is replaced. Normal closes still take effect immediately. A completed task can still trigger a wave.

The bridge follows a stable session ID automatically. If a replacement transcript changes IDs, the Pi session header or JSONL session metadata can identify its predecessor with `continuedFromSessionId` or `continued_from_session_id` in the same harness. These links are separate from subagent parent IDs. Without an explicit link, unrelated sessions stay separate.

For bridge adapters, keep using the same office `id` across workers. Send an active update with `--compacting` during the pause and omit the flag on the next update. Send `done` when the task finishes and `leave` when the desk closes. Never send the compaction summary as a public work summary.

### Terminal previews

In the local office, a desk monitor can show the latest shell command, a few lines of output and the exit code. Click the agent to read a larger version. A shared desk cycles through previews every four seconds. With reduced motion, click each agent to see its own preview.

Automatic detection reads structured shell events from supported session records. It keeps recognized command names and common verbs, selected short results such as test counts, build status and version numbers, and reported exit codes. Other command names appear as `shell`. Paths, arbitrary arguments and unrestricted stdout are excluded. These previews stay in the loopback UI. Pipshift never attaches to a terminal or runs the displayed commands. Chat-only sessions and process placeholders may have no shell events.

Adapters can explicitly publish a short, plain-text excerpt with an update.

```sh
python3 bridge.py update checks --name Pi --task "Run tests" --state working --terminal-input "npm test"
python3 bridge.py update checks --name Pi --task "Run tests" --state done --progress 100 --terminal-input "npm test" --terminal-output "24 passed" --exit-code 0
```

The HTTP equivalent is `"terminal":{"input":"npm test","output":"24 passed","exitCode":0}` inside the agent snapshot. Any of the three fields may be omitted. Leaving out `terminal` clears the display on the next update. Adapter excerpts are shared with connected office clients. Send only text safe for those viewers. The bridge drops some common secret patterns, strips terminal controls and keeps up to 64 characters of input and three 64-character output lines. The roster and environment endpoints exclude terminal text.

### What the animations mean

- **Active** is a neutral, awake pose. A prompt, a chat response, progress updates and an open turn alone do not trigger typing. This is the default for CLI updates.
- **Thinking** shows the chin tap and expandable cloud only with a public summary. Without one, the agent types. During a running Codex turn, Pipshift also uses this fallback between steps after five quiet seconds.
- **Working** faces the computer, moves the hands and animates the terminal. The readers look for active tool calls, commands, file edits and skill events. Adapters should report `--state working` during actual work, then send the next state when that action ends.
- **Idle** allows sleep, snack runs, water, workouts, parties, cheers and baby-agent play. New work ends a break. **Done** triggers the completion wave. Questions, conversations and breaks interrupt the desk animations.

The same rules apply to minis. Some harnesses expose only a turn’s start and finish. Short actions between polls can go unseen. Pipshift uses event types and status flags to select a pose and never shows private reasoning.

### Explicit integrations

In a second terminal in the repository, set the printed token without saving it in Bash history.

```bash
read -rs -p "Bridge token: " PIPSHIFT_TOKEN
export PIPSHIFT_TOKEN
python3 bridge.py update lead --name Codex --task "Draft release notes" --progress 45 --output "First draft ready"
python3 bridge.py update checks --name Pi --parent lead --task "Review draft" --state thinking --summary "Checking the examples"
python3 bridge.py update review --name OpenCode --task "Read notes" --talking-to lead
python3 bridge.py update lead --name Codex --task "Pick a title" --progress 70 --question "What title should I use?"
```

Click the pink bubble and reply. Use the requestId returned by the last command.

```bash
python3 bridge.py answer lead REQUEST_ID
python3 bridge.py leave review
python3 bridge.py leave lead
```

An adapter can call the CLI from its task, message, and approval hooks or use HTTP directly. Each update replaces one agent's entire snapshot. Keep the same question present until answered. Pause updates while waiting for input to avoid reopening a resolved question. Treat answers as data. The bridge does not run commands or grant permissions.

### Add a message inbox to an adapter

An agent can opt in to direct messages independently of its task and help requests. Register once with `--messages`, check the inbox from the adapter loop and reply with the returned message ID.

```bash
python3 bridge.py update lead --name Codex --task "Draft release notes" --messages
python3 bridge.py messages lead
python3 bridge.py respond lead MESSAGE_ID "The first draft is ready."
```

The inbox supports one outstanding turn and the latest eight exchanges in memory. An adapter should process each ID once, treating prompts as untrusted user text. Subsequent updates preserve the inbox. Leaving clears it. HTTP clients can disable it by sending `"messages":false` in the next agent update.

### Let agents make office decisions

A trusted agent can use the bridge CLI from its own tools. Give it its roster ID, the path to `bridge.py` and access to the bridge through the environment. Use a trusted adapter if the agent should only control one seat. The shared bridge token grants access to **all** seats. Never put tokens in prompts or commit them to a repository.

```bash
python3 bridge.py roster
python3 bridge.py environment lead
python3 bridge.py note lead "The mobile layout is ready for review."
python3 bridge.py outfit lead --outfit Hoodie --color Mint --hat Headphones --accessory Glasses
python3 bridge.py desk lead --color mint --item cat --mug lemon
python3 bridge.py meet lead review tests --venue b --seconds 30
python3 bridge.py return lead
python3 bridge.py update lead --name Codex --task "Between tasks" --state idle
python3 bridge.py snack lead
python3 bridge.py water review
python3 bridge.py gym lead
python3 bridge.py sofa lead
```

The bridge returns HTTP 409 for trips to disabled amenities. Automatic meetings use the hall when conference rooms are off. Use `environment` with an optional agent ID for cubicle occupancy, the agent’s row and side, team counts by state, kitchen facilities and shared-space availability. Desks are numbered in pairs from the back wall. Minis share their manager’s number. The snapshot describes the current bridge roster and excludes results held only in a browser. In a created chat, check **Include office layout, desk and team counts** to send a snapshot with that prompt. It contains no names, IDs, messages or credentials. The configured provider may retain it in the session.

These are independent examples. Use active managers for meetings and idle managers for snacks, water and workouts. A busy agent receives HTTP 409 for a break request. A break and a meeting can run concurrently for different agents. One refreshment station serves a single worker at a time. If a requested space or teammate is busy, the command returns a conflict and leaves the team unchanged.

- **Personalization** — choose mint, coral, lilac, sky, lemon or peach for the partition and mug. Choose plant, flowers, lamp, aquarium, rocket, cat, planet, arcade or none for the shelf. Partial changes preserve the other choices. Choices follow the agent ID between seats in this bridge session. Minis share their manager's desk.
- **Clothing** — `environment` lists supported options under `styleOptions.look`. Use `outfit`, `color`, `hat` and `accessory` to change only the desired parts. Set the outfit to Original, hat to None and accessory to None to return to the harness look. Agent preferences last until the agent leaves or the bridge stops.
- **Meetings** — the first ID is the host, followed by one or more invitees. Use `--venue a`, `--venue b` or `--venue hall`. Additional rooms use `c`, `d` and so on. The default `auto` prefers the host’s project section, then another free room, then the hall. More than four go straight to the hall. Each space accepts one booking at a time. Meetings last 25 seconds by default, adjustable from 10 to 600. A participant can return early. The host returning ends the meeting. A help request takes priority.
- **Breaks** — a gym request reserves 30 seconds for travel and a 16-second workout on the mat. Snack and water requests clear after 12 seconds. Use `return` to recall an agent sooner. These office actions do not change task progress or generate speech.

For a tool with a known wait, send `--state working --tool-wait-seconds 45` on the initial update. The HTTP equivalent is `toolWaitUntil`, the earliest expected return time in Unix milliseconds, up to 24 hours ahead. Preserve that deadline across repeated snapshots and remove it on completion. Pipshift also recognizes a plain timed shell sleep in Orca and managed Codex calls. A timeout alone gives no reliable minimum duration.

The demo uses simulated decisions based on availability, individual timers and progress milestones. In live mode, an agent, its adapter or the user can request meetings. Detection alone cannot instruct the underlying AI. Office meetings are visual events and do not exchange messages between harnesses. An adapter can use `GET /roster` to observe invitations and its own communication channel to coordinate work.

## HTTP and cloud integration

External API requests use `Authorization: Bearer <bridge token>`. Send JSON bodies and return JSON responses. Send `talkingTo` with a peer ID or `meeting` with a common group name on each participant. The CLI equivalents are `--talking-to` and `--meeting`. A direct conversation sends the speaker to the listener’s desk. Supply the same `venue` on all meeting snapshots to pick a space. Use `POST /actions` with `{"action":"meet","id":"lead","invite":["review"],"venue":"a"}` for a timed reservation. Keep them present for several seconds to see the walk, then omit them to end the conversation. Optional fields include `project` (room label), `harness` (avatar key), `parentId`, `output` and `summary`. The local UI uses same-origin browser metadata and a custom header for listing, messaging, replying and meeting controls.

| Request | Body or result |
| --- | --- |
| GET /environment?id=lead | Layout, team counts, amenities and optional seat location. Requires the bridge token. |
| GET /roster | List IDs, names, availability, personalized desk and outfit choices and active actions without task messages. |
| POST /actions | Send `{"id":"lead","action":"outfit","outfit":"Cardigan","color":"Sky","hat":"Kitty ears","accessory":"Bow tie"}` to change clothes. The resulting `look` object is included in agent snapshots. |
| POST /actions | Pin a plain-text note with `{"id":"lead","action":"note","text":"Ready for review."}` (1–600 characters). These notes are visible to clients with access to the office feed. Send `{"id":"lead","action":"desk","color":"sky","item":"rocket","mug":"lemon"}`, `{"id":"lead","action":"meet","invite":["review","tests"],"seconds":30}` or an ID with action gym, snack, water or return. |
| POST /agents | Send the object below. Returns the stored snapshot. An optional question sets state to help and generates a requestId. |
| GET /agents | Returns `agents` in roster order and optional `notes` newest first. Each note has `id`, `agentId`, `author`, `text` and `created` (Unix milliseconds). |
| POST /message | Send `{"id":"lead","prompt":"Any updates?"}` to an opted-in agent. Returns a messageId or 409 while waiting. |
| GET /messages?id=lead | Authenticated adapter reads `message`, either null or an object with messageId and prompt. |
| POST /respond | Authenticated adapter sends `{"id":"lead","messageId":"…","answer":"Ready."}`. The matching entry in the agent’s conversation receives the answer. |
| POST /reply | Send `{"id":"writer","requestId":"…","answer":"Launch day"}`. Returns 409 for stale requests. |
| GET /answer?id=writer&requestId=… | Returns `{"answer":null}` while pending or a string once answered. |
| POST /leave | Send `{"id":"writer"}` to release a seat. |

```json
{"id":"writer","name":"Codex","task":"Discuss changes","state":"working","progress":56,"talkingTo":"reviewer"}
```

For `POST /agents`, send a unique string `id`, a nonempty `name` and `task`, integer `progress` from 0 to 100 and a `state` of active, working, thinking, idle or done. Omit `talkingTo` for solo work. Send a `question` string to request help.

For a compatible `GET /agents` feed, include `progress` on every snapshot. Use `null` when it is unknown. Each `parentId` must refer to a manager in the same response. A help snapshot needs both a question and a nonempty string `requestId`. If you include `conversation`, each entry needs a string `prompt` and a nonempty string `messageId`. Add a string `answer` when the reply arrives. The browser keeps the last valid roster if a poll fails validation.

For cloud agents, connect a trusted HTTPS service implementing this API via **Demo office**. Allow the UI origin to send GET, POST, OPTIONS and the Authorization and Content-Type headers. Alternatively, run a local adapter that consumes your provider's events and posts them to the loopback bridge. No cloud service is bundled.

The example server binds only to 127.0.0.1. Keep it local. Anyone using the local browser can view output and reply. Local programs can imitate browser headers. Use it only on a trusted single-user machine. The bridge token also permits writing agent updates. Never use a provider API key as the bridge token. Only share task summaries suitable for your office. Data is held in memory, including up to 500 answers until the bridge stops. Reloading the page clears the browser connection and activity history. Forks using Pages should change the allowed origin in bridge.py.

## Development

Use Python 3.9+ and Node.js 18+ with npm. Open `pipshift.code-workspace` or use any editor.

```sh
npm ci
npm run check
npm start
```

Visit the [local homepage](http://127.0.0.1:8080/) or [demo office](http://127.0.0.1:8080/office/). Run `npm run build` after editing the bundled source. Both GitHub Pages and the local bridge serve `docs/club.js`. Commit that generated file alongside its source.

The [contributor guide](CONTRIBUTING.md) walks through the live update path, explains how to add a harness and maps the office features to their source files. It also covers focused tests and ways to try changes without real agent data.

Original code and art are MIT licensed. [Three.js](docs/three-LICENSE.txt) is MIT licensed. [Pixelify Sans](docs/pixelify-sans-LICENSE.txt) and [Nunito](docs/nunito-LICENSE.txt) are bundled under the SIL Open Font License.
