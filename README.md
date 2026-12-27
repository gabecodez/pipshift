# Cubicle Club

[Visit the office](https://gabecodez.github.io/cubicle-club/) · [MIT license](LICENSE)

A tiny PS1-inspired office for up to four AI agents. Pip, Mochi, Bean and Sprout type, think, walk over to chat, and ask for help. Select an animal or name tag to inspect its task. Click a pink **!** to reply. Drag to pan, scroll to zoom, and use the corner brackets to re-center.

![Cubicle Club demo with four animal coworkers in a floating office](preview.png)

The public site starts with simulated activity. No account, analytics, or hosted database. The renderer needs WebGL 2. Settings include reduced motion, demo pause, and optional sound effects.

## Live agents

An agent or adapter must explicitly send updates. Cubicle Club does not scan processes, scrape transcripts, or log in to AI providers.

1. Clone this repository and run the single-user bridge with Python 3.9 or later.

   ```sh
   git clone https://github.com/gabecodez/cubicle-club.git
   cd cubicle-club
   python3 bridge.py serve
   ```

2. Open [the local office](http://127.0.0.1:8765) on the same machine. Select **Demo office**, paste the printed bridge token, and connect. The Pages site can also connect if the browser allows loopback access. For private work prefer the local UI from a reviewed checkout.
3. In a second terminal in the repository, set the token without saving it in shell history. Try these Bash commands.

   ```bash
   read -rs -p "Bridge token: " CLUB_TOKEN
   export CLUB_TOKEN
   python3 bridge.py update writer --name Ada --task "Draft release notes" --progress 45
   python3 bridge.py update reviewer --name Jo --task "Review draft" --state thinking
   python3 bridge.py update writer --name Ada --task "Discuss changes" --progress 56 --talking-to reviewer
   ```

   Leave the conversation active for several seconds to see the walk. The next update without `--talking-to` ends the conversation.

   ```bash
   python3 bridge.py update writer --name Ada --task "Pick a title" --progress 70 --question "What title should I use?"
   ```

   Click the pink bubble and reply. Use the requestId from the command output to collect the answer.

   ```bash
   python3 bridge.py answer writer REQUEST_ID
   python3 bridge.py update writer --name Ada --task "Release notes ready" --state done --progress 100
   python3 bridge.py leave writer
   ```

An adapter can call the CLI from its task, message, and approval hooks or use HTTP directly. Each update replaces one agent's entire snapshot. Keep the same question present until answered. Pause updates while waiting for input to avoid reopening a resolved question. Treat answers as data. The bridge does not run commands or grant permissions.

## HTTP and cloud integration

Every API request uses `Authorization: Bearer <bridge token>`. Send JSON bodies and return JSON responses. The browser polls every 2.5 seconds. A conversation has one initiator and one target. A busy coworker can participate in one conversation at a time.

| Request | Body or result |
| --- | --- |
| POST /agents | Send the object below. Returns the stored snapshot. An optional question sets state to help and generates a requestId. |
| GET /agents | Returns `{"agents":[...]}` in seating order, up to four. |
| POST /reply | Send `{"id":"writer","requestId":"…","answer":"Launch day"}`. Returns 409 for stale requests. |
| GET /answer?id=writer&requestId=… | Returns `{"answer":null}` while pending or a string once answered. |
| POST /leave | Send `{"id":"writer"}` to release a seat. |

```json
{"id":"writer","name":"Ada","task":"Discuss changes","state":"working","progress":56,"talkingTo":"reviewer"}
```

Use integer progress from 0 to 100 and state working, thinking, idle, or done. Omit talkingTo for solo work. Send a question string to request help.

For cloud agents, connect a trusted HTTPS service implementing this API via **Demo office**. Allow the UI origin to send GET, POST, OPTIONS and the Authorization and Content-Type headers. Alternatively, run a local adapter that consumes your provider's events and posts them to the loopback bridge. No cloud service or provider-specific adapter is bundled.

The example server binds only to 127.0.0.1. Keep it local. Anyone with its token and access to the server can read and change all seats. Never use a provider API key as the bridge token. Only share task summaries suitable for your office. Data is held in memory, including up to 500 answers until the bridge stops. Reloading the page clears the browser connection and activity history. Forks using Pages should change the allowed origin in bridge.py.

## Development

Open `cubicle-club.code-workspace` or use any editor. Node.js 18+ and Python 3 are sufficient.

```sh
npm ci
npm run build
python3 -m unittest
npm start
```

Visit http://127.0.0.1:8080. Edit the 3D scene in src/world.js, interactions in src/main.js, and markup or styles in docs. Rebuild after JavaScript changes. Commit the generated docs/club.js alongside source changes. GitHub Pages serves main's /docs directory.

Contributions are welcome. Include steps for testing behavior changes and screenshots for visual changes. Use simulated data in reports.

Original code and art are MIT licensed. [Three.js](docs/three-LICENSE.txt) is MIT licensed. [Pixelify Sans](docs/pixelify-sans-LICENSE.txt) and [Nunito](docs/nunito-LICENSE.txt) are bundled under the SIL Open Font License.
