# Contributing to Pipshift

## Run a checkout

Use Python 3.9+ and Node.js 18+ with npm. The browser needs WebGL 2. The Python bridge uses the standard library. You can work on the demo and run the tests without a provider account or a running agent.

```sh
npm ci
npm run check
npm start
```

Open the [homepage](http://127.0.0.1:8080/) or [demo office](http://127.0.0.1:8080/office/). The demo starts with simulated agents. The homepage embeds the same office in preview mode.

| Command | What it does |
| --- | --- |
| `npm run build` | Builds the public docs and bundles the browser entry point into `docs/club.js`. Rebuild after changing imported JavaScript or the harness registry. |
| `npm test` | Runs Python and JavaScript tests. The HTTP tests bind temporary loopback ports. |
| `npm run check` | Runs both suites, then checks that the committed website pages and bundle match a fresh in-memory build. It leaves the working tree alone. |
| `python3 -m unittest test_discovery test_continuity` | Runs just the session reader and handoff tests. |
| `node --test test_navigation.mjs test_meetings.mjs test_roundup.mjs` | Runs the route, meeting and mini roundup tests. |
| `node scripts/crew-smoke.mjs` | Exercises the WebGL office with a synthetic 24-agent roster, direct visits, crowded manager desks, interrupted hatch crossings and reduced motion. Requires Playwright Chromium. |
| `node scripts/resize-smoke.mjs` | Checks Chromium screenshots between WebGL frames during window resizing. On Windows also compare both View menu graphics modes during normal use, resizing and maximization. |

To test the bridge with synthetic data, run `python3 bridge.py serve --manual` and open [the local office](http://127.0.0.1:8765/). This disables discovery and leaves launching off. Use the [adapter examples](README.md#explicit-integrations) in another terminal. Port 8765 must be free. If an installed service already owns that port, the static demo and automated tests can run alongside it.

## Build the desktop app

The web and desktop versions use the same `docs/club.js` bundle. Run `npm run check` first. Use Python 3.12 on the target operating system. From the repository root, activate a virtual environment and run these commands.

```sh
python -m pip install --only-binary=:all: -r desktop/requirements.txt
python desktop_app.py
python scripts/package_desktop.py
```

On Linux, install the Qt runtime libraries listed in [the build workflow](.github/workflows/desktop.yml). [desktop/runtime.py](desktop/runtime.py) owns the loopback server lifecycle and [desktop/window.py](desktop/window.py) implements menus, navigation and permissions. [desktop/Pipshift.spec](desktop/Pipshift.spec) defines the packaged files. Runtime licenses and source links are in [the notices](desktop/NOTICES.md).

The packaging script checks the frozen executable and loopback assets using `--check-package` before archiving the app under `dist/`. Run the executable with `--smoke-test` in a graphical session to verify the WebGL window. A normal launch also needs a manual check of the demo and local menus and closing with an existing bridge.

For a release, dispatch **Desktop packages** in GitHub Actions. Each OS builds its own archive. Select the draft option on main to collect all four packages and SHA-256 checksums for review. Before publishing, confirm the target commit, version and all four asset digests against the draft’s `SHA256SUMS.txt`. On the maintainer machine, sign the reviewed file in a private working directory outside the checkout.

```sh
python scripts/sign_update.py --checksums /path/to/SHA256SUMS.txt
gh release upload vX.Y.Z /path/to/update.json
```

Use the tag matching `package.json`. Confirm the manifest is attached before publishing the draft, then update the download links in `docs/index.html`. The installer requires a signature matching the public key embedded in the existing build. The signing tool uses `~/.config/pipshift-release/ed25519.key`. Back it up securely and keep it out of the checkout, workflow logs and build artifacts. For a new fork, run `python scripts/sign_update.py --generate` once and put the printed public key in `desktop/update.pub`. Change the pinned GitHub project in both release clients for your fork.

The app accepts only a user-initiated, versioned link from its own local page. The native downloader rechecks the stable release and verifies the signature before extraction. `python scripts/check_installer.py` tests the packaged archive with a disposable key. A separate helper waits for shutdown, swaps the app directory and requires a successful window startup. The optional Linux service runs the same binary with `--serve-office` as `pipshift.service` and coordinates shutdown over a private user socket.

## Follow a live update

1. [discovery.py](discovery.py) reads recent local sessions. Each reader yields a timestamp in milliseconds and a snapshot. [communication.py](communication.py) matches explicitly addressed events within a thread family. Keep raw message content out of these cues. `discover()` resolves parent links, flattens nested teams and adds process placeholders for unrepresented harnesses on Linux.
2. [bridge.py](bridge.py) scans outside the lock. Under the lock, [continuity.py](continuity.py) reconciles replacements with previous identities. [runner.py](runner.py) merges locally created chats when appropriate. `seat_local()` merges explicit registrations and preserves manager order. [office.py](office.py) applies clothing, desk preferences and temporary actions.
3. [src/bridge.mjs](src/bridge.mjs) fetches and validates a complete roster. [src/main.js](src/main.js) applies only the latest poll for the current connection. Invalid data leaves the previous office visible. [src/notes.mjs](src/notes.mjs) filters malformed notes independently.
4. [src/lifecycle.mjs](src/lifecycle.mjs) retains unacknowledged results and compares sessions by ID. The UI updates the inbox, activity log and speech labels. [src/world.js](src/world.js) then animates the roster on each frame.

### Identity, state and privacy

- **Session identity** stays with the job. Use `local_id(harness, key)` for detected sessions and parent references. An explicit predecessor means the same job continued. A parent means a separate worker. Only the bridge sees internal fields such as `_compacting` and `_continues`.
- **Seat order** can change while a session is active. The browser puts managers first and groups each mini with its manager by `parentId`. Keep movement, acknowledgments and personal choices keyed by ID. Rendered meshes can be reused for another occupant.
- **Activity** comes from structured events. Use `active` for an open turn, `thinking` for a reported thinking phase and `working` for tool use. Use `done` for a completed task. A repeated snapshot must leave the current celebration and acknowledgment intact.
- **Text** sent to clients must be suitable for those viewers. Keep prompts, reasoning, raw tool output and compaction summaries out of discovered speech. [terminal_preview.py](terminal_preview.py) limits shell excerpts. The bridge restricts automatically detected excerpts and managed conversations to the local UI. See the [HTTP API](README.md#http-and-cloud-integration) for adapter fields.
- **Concurrency** matters for the threaded server. Keep shared mutations and serialization under the bridge lock. Run provider commands outside it. The managed chat worker takes the lock again to store the response.

## Find the right code

| Change | Start here |
| --- | --- |
| Add a harness | [src/harnesses.json](src/harnesses.json) maps names to shell color, glow color, head style and executable aliases. Add a reader in [discovery.py](discovery.py) for session activity. Launch support is a separate integration in [runner.py](runner.py) and the creation form in [src/main.js](src/main.js). |
| Change a robot or outfit | [src/robot.mjs](src/robot.mjs) constructs the model and reusable wardrobe. [src/outfits.mjs](src/outfits.mjs) resolves saved overrides. Keep the catalogs aligned with [office.py](office.py). |
| Edit furniture or a room | [src/geometry.mjs](src/geometry.mjs) supplies shared materials and mesh helpers. [src/interiors.mjs](src/interiors.mjs) defines room designs. [src/world.js](src/world.js) places desks, kitchen fixtures and click targets. Clone shared materials before recoloring one object. |
| Change movement | [src/navigation.mjs](src/navigation.mjs) assigns bays and reserves paths. [src/meetings.mjs](src/meetings.mjs) groups conversations. [src/chair.mjs](src/chair.mjs) coordinates seat height, feet and swivels. Update the obstacle tests when furniture moves. |
| Animate mini excursions | [src/roundup.mjs](src/roundup.mjs) schedules trips on the manager’s motion actor. [src/play-poses.mjs](src/play-poses.mjs) animates the gestures. Use the traffic controller for both legs of a trip so a returning mini has a clear path. Keep these choices out of bridge snapshots. |
| Animate typing | [src/mini-keys.mjs](src/mini-keys.mjs) manages desk jumps and balance. [src/keyboard.mjs](src/keyboard.mjs) resolves the grip, key travel and hand positions once all typists at a desk have registered for the frame. |
| Change a reaction | [src/activity.mjs](src/activity.mjs) selects the desk pose. [src/sleep.mjs](src/sleep.mjs), [src/bubbles.mjs](src/bubbles.mjs) and [src/monitor.mjs](src/monitor.mjs) handle snores, dialogue and screens. [src/voice.mjs](src/voice.mjs) manages voice turns. |
| Edit the demo or homepage | [src/choices.mjs](src/choices.mjs) drives simulated decisions. [src/showcase.mjs](src/showcase.mjs) scripts the preview. [docs/preview.js](docs/preview.js) controls the homepage embed. Edit HTML and CSS directly in [docs](docs/). |

## Keep public documentation current

When a feature, command, integration or data flow changes, update the relevant README section in the same change. The guide uses the README from **Explore the office** onward. Linux process aliases come from `src/harnesses.json`. The policy sources live in `website/`. Review the privacy policy whenever storage, hosting, discovery or connected services change.

Run `npm run build` to refresh `docs/guide.html`, `docs/privacy.html` and `docs/terms.html`. They share navigation and footer markup with `docs/index.html`. Commit the generated pages alongside their sources. Run `npm run check` to catch stale files and broken site links. The Pages workflow builds fresh copies on each push to main.

## Before opening a pull request

Add a regression test using synthetic data. For a reader, include a partial record or missing field and check what stays private. For animation changes, check the demo with motion enabled and reduced. Try creating a fifth manager to exercise the extra row. Confirm that a meeting ends, workers return to their seats and a completion can be acknowledged once.

Run `npm run build` if needed, then `npm run check`. Commit the generated `docs/club.js` with its source changes. GitHub Pages serves `docs/` from `main`, and the local bridge serves the same bundle. Include test steps and screenshots for visual changes. Use simulated offices in screenshots and omit personal transcripts, provider details and tokens.

## Field guides and brand kit

Edit the chapters of each guide in `website/books/`. Each second-level heading starts a printed page. The same Markdown builds the searchable web pages. Named specimens come from `scripts/library.mjs`. Change color, spacing or type values in `docs/brand/tokens.json`, then rebuild to regenerate the CSS and SVG palette. Keep the original logo in `docs/logo.svg`.

For PDF and ZIP generation use Node 24, Python 3 and Chromium. Run these commands after installing the locked dependencies.

```sh
npx playwright install --only-shell chromium
npm run manuals
npm run check
```

The print script checks the copy against its footer after fonts and images load. If a page overflows, shorten it or split the chapter. Check the cover and contents, test links, then unzip the kit and open `samples.html`. The ZIP manifest lives in `scripts/kit.py`. Commit regenerated editions in `docs/downloads/` with the sources. Pages builds the manuals again on every deployment. Updating a feature still requires a human edit to its chapter.

Keep the seat plans in `projects.py` and `src/navigation.mjs` aligned. Use `python3 -m unittest test_projects` and `node --test test_navigation.mjs` for mixed project rosters and crowded manager desks.

Run `node scripts/office-smoke.mjs` after building to test the secretary, bookings and version notices with a synthetic roster and mocked GitHub releases. Keep room geometry in `src/annex.mjs`, routes in `src/navigation.mjs`, controls in `src/reception.mjs` and reservations in `office.py`. Test changes to `src/updates.mjs` with `node --test test_updates.mjs`.

Run `node scripts/first-run.mjs` after building to exercise onboarding, the agent inspector and local-only terminal routing. It uses Playwright with mocked desks and never launches a real terminal.

### Launch integrations

Keep the avatar and process aliases in `src/harnesses.json` aligned with the trusted profiles in `launchers.py` and the README launch table. Use `acp_client.py` for ACP v1, `runner.py` for managed CLI conversations and `app_launch.py` for external handoffs. Avoid passing untrusted text to a shell. Include synthetic protocol tests and exercise the Create picker with `node scripts/first-run.mjs`. Never use personal sessions as test fixtures.
