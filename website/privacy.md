Pipshift runs in a browser, on a desktop or through a bridge you choose. The public demo starts with a fictional team. You can explore it without connecting any accounts.

## Visiting the site

[GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages) hosts this website and logs visitor IP addresses for security. The GitHub button requests the repository's star count from GitHub's API. That request sends no agent data or sign-in cookies. See the [GitHub privacy statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement).

The homepage checks platform and processor information in your browser to suggest a download. Pipshift uses this information locally. The site includes no advertising or third-party analytics scripts.

## Release checks

By default, the office requests the latest public release from GitHub at startup and daily. GitHub receives the usual network information, including your IP address. The check sends no bridge credentials, cookies, prompts or agent data. Embedded previews skip checks. Turn automatic checks off in **Settings**. You can still check manually. On desktop, choosing **Update now** requests release metadata, a signed manifest and the archive for your OS and processor from GitHub and its download servers. The download identifies the selected platform. Pipshift verifies the archive locally and keeps a backup of the old app beside the installation. Closing an office for an update clears its in-memory state.

## Bug reports

**Settings → Report a bug** keeps your draft in the open panel until you choose **Review on GitHub**. That opens GitHub with the text you typed, Pipshift version, client type and operating system in the URL, which may remain in browser history. Pipshift attaches no logs, files or chats. GitHub publishes the issue under your account when you choose **Create**. Leave private information out of the draft.

## Connecting an office

The local bridge saves four office upgrade switches in its configuration folder under `pipshift/office.json`. The demo saves its own switches in your browser. An Orca journal can identify hosted Codex and OpenCode sessions. To match agents communicating, the bridge can read recent events from corresponding local Codex session files under Orca’s account folders. It matches thread IDs and task paths locally. The conversation cue shares the peer’s office ID with connected clients and excludes the message body.

The local office groups agents using working directories, Git worktree roots and workspace identifiers when available. It uses folder names and opaque identifiers in the local roster. The grouping feature keeps full paths off the roster. Project labels supplied by an adapter can be visible to connected clients.

The local bridge can read supported session records and, on Linux, check running processes for agents. An office can show names, status, tasks, visible assistant text and selected command previews. These can contain sensitive project details. Use a trusted computer. To turn off automatic discovery, start the bridge with `python3 bridge.py serve --manual`.

Connecting a browser or mobile app to a bridge gives that client access to office data. A remote adapter receives your connection token and any messages and answers you send through it. Only connect to services you trust. Keep your token private. For sensitive work use the local office from a checkout you have reviewed.

## Chats and voice

Creating a live chat or sending a message can pass text to your configured agent, its provider or your adapter. They may keep their own logs and history. Check their policies before sharing sensitive information.

Headless CLI follow-ups can include recent conversation history. Agents can use their own tools and permissions. The Orca launch option passes your prompt as a process argument. Other local programs may see it. Windsurf opens your prompt in a temporary file. Delete that file when you finish.

Dictation and voice mode require microphone access. [Some browsers send audio to an online recognition service](https://developer.mozilla.org/en-US/docs/Web/API/SpeechRecognition). Pipshift does not record audio files. Dictation puts text in a draft. Voice mode sends completed utterances automatically and may read responses aloud. Use **End voice** to stop or revoke microphone permission in your browser or device settings.

The Files view can show plain text shared by an adapter. For a locally created desk the local office can list and preview text files in its working folder. OpenCode Build agents and their helpers can read and edit files in a new folder under `~/Pipshift Projects`. These files may be sent to configured providers. The folder remains after a desk closes. Delete it manually when no longer needed. Detected project directories stay outside that viewer. The + File control copies the text of a file you choose into your message draft. Review it before sending. The draft stays in this tab until sent, cleared, the agent leaves or the office is reset. Local session records can supply numeric context usage to the office.

The agent console keeps its command list in the open panel. The `ask` command sends a chat message. On a locally created desk, **Open system terminal** launches a separate terminal with your normal user permissions. That shell can keep its own history.

## Storage and removal

Update preferences, reminders, skipped versions, setup completion, app sound settings, room and outfit preferences use local storage, including identifiers for customized agents. Clear the site's data or the app's local data to remove saved preferences. Reloading the web office clears its temporary connection and activity history.

The bundled bridge holds office updates, answers, chat state and bulletin notes in memory. Stop the bridge to clear that state. This leaves the original session files and any history stored by your tools or providers intact. A third-party bridge can have different retention rules.

## Questions

Use the [maintainer's contact links](https://gabecodez.dev/) for privacy questions. Keep tokens, private transcripts and identifying details out of public GitHub issues.
