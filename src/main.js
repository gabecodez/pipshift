import { cameraControls, wrap } from "./camera.mjs";
import { attachText, healthView, workView } from "./inspection.mjs";
import { amenities, savedUpgrades, saveUpgrades } from "./upgrades.mjs";
import "./cursor.mjs";
import { effect, soundOn, audioEnabled, stopLoops } from "./sounds.mjs";
import { markPicker, harnessIcon } from "./harness-icons.mjs";
import { layout } from "./navigation.mjs";
import { projectDirectory, projectPicker } from "./directory.mjs";
import { version } from "../package.json";
import { installUpdates } from "./updates.mjs";
import { reportBug } from "./bug-report.mjs";
import { reception, expireBookings, briefing } from "./reception.mjs";
import { agentGallery } from "./agent-gallery.mjs";
import { harnessPicker, launchNote, displayName } from "./create.mjs";
import { firstVisit, finishSetup, startGuide } from "./onboarding.mjs";
import { agentConsole } from "./console.mjs";
import { monitorText } from "./monitor.mjs";
import { inProgress, noticeTools } from "./activity.mjs";
import {
  setOffice,
  look,
  wear,
  followsAgent,
  options,
  outfit,
  fabrics,
} from "./outfits.mjs";
import { api, bridgeURL, babyName } from "./bridge.mjs";
import { demoNote } from "./notes.mjs";
import { designs, saveDesign } from "./interiors.mjs";
import {
  draw,
  hit,
  reset,
  resize,
  orbit,
  turnCamera,
  cinematic,
  callForHelp,
  whistle,
  focusProject,
  focusAgent,
  queueFace,
  openOffice,
  breakVisitor,
  address,
  leave,
  enter,
  preview,
  featuredDesk,
  showPins,
  playItem,
  officeItems,
  upgrades,
  setUpgrades,
  pat,
  tryOn,
  drawPortrait,
  drawGuide,
  changeDesign,
  currentDesign,
} from "./world";
import { Voice } from "./voice.mjs";
import { demoMind, demoStyle, styleFor } from "./choices.mjs";
import { updateMessage } from "./bubbles.mjs";
import { completions, rosterChanges } from "./lifecycle.mjs";
import { previewLooks, showcase, deskShowcase } from "./showcase.mjs";

const $ = (s) => document.querySelector(s),
  canvas = $("#world"),
  modal = $("dialog"),
  section = $("section");
const icons = {
  whistle: "M2 11h3V9h7V7h3v2h2V7h5v5h-5l-2 2v3h-2v2H5v-2H3v-3H2z M7 13h3v3H7z M9 6L7 3m6 2V1m4 4 2-3",
  reception: "M3 17v-2a9 9 0 0 1 18 0v2z M2 20h20M12 6V3M9 3h6",
  talk: "M9 3H15V14H9ZM5 10V15H7V17H17V15H19V10M12 17V21M8 21H16",
  agents: "M3 7h3V4h3v3h5V4h3v3h3v12H3z M7 12v2m8-2v2m-5 2h2",
  inbox: "M2 5h19v14H2z M2 6l9.5 7L21 6",
  activity: "M3 3h17v18H3z M7 8h9m-9 4h9m-9 4h5",
  settings:
    "M10 2h4v3l2 1 3-1 2 4-2 2v2l2 2-2 4-3-1-2 1v3h-4v-3l-2-1-3 1-2-4 2-2v-2L3 9l2-4 3 1 2-1z M9 10h6v5H9z",
  sound: "M3 9h4l5-5v16l-5-5H3z M16 10l5 5m0-5-5 5",
  on: "M3 9h4l5-5v16l-5-5H3z M16 9q3 3 0 6m3-9q6 6 0 12",
  board: "M3 5H21V21H3ZM10 2H14V8H10ZM7 12H17M7 16H14",
  design: "M3 3H17V10H3ZM17 6H21V13H12V16M10 16H14V22H10Z",
  studio: "M2 10H5V7H8V4H16V7H19V10H22V12H20V21H4V12H2ZM10 21V14H14V21",
  tea: "M4 9H18V16H16V19H6V16H4ZM18 10H22V15H18M2 21H20M8 6V2M13 6V2",
  arcade: "M3 5H21V14H19V17H15V20H9V17H5V14H3ZM8 9V13M16 9V13M6 11H10",
  seaside:
    "M2 16H22V18H19V21H5V18H2ZM12 2V13H4V11H6V8H8V5H10V2ZM16 7V13H21V11H19V9H17",
  turnLeft: "M3 12l8-8v5h10v6H11v5z",
  turnRight: "M21 12l-8-8v5H3v6h10v5z",
  cinema: "M2 6h13v12H2z M15 10l7-4v12l-7-4z",
  stop: "M5 5h14v14H5z",
  fit: "M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6",
};
function icon(id) {
  return (
    '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="' +
    icons[id] +
    '" fill="' +
    ({
      reception: "#ffbf58",
      whistle: "#ff8491",
      board: "#ffdd76",
      design: "#ff9cae",
      studio: "#ffac8b",
      tea: "#9ade9b",
      arcade: "#d09aff",
      seaside: "#76d7ff",
      agents: "#9ce0cc",
      inbox: "#ff9cae",
      activity: "#c4affb",
      cinema: "#9be6d2",
      stop: "#ff938c",
      turnLeft: "#c4affb",
      turnRight: "#c4affb",
    }[id] || "none") +
    '" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round"/></svg>'
  );
}
for (const id of Object.keys(icons))
  if ($("#" + id)) $("#" + id).insertAdjacentHTML("afterbegin", icon(id));
const initial = [
  ["Orca", "Build the landing page", 68, "working"],
  [
    "OpenCode",
    "Choose a launch illustration",
    42,
    "help",
    "Sunrise or starry sky?",
  ],
  ["Pi", "Plan the next release", 24, "thinking"],
  ["Claude Code", "Run the browser tests", 94, "working"],
];
let agents = [],
  logs = [],
  live = null,
  offset = 0,
  elapsed = 0,
  reduce = matchMedia("(prefers-reduced-motion: reduce)").matches,
  paused = false;
const labels = [];
const messages = new Map();
function makeLabel(i) {
  const tag = document.createElement("button"),
    bubble = document.createElement("button");
  tag.className = "tag";
  bubble.hidden = true;
  tag.innerHTML = "<i></i><span></span>";
  const expand = () => {
    const open =
      bubble.dataset.type === "thinking" &&
      !!agents[i]?.summary?.trim() &&
      (bubble.pinned || bubble.over || bubble.matches(":focus-visible"));
    bubble.classList.toggle("expanded", open);
    if (bubble.dataset.type === "thinking")
      bubble.setAttribute("aria-expanded", String(!!open));
    else bubble.removeAttribute("aria-expanded");
  };
  bubble.onpointerenter = (e) => {
    if (e.pointerType === "mouse") bubble.over = true;
    if (bubble.dataset.type !== "thinking" && agents[i]?.parentId == null)
      tag.classList.add("reveal");
    expand();
  };
  bubble.onpointerleave = () => {
    bubble.over = false;
    tag.classList.remove("reveal");
    expand();
  };
  bubble.onfocus = expand;
  bubble.onblur = () => {
    bubble.pinned = false;
    expand();
  };
  bubble.onkeydown = (e) => {
    if (e.key === "Escape") {
      bubble.blur();
      bubble.over = false;
      expand();
    }
  };
  bubble.expand = expand;
  tag.onclick = () => dialogue(i);
  bubble.onclick = () => {
    if (bubble.dataset.type !== "thinking") return dialogue(i);
    bubble.pinned = !bubble.pinned;
    expand();
  };
  $("#labels").append(tag, bubble);
  return { tag, bubble };
}
const demoLines = [
  ["Header is ready!", "Links are wired up.", "Mobile layout fits!"],
  ["Drawing the sky…", "Colors are in!", "Artwork exported."],
  ["What ships first?", "Sorting the wishlist…", "Drafted a roadmap!"],
  ["12 tests passed!", "Checking Firefox…", "No broken links!"],
];
function speech(a) {
  if (a.question) return a.question;
  if (a.state === "thinking" && a.summary) return a.summary;
  return a.output || a.summary || a.task;
}
const percent = (a) => (a.progress == null ? "" : a.progress + "%");
function sync() {
  setOffice(live?.url || (preview ? "showcase" : "demo"));
  completions.update(agents);
  const total = agents.length;
  while (labels.length < total) labels.push(makeLabel(labels.length));
  const present = new Set(agents.map((a) => a.id));
  for (const id of messages.keys()) if (!present.has(id)) messages.delete(id);
  $("#reception").hidden = !upgrades.reception;
  labels.forEach(({ tag, bubble }, i) => {
    const a = agents[i];
    tag.hidden = !a || a.parentId != null;
    if (!a) {
      bubble.hidden = true;
      return;
    }
    const crew = agents.filter((b) => b.parentId === a.id);
    tag.querySelector("span").textContent =
      a.name + (crew.length ? " +" + crew.length : "");
    tag.querySelector("i").dataset.state = a.state;
    tag.setAttribute(
      "aria-label",
      [a.name, a.state, percent(a)].filter(Boolean).join(" · "),
    );
    const message = updateMessage(messages.get(a.id), a, elapsed);
    messages.set(a.id, message);
    labels[i].message = message;
    const line = message.text || "";
    if (
      bubble.line !== line ||
      bubble.dataset.type !== (message.type || "") ||
      bubble.agentId !== a.id
    ) {
      if (bubble.agentId !== a.id || message.type !== "thinking")
        bubble.pinned = false;
      bubble.agentId = a.id;
      bubble.line = line;
      bubble.className = "bubble " + (message.type || "");
      bubble.dataset.type = message.type || "";
      bubble.title = message.type === "thinking" ? "" : line;
      bubble.expand();
      bubble.replaceChildren();
      if (line) {
        // An invisible suffix reserves the final line breaks while letters appear.
        const span = append("span", line, bubble);
        span.setAttribute("aria-hidden", "true");
        append("em", "", span);
      }
    }
    bubble.setAttribute(
      "aria-label",
      (a.question ? "Answer " : "Inspect ") + a.name + " · " + line,
    );
  });
  $("#empty").hidden = !live || agents.length > 0;
  $("#agents strong").textContent = agents.length;
  const badge = $("#inbox strong");
  badge.textContent = agents.filter(
    (a) => a.question || completions.pending(a),
  ).length;
  badge.hidden = badge.textContent === "0";
  $("#connect span").textContent = live ? live.status : "Demo office";
  $("#connect i").dataset.state =
    live?.status === "Offline" ? "offline" : "working";
}
let notes = [];
function updateBoard(next, announce = true) {
  if (JSON.stringify(notes) === JSON.stringify(next)) return;
  const fresh = announce && next.length && next[0].id !== notes[0]?.id;
  notes = next;
  const sender = fresh
    ? agents.findIndex((a) => a.id === notes[0].agentId)
    : -1;
  showPins(notes.length, fresh && !reduce, sender);
  const button = $("#board");
  button.title = "Bulletin board · " + notes.length;
  if (fresh) {
    button.classList.add("unread");
    log(notes[0].author + " pinned a note.");
  } else if (!announce || !notes.length) button.classList.remove("unread");
  if (modal.open && modal.classList.contains("bulletin")) renderNotes();
}
function pinDemo(a, text) {
  updateBoard([demoNote(a, text), ...notes.slice(0, 29)]);
}
function renderNotes() {
  $("#board").classList.remove("unread");
  const grid = $(".pinboard");
  const top = modal.scrollTop;
  const oldHeight = modal.scrollHeight;
  grid.replaceChildren();
  if (!notes.length) {
    append(
      "p",
      "No notes yet. Use “Pin reply” in a local chat or ask a connected agent to post a note.",
      grid,
    ).className = "blank-board";
  }
  for (const note of notes) {
    const card = append("article", "", grid);
    if (note.text.length > 150) card.className = "wide";
    append("h3", note.author, card);
    append("p", note.text, card).dir = "auto";
    const time = append(
      "time",
      new Date(note.created).toLocaleString([], {
        month: "short",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit",
      }),
      card,
    );
    time.dateTime = new Date(note.created).toISOString();
  }
  if (top > 0) modal.scrollTop = top + modal.scrollHeight - oldHeight;
}
function bulletin() {
  effect("paper", 0.4);
  panel("Bulletin board", '<div class="pinboard"></div>');
  modal.classList.add("bulletin");
  renderNotes();
}
$("#board").onclick = bulletin;
function pinChoice(parent) {
  const label = append("label", "", parent);
  label.className = "context-choice pin-choice";
  const input = append("input", "", label);
  input.type = "checkbox";
  label.append("Pin reply to bulletin board");
  return input;
}

let decide;
const drafts = new Map();
function demo() {
  drafts.clear();
  live = null;
  if (!preview) setUpgrades(savedUpgrades());
  reset();
  messages.clear();
  completions.clear();
  elapsed = 0;
  offset = 0;
  paused = false;
  agents = initial.map(([name, task, progress, state, question], id) => ({
    id,
    name,
    task,
    progress,
    state,
    question,
    context: { used: [15600, 43000, 83500, 108000][id], limit: 128000 },
    files: [{ name: "task.md", text: "# " + task + "\n\n" + demoLines[id][0] }],
    project: id < 2 ? "Website" : "Release tools",
    summary: state === "thinking" ? demoLines[id][0] : undefined,
  }));
  clearActivity();
  agents.push(
    {
      id: 4,
      parentId: 0,
      name: babyName("Orca"),
      harness: "Orca",
      task: "Check the mobile layout",
      progress: 61,
      state: "working",
      output: "The buttons fit on a phone!",
    },
    {
      id: 5,
      parentId: 0,
      name: babyName("Orca"),
      harness: "Orca",
      task: "Review colors",
      progress: 35,
      state: "thinking",
      summary: "Comparing two shades of plum.",
    },
  );
  updateBoard(
    [
      demoNote(
        agents[2],
        "Release plan is on the desk. I saved the first review slot for the new artwork.",
        120000,
      ),
      demoNote(
        agents[4],
        "The buttons fit on a phone! I’ll check the landscape layout next.",
        360000,
      ),
      demoNote(
        agents[0],
        "The header is in place. OpenCode, could you send over the sky illustration?",
        540000,
      ),
    ],
    false,
  );
  if (featuredDesk) {
    agents = [agents[3], agents[4], agents[5]];
    for (const mini of agents.slice(1)) {
      mini.parentId = agents[0].id;
      mini.harness = agents[0].name;
      mini.name = babyName(mini.harness);
    }
    deskShowcase(agents, 0);
  }
  decide = demoMind(agents, log, Math.random, upgrades);
  agents.forEach((a) => log(a.name + " · " + (a.question || a.task)));
  sync();
}
function clearActivity() {
  logs = [];
  $(".activity-cards").replaceChildren();
  if (!$("#activity-drawer").hidden) renderActivity();
}
function log(msg) {
  logs.unshift({
    msg,
    time: new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    }),
  });
  logs.length = Math.min(logs.length, 80);
  if (!$("#activity-drawer").hidden) renderActivity();
}
demo();
function tick() {
  const n = Math.floor(elapsed);
  if (n === offset) return;
  offset = n;
  if (preview) {
    if (featuredDesk) deskShowcase(agents, n);
    else showcase(agents, n);
    sync();
    return;
  }
  expireBookings(agents, n);
  const onBreak = breakVisitor();
  // Give the simulated team staggered gaps between work blocks. The same
  // idle-only break rules then apply to demo and connected desks.
  for (const a of agents) {
    if (a.managed || a.question || a.meeting || a.dispute || a.outing ||
        a.id === onBreak || a.talkingTo != null ||
        agents.some((other) => other.talkingTo === a.id)) continue;
    const id = a.parentId ?? a.id;
    if ((n + 45 + id * 11) % 90 < 36) {
      if (inProgress(a)) {
        a.resumeState = a.state;
        a.state = "idle";
      }
    } else if (a.state === "idle" && a.resumeState) {
      a.state = a.resumeState;
      delete a.resumeState;
    }
  }
  decide(n, onBreak);
  for (const a of agents)
    if (a.managed && a.due <= elapsed) {
      a.state = "done";
      a.output = a.environment
        ? "Demo · " +
          agents.filter((b) => b.parentId == null).length +
          " occupied cubicles." +
          (upgrades.kitchen ? " Snacks and water are through the back hallway." : "")
        : "Demo reply · " +
          a.harness +
          " received prompt " +
          (a.history.length + 1) +
          ".";
      if (a.personalize && (!a.look || Math.random() < 0.35)) demoStyle(a);
      if (a.pin) pinDemo(a, a.output);
      a.history.push({ prompt: a.task, answer: a.output });
      delete a.due;
      log(a.name + " · " + a.output);
    }
  if (n % 6 === 0)
    agents.forEach((a, i) => {
      if (
        completions.pending(a) ||
        a.state === "idle" ||
        a.managed ||
        a.id === onBreak ||
        a.dispute ||
        a.parentId != null ||
        a.meeting ||
        a.question ||
        a.outing ||
        a.talkingTo != null ||
        agents.some((b) => b.talkingTo === i)
      )
        return;
      // Progress ticks alone should never generate dialogue.
      if (Math.floor(n / 6) % 4 === i) {
        const key = a.state === "thinking" ? "summary" : "output";
        a[key] = demoLines[i][Math.floor(n / 24) % 3];
      }
      if (a.state === "done") {
        a.state = "thinking";
        a.progress = 0;
      } else if (a.state === "thinking" && (i !== 2 || n % 24 === 0))
        a.state = "working";
      else if (a.state === "working") {
        a.progress = Math.min(100, a.progress + 3);
        if (a.progress === 100) {
          a.state = "done";
          a.output = "All done!";
          log(a.name + " finished " + a.task);
          pinDemo(
            a,
            [
              "The landing page is ready for review. All the links are wired up.",
              "The launch illustration is ready. Look for the new sky in the header!",
              "The release roadmap is ready for review.",
              "All 12 browser tests passed. I checked the links on mobile too.",
            ][i],
          );
        }
      }
    });
  if (n % 55 === 0 && !agents.some((a) => a.question)) {
    const a = agents.find(
      (b) =>
        b.parentId == null &&
        !b.managed &&
        !completions.pending(b) &&
        !b.outing &&
        b.id !== onBreak &&
        !b.dispute &&
        !b.meeting &&
        b.talkingTo == null &&
        !agents.some((c) => c.talkingTo === b.id),
    );
    if (!a) {
      sync();
      refresh?.();
      return;
    }
    a.question = "Which browser should I check next?";
    a.state = "help";
    log(a.name + " · " + a.question);
    callForHelp(a.id);
  }
  sync();
  refresh?.();
}
let firstTour = false;
let last = 0;
let previewReady = false;
const spinning = preview && location.hash === "#wardrobe";
const roomPreview = preview && location.hash === "#rooms";
let previewLook = "kitty";
function paintFrame(dt) {
  if (spinning) {
    drawPortrait(
      agents[2],
      previewLooks[previewLook],
      0.3 + (elapsed * Math.PI) / 4,
    );
  } else {
    draw(agents, elapsed, dt, labels, reduce, !live);
  }
}
function signalPreview(message) {
  parent.postMessage(
    message,
    location.origin === "null" ? "*" : location.origin,
  );
}
if (preview) {
  if (!featuredDesk) agents[2].look = previewLooks.kitty;
  document.body.classList.add("preview");
  if (spinning) document.body.style.background = "transparent";
  if (roomPreview || spinning) $("#labels").hidden = true;
  if (roomPreview) changeDesign("arcade");
  window.addEventListener("message", (event) => {
    if (event.source !== parent || typeof event.data?.playOffice !== "boolean")
      return;
    paused = !event.data.playOffice;
    const { room, outfit } = event.data;
    if (
      roomPreview &&
      Object.hasOwn(designs, room) &&
      currentDesign() !== room
    ) {
      changeDesign(room);
      if (paused) paintFrame(0);
    }
    if (
      spinning &&
      Object.hasOwn(previewLooks, outfit) &&
      previewLook !== outfit
    ) {
      previewLook = outfit;
      if (paused) paintFrame(0);
    }
    document.body.classList.toggle("still", paused);
  });
  // A viewport resize clears WebGL, even if the visitor paused the preview.
  window.addEventListener("resize", () => {
    if (paused) paintFrame(0);
  });
  canvas.addEventListener("webglcontextlost", () =>
    signalPreview("office-lost"),
  );
  canvas.addEventListener("webglcontextrestored", () => {
    previewReady = false;
  });
}
function frame(ms) {
  requestAnimationFrame(frame);
  if (modal.open && modal.classList.contains("setup-tour")) {
    if (ms - last < 60) return;
    drawGuide(section.querySelector(".pippy"), Math.min(0.1, (ms - last) / 1000), reduce);
    last = ms;
    return;
  }
  if (firstTour || (preview && previewReady && paused)) return;
  if (ms - last < (preview ? 49 : 33)) return;
  const dt = Math.min(0.1, (ms - last) / 1000);
  last = ms;
  if (!paused) {
    elapsed += dt;
    if (!live && !spinning) tick();
  }
  if (!preview) {
    moveCamera(dt);
    turnCamera(dt, reduce, agents);
  }
  paintFrame(paused ? 0 : dt);
  if (preview && !previewReady) {
    previewReady = true;
    signalPreview("office-ready");
  }
}
requestAnimationFrame(frame);
let drag = null,
  press;
const objectSounds = {
  "Mint couch": "pet", "Peach couch": "pet", Arcade: "arcade", Clock: "clock", Fridge: "fridge", Sink: "sink",
  "Water cooler": "cooler", Cookies: "bite", "Coffee machine": "espresso",
  "Fruit bowl": "fruit", Gym: "weights",
};
function activate(name) {
  playItem(name);
  if (name === "Reception") dialogue(null);
  const key = /^Conference ([A-Z]|R[0-9]+)$/.exec(name)?.[1].toLowerCase();
  if (key) frontDesk.book(key);
  if (name === "Clock")
    notify(
      new Date().toLocaleString([], {
        weekday: "long",
        hour: "numeric",
        minute: "2-digit",
      }),
    );
  const sound = key ? "meeting" : objectSounds[name];
  if (sound) effect(sound, 0.45);
}
function petAgent(a) {
  pat(a);
  effect("pet", 0.42);
}
canvas.oncontextmenu = (e) => e.preventDefault();
canvas.onpointerdown = (e) => {
  drag = { x: e.clientX, y: e.clientY, moved: false };
  canvas.setPointerCapture(e.pointerId);
  clearTimeout(press);
  const a = agents[hit(e.clientX, e.clientY)];
  if (a)
    press = setTimeout(() => {
      if (!drag || drag.moved || modal.open) return;
      drag.petted = true;
      petAgent(a);
    }, 450);
};
const miniTip = append("div", "", document.body);
miniTip.id = "miniTip";
miniTip.hidden = true;
function hover(i, e) {
  labels.forEach(({ tag }, j) => tag.classList.toggle("reveal", j === i));
  const a = agents[i];
  const item = typeof i === "string";
  miniTip.hidden = !item && a?.parentId == null;
  if (!miniTip.hidden) {
    miniTip.textContent =
      i === "Clock"
        ? new Date().toLocaleTimeString([], {
            hour: "numeric",
            minute: "2-digit",
          })
        : item
          ? i.startsWith("Screen ")
            ? "View work"
            : i
          : a.name;
    miniTip.style.left =
      Math.max(95, Math.min(innerWidth - 95, e.clientX)) + "px";
    miniTip.style.top = e.clientY - 18 + "px";
  }
}
canvas.onpointerleave = () => hover(-1);
canvas.onpointermove = (e) => {
  if (!drag) {
    const i = hit(e.clientX, e.clientY),
      a = agents[i];
    hover(i, e);
    canvas.classList.toggle("interactive", !!a || typeof i === "string");

    return;
  }
  const x = e.clientX - drag.x,
    y = e.clientY - drag.y;
  if (!drag.moved && Math.hypot(x, y) < 4) return;
  clearTimeout(press);
  drag = { x: e.clientX, y: e.clientY, moved: true };
  resize(1, x, y);
};
canvas.onpointercancel = () => {
  clearTimeout(press);
  drag = null;
};
canvas.onpointerup = (e) => {
  clearTimeout(press);
  if (drag && !drag.moved && !drag.petted) {
    const i = hit(e.clientX, e.clientY);
    if (typeof i === "string") {
      hover(-1);
      if (i === "Bulletin board") bulletin();
      else if (i.startsWith("Screen ")) {
        effect("screen", 0.35);
        inspectView(agents[Number(i.slice(7))]?.id, "Files");
      } else activate(i);
    } else if (i >= 0 && agents[i]) dialogue(i);
  }
  drag = null;
};
canvas.onwheel = (e) => {
  e.preventDefault();
  resize(e.deltaY > 0 ? 0.92 : 1.09);
};
$("#plus").onclick = () => resize(1.2);
$("#minus").onclick = () => resize(0.83333);
const movie = $("#cinema");
function setMovie(on, restore = false) {
  if (movie.getAttribute("aria-pressed") === String(on)) return;
  cinematic(on);
  document.body.classList.toggle("cinematic", on);
  movie.setAttribute("aria-pressed", String(on));
  movie.title = on ? "Stop cinematic camera" : "Cinematic camera";
  movie.setAttribute("aria-label", movie.title);
  movie.innerHTML = icon(on ? "stop" : "cinema");
  if (restore) resetCamera();
}
function resetCamera() {
  orbit.index = 3;
  resize(0);
}
function rotate(step, direct) {
  setMovie(false);
  orbit.index = step ? wrap(orbit.index + step) : direct;
}
$("#turnLeft").onclick = () => rotate(-1);
$("#turnRight").onclick = () => rotate(1);
movie.onclick = () => {
  const active = movie.getAttribute("aria-pressed") === "true";
  setMovie(!active, active);
};
document.addEventListener("pointerdown", e => {
  if (!e.target.closest("#cinema,#turnLeft,#turnRight")) setMovie(false);
}, true);
canvas.addEventListener("wheel", () => setMovie(false), {capture:true});
const moveCamera = cameraControls({
  turn: rotate,
  pan: (x, y) => { setMovie(false); resize(1, x, y); },
  stop: () => setMovie(false, true),
  blocked: () => preview || firstTour || modal.open || !$("#activity-drawer").hidden,
});
$("#whistle").onclick = () => {
  setMovie(false);
  whistle();
  if (paused) notify("Returning to desks when motion resumes");
  else if (reduce) notify("Back to desks!");
  else $("#whistle svg").animate(
    ["rotate(0)", "rotate(-16deg)", "rotate(12deg)", "rotate(-6deg)", "rotate(0)"]
      .map(transform => ({ transform })), { duration: 420 });
};
$("#fit").onclick = () => {
  setMovie(false);
  resetCamera();
};
function beep() {
  effect("bell", 0.75);
}
const nativeAudio =
  !preview &&
  (PIPSHIFT_MOBILE ||
    / Pipshift(Desktop|Local)\/1\b/.test(navigator.userAgent));
const soundPreference = "pipshift.native.sound.v1";
function setSound(enabled) {
  soundOn(enabled);
  $("#sound").innerHTML = icon(enabled ? "on" : "sound");
  $("#sound").title = enabled ? "Mute sounds" : "Enable sounds";
  $("#sound").setAttribute("aria-label", $("#sound").title);
}
if (nativeAudio) {
  let enabled = true;
  try {
    enabled = localStorage.getItem(soundPreference) !== "off";
  } catch {}
  if (enabled) setSound(true);
}
$("#sound").onclick = () => {
  setSound(!audioEnabled());
  if (nativeAudio) {
    try {
      localStorage.setItem(soundPreference, audioEnabled() ? "on" : "off");
    } catch {}
  }
  beep();
};
let timer, refresh;
function notify(msg) {
  clearTimeout(timer);
  $("#toast").textContent = msg;
  timer = setTimeout(() => ($("#toast").textContent = ""), 3600);
}
function panel(title, html = "") {
  showActivity(false);
  address();
  modal.classList.remove(
    "dialogue",
    "placed",
    "below",
    "design-picker",
    "bulletin",
    "setup-tour",
    "choose-agent",
    "inspector",
  );
  refresh = null;
  stopVoice();
  section.innerHTML = "<h2></h2>" + html;
  $("h2").textContent = title;
  modal.setAttribute("aria-label", title);
  if (!modal.open) modal.showModal();
  modal.scrollTop = 0;
}
$("#close").onclick = () => modal.close();
modal.onclick = (e) => {
  if (e.target !== modal) return;
  const r = modal.getBoundingClientRect();
  if (
    e.clientX < r.left ||
    e.clientX > r.right ||
    e.clientY < r.top ||
    e.clientY > r.bottom
  )
    modal.close();
};
modal.onclose = () => {
  if (modal.open) return; // The next panel may already have opened.
  if (modal.classList.contains("setup-tour")) completeTour();
  address();
  modal.classList.remove(
    "dialogue",
    "placed",
    "below",
    "design-picker",
    "bulletin",
    "setup-tour",
    "choose-agent",
    "inspector",
  );
  refresh = null;
  stopVoice();
  section.replaceChildren();
};
function append(tag, msg, parent = section) {
  const el = document.createElement(tag);
  el.textContent = msg;
  parent.append(el);
  return el;
}
const voice = new Voice(window);
let cancelWait;
function stopVoice() {
  voice.stop();
  cancelWait?.();
}
document.addEventListener("visibilitychange", () => {
  if (document.hidden) stopVoice();
});
window.addEventListener("pagehide", stopVoice);
modal.addEventListener("cancel", stopVoice);
function action(parent, text, handler, cls = "") {
  const b = append("button", text, parent);
  b.type = "button";
  b.className = cls;
  b.onclick = handler;
  return b;
}
function record(input, parent, submit, mini = false) {
  const bar = append("div", "", parent);
  bar.className = "mic-bar";
  const status = append("small", "", parent);
  status.className = "voice-status";
  status.role = "status";
  const active = () => modal.open && input.isConnected && !document.hidden;
  const mic = action(bar, "Dictate", () => start(false), "mic");
  mic.insertAdjacentHTML("afterbegin", icon("talk"));
  const loop =
    submit && action(bar, "Voice mode", () => start(true), "voice-mode");
  const notice = append("small", "", parent);
  notice.className = "mic-note";
  notice.textContent = !voice.available
    ? "Speech input unavailable here. Type or use a browser with speech recognition."
    : (loop && !voice.duplex ? "Spoken replies unavailable. " : "") +
      "Your browser may process speech online." +
      (loop && voice.duplex
        ? " Voice mode sends each utterance and reads replies aloud."
        : "");
  function setBusy(busy = false) {
    mic.disabled = busy || !voice.available;
    if (loop) loop.disabled = busy || !voice.duplex;
  }
  function start(auto) {
    if (voice.finish) {
      voice.stop();
      return;
    }
    if (input.readOnly) return;
    if (auto && input.value.trim()) {
      status.textContent = "Send or clear your draft first.";
      return;
    }
    const button = auto ? loop : mic,
      label = button.innerHTML;
    input.readOnly = true;
    if (loop) refresh?.();
    setBusy(true);
    button.disabled = false;
    button.classList.add("recording");
    button.textContent = auto ? "End voice" : "Cancel mic";
    voice.start({
      active,
      mini,
      submit: auto ? submit : null,
      status(state, text) {
        if (state === "Draft") {
          const next = [input.value.trim(), text].filter(Boolean).join(" ");
          if (next.length > input.maxLength) {
            status.textContent = "Draft too long. Try a shorter phrase.";
            return;
          }
          input.value = next;
          input.focus();
        } else status.textContent = state + "…" + (text ? " " + text : "");
      },
      finish(reason) {
        button.innerHTML = label;
        button.classList.remove("recording");
        input.readOnly = false;
        status.textContent = reason;
        setBusy();
        refresh?.();
      },
    });
  }
  setBusy();
  return (busy) => {
    if (!input.readOnly) setBusy(busy);
  };
}
function writable(a) {
  return (
    a &&
    !a.closed &&
    (!live || (live.local && a.managed) || a.messages === true)
  );
}
function conversation(a) {
  if (!a.managed) return a.conversation || [];
  const history = a.history || [];
  return inProgress(a) ? [...history, { prompt: a.task }] : history;
}
function busy(a) {
  return a.managed
    ? inProgress(a)
    : !!a.conversation?.length && !a.conversation.at(-1).answer;
}
let demoMessage = 0;
function demoChat(a, prompt, pin) {
  const id = "chat-" + ++demoMessage;
  if (a.managed) {
    demoTurn(a.id, null, prompt, false, pin);
    a.completionId = id;
  } else {
    a.conversation = [
      ...(a.conversation || []).slice(-7),
      { messageId: id, prompt },
    ];
    setTimeout(() => {
      if (live || !agents.includes(a)) return;
      const turn = a.conversation.at(-1);
      if (turn.messageId !== id) return;
      turn.answer = /^(hi|hey|hello)\b/i.test(prompt)
        ? "Hello! I’m " + a.name + ". How can I help?"
        : "I’m " +
          a.name +
          ". My task is to " +
          a.task.replace(/^./, (c) => c.toLowerCase()) +
          ".";
      if (pin) pinDemo(a, turn.answer);
      sync();
      refresh?.();
    }, 850);
  }
  return { messageId: id };
}
function acknowledge(a) {
  const current = agents.find((b) => b.id === a.id);
  if (!current || !completions.pending(current)) return;
  completions.acknowledge(current);
  refresh = null;
  modal.close();
  if (current.closed) receive(agents.filter((b) => b.id !== current.id));
  else {
    if (!live && !current.managed) {
      current.state = "thinking";
      current.progress = 0;
      delete current.output;
    }
    sync();
  }
}

// Start with a short exchange anchored to the robot. Deeper tools stay
// available through the existing inspector, outside the office view.
function dialogue(index) {
  const desk = index === null;
  const a = desk ? null : agents[index];
  if (!desk && !a) return;
  hover(-1);
  panel(desk ? "Pippy" : a.name);
  modal.classList.add("dialogue");
  address(desk ? null : a.id, modal);
  const line = append("p", "");
  line.className = "line";
  const choices = append("div", "");
  choices.className = "answers";
  if (desk) {
    action(choices, "Meetings", frontDesk.lobby);
    action(choices, "Inbox", () => list(true));
    action(choices, "Agents", () => list(false));
    refresh = () => {
      if (!upgrades.reception) return modal.close();
      line.textContent = briefing(agents).split("\n").slice(0, 2).join("\n");
    };
  } else {
    const waiting = completions.pending(a);
    const current = () => agents.find((b) => b.id === a.id);
    const details = () => detail(agents.indexOf(current()));
    if (a.question) {
      line.hidden = true;
      replyForm(a);
      section.append(choices);
    } else {
      if (completions.pending(a))
        action(choices, "Acknowledge", () => acknowledge(a), "primary");
      else
        action(choices, writable(a) ? "Chat" : "View output", () => chat(a.id));
      action(choices, "Outfit", () => closet(current()));
    }
    action(choices, "Details", details);
    refresh = () => {
      const b = current();
      if (!b) return modal.close();
      if (
        b.requestId !== a.requestId ||
        !!b.question !== !!a.question ||
        waiting !== completions.pending(b)
      )
        return dialogue(agents.indexOf(b));
      line.textContent = speech(b);
    };
  }
  refresh();
  choices.querySelector("button")?.focus({ preventScroll: true });
}
function inspectAgent(i) {
  const a = agents[i];
  if (!a || a.question || completions.pending(a)) return detail(i);
  chat(a.id);
}

function inspectView(id, selected) {
  const link = live;
  const current = () => link === live && agents.find((b) => b.id === id);
  const a = current();
  if (!a) return list(false);
  panel(a.name);
  inspector(a, selected);
  const build = selected === "Files" ? workView : healthView;
  const paint = build({ link, current, section, append, action, retry: poll });
  refresh = () => (current() ? paint() : list(false));
  refresh();
}

function inspector(a, selected) {
  modal.classList.add("inspector");
  const tabs = append("div", "");
  tabs.className = "inspector-tabs";
  tabs.role = "group";
  tabs.setAttribute("aria-label", "Agent views");
  $("h2").after(tabs);
  if (a.projectFolder && live?.local) {
    const path = document.createElement("div");
    path.className = "project-path";
    path.textContent = "Saved in " + a.projectFolder;
    tabs.after(path);
  }
  for (const [label, open] of [
    ["Chat", () => chat(a.id)],
    ["Files", () => inspectView(a.id, "Files")],
    ["Terminal", () => terminal(a.id)],
    ["Health", () => inspectView(a.id, "Health")],
    ["Details", () => detail(agents.findIndex((b) => b.id === a.id))],
  ]) {
    const button = action(tabs, label, open);
    button.setAttribute("aria-pressed", String(label === selected));
    if (label === selected) button.onclick = null;
  }
}

async function deliver(a, link, prompt, pin = false) {
  if (live !== link || !writable(a)) throw Error("This agent is unavailable.");
  if (!link) return demoChat(a, prompt, pin);
  const result = await api(link, a.managed ? "prompt" : "message", {
    id: a.id,
    prompt,
    ...(pin ? { pin: true } : {}),
  });
  if (link === live) await poll(link);
  return result;
}

function terminal(id) {
  const link = live;
  const current = () => live === link && agents.find((b) => b.id === id);
  const a = current();
  if (!a) return list(false);
  panel(a.name);
  inspector(a, "Terminal");
  const update = agentConsole({
    section,
    append,
    action,
    current,
    conversation,
    writable,
    busy,
    deliver,
    link,
  });
  refresh = () => (current() ? update() : list(false));
}

function transcript(history, b) {
  const turns = conversation(b);
  history.replaceChildren();
  if (!turns.length) {
    append("p", b.task, history);
    if (b.summary) append("p", b.summary, history);
    if (b.output) append("p", b.output, history);
  }
  for (const turn of turns) {
    append("p", turn.prompt, history).className = "mine";
    append("p", turn.answer || "Waiting for " + b.name + "…", history);
  }
  if (b.failure) append("p", b.failure, history);
  history.scrollTop = history.scrollHeight;
}

function chat(id) {
  const link = live;
  const choices = agents.filter(writable);
  const a = id == null ? choices[0] : agents.find((b) => b.id === id);
  if (!a && id != null) return list(false);
  panel(a?.name || "Talk to an agent");
  if (!a) {
    append(
      "p",
      "No agents can receive messages here yet. Detected sessions are read only.",
    );
    append(
      "p",
      "Start a chat with an installed harness or connect an agent with a message inbox.",
    );
    action(section, "Start a harness", () => $("#create").click(), "primary");
    refresh = () => {
      if (agents.some(writable)) chat();
    };
    return;
  }
  inspector(a, "Chat");
  if (!writable(a)) {
    const history = append("div", "");
    history.className = "chat-log";
    history.role = "log";
    append("p", "Read-only session. This agent has no connected inbox.");
    if (link?.local)
      action(section, "Start a harness", () => $("#create").click(), "primary");
    refresh = () => {
      const b = agents.find((b) => b.id === id);
      if (!b || live !== link) return list(false);
      if (writable(b)) return chat(id);
      transcript(history, b);
    };
    refresh();
    return;
  }
  const picker = append("select", "");
  picker.setAttribute("aria-label", "Message recipient");
  function fill() {
    const options = agents.filter(writable);
    const current = options.findIndex((b) => b.id === a.id);
    picker.replaceChildren(
      ...options.map(
        (b) =>
          new Option(
            b.name +
              (b.model ? " · " + b.model : "") +
              (b.parentId != null &&
              options.some(
                (other) => other.id !== b.id && other.name === b.name,
              )
                ? " · " + b.task.slice(0, 40)
                : ""),
            String(b.id),
          ),
      ),
    );
    picker.selectedIndex = current;
    markPicker(
      picker,
      options.map((a) => a.harness || a.name),
    );
    picker.onchange = () => chat(options[picker.selectedIndex].id);
  }
  fill();
  const history = append("div", "");
  history.className = "chat-log";
  history.role = "log";
  const form = append("form", "");
  form.className = "chat-form";
  const input = append("textarea", "", form);
  input.rows = 2;
  input.maxLength = 4000;
  input.placeholder = "Message " + a.name + "…";
  input.value = drafts.get(a.id) || "";
  input.oninput = () =>
    input.value ? drafts.set(a.id, input.value) : drafts.delete(a.id);
  input.setAttribute("aria-label", "Message");
  const send = append("button", "Send", form);
  send.className = "primary";
  const pin = !link || a.managed ? pinChoice(section) : null;
  const error = append("small", "");
  error.role = "alert";
  const attach = attachText(form, input, error, append, action);
  form.insertBefore(attach, send);
  let posting = false,
    waiting,
    previous;
  const current = () => agents.find((b) => b.id === a.id);
  const available = () =>
    modal.open && input.isConnected && live === link && writable(current());
  function settle(reason, answer) {
    const w = waiting;
    if (!w) return;
    clearTimeout(w.timer);
    cancelWait = waiting = null;
    if (reason) w.reject(new Error(reason));
    else w.resolve(answer);
  }
  async function post(prompt, spoken) {
    if (!available() || posting || busy(current()))
      throw Error("Wait for this agent to reply.");
    if (!prompt || prompt.length > 4000)
      throw Error("Send a message of up to 4,000 characters.");
    const epoch = voice.epoch;
    posting = true;
    update();
    error.textContent = "";
    try {
      const result = await deliver(current(), link, prompt, pin?.checked);
      if (pin) pin.checked = false;
      if (!available()) return;
      if (!spoken) {
        input.value = "";
        drafts.delete(a.id);
      }
      if (spoken && epoch === voice.epoch) {
        if (typeof result.messageId !== "string")
          throw Error("Sent. This bridge cannot match voice replies.");
        return new Promise((resolve, reject) => {
          waiting = {
            id: result.messageId,
            resolve,
            reject,
            timer: setTimeout(
              () => settle("Still waiting. Check this chat later."),
              190000,
            ),
          };
          cancelWait = () => settle("Stopped");
        });
      }
    } finally {
      posting = false;
      if (available()) update();
    }
  }
  const controls = record(input, section, (text) => post(text, true), a.parentId != null);
  append(
    "small",
    !link
      ? "Demo · simulated replies."
      : a.managed
        ? "Uses the configured provider. Usage may cost money."
        : "Messages go to the connected agent’s inbox.",
  );
  function update() {
    const b = current();
    if (!available()) {
      if (input.isConnected && modal.open) list(false);
      return;
    }
    const list = agents.filter(writable);
    if (
      picker.options.length !== list.length ||
      Array.from(picker.options).some((o, i) => o.value !== String(list[i]?.id))
    )
      fill();
    const turns = conversation(b);
    const key = JSON.stringify([turns, b.failure, b.output, b.summary, b.task]);
    if (previous !== key) {
      previous = key;
      transcript(history, b);
    }
    const locked = posting || busy(b);
    if (pin) pin.disabled = locked;
    controls(locked);
    attach.disabled = send.disabled = locked || input.readOnly;
    if (!waiting) return;
    if (b.managed) {
      if (b.completionId === waiting.id && !inProgress(b))
        settle(b.failure, b.output);
    } else {
      const answer = turns.find(
        (turn) => turn.messageId === waiting.id,
      )?.answer;
      if (answer) settle(null, answer);
    }
  }
  form.onsubmit = async (e) => {
    e.preventDefault();
    if (input.readOnly || send.disabled || !input.value.trim()) return;
    try {
      await post(input.value.trim(), false);
    } catch (err) {
      error.textContent = err.message;
    }
  };
  input.onkeydown = (e) => {
    if (e.key === "Enter" && !e.shiftKey && !e.isComposing) {
      e.preventDefault();
      form.requestSubmit();
    }
  };
  refresh = update;
  update();
}
$("#talk").onclick = () => chat();

let sampleId = 0;
function demoTurn(id, harness, prompt, environment, pin, personalize, project) {
  let a = agents.find((b) => b.id === id);
  if (!a) {
    a = {
      project,
      id: "sample-" + ++sampleId,
      name: displayName(harness) + " " + sampleId,
      harness,
      managed: true,
      history: [],
      progress: null,
    };
    agents.splice(agents.filter((b) => b.parentId == null).length, 0, a);
    enter([a]);
  }
  a.personalize = personalize ?? a.personalize ?? true;
  a.pin = pin;
  a.environment = environment;
  a.task = prompt;
  a.state = "thinking";
  a.output = "";
  a.due = elapsed + (id == null ? 5 : 2);
  paused = false;
  sync();
}
function studioForm(a, retry) {
  const form = append("form", "");
  form.className = "composer";
  const link = live;
  let select, project, rooms, gallery;
  if (!a) {
    const label = append("label", "Harness", form);
    select = append("select", "", label);
    select.name = "harness";
    const room = append("label", "Project room (optional)", form);
    room.className = "context-choice";
    project = append("input", "", room);
    project.placeholder = "General";
    project.maxLength = 64;
    project.name = "project";
    project.title = "Groups desks without changing the working folder.";
    const choices = append("datalist", "", room);
    choices.id = "project-rooms";
    project.setAttribute("list", choices.id);
    rooms = Array.from(layout(agents).groups.values()).filter((g) => g.name);
    for (const group of rooms)
      choices.append(new Option(group.label, group.label));
    select.disabled = true;
  }
  const label = append("label", a ? "Follow-up prompt" : "Task", form);
  const input = append("textarea", "", label);
  input.placeholder = a
    ? "Ask another question…"
    : "Suggest three names for a tiny moon base.";
  input.rows = 3;
  if (retry) {
    input.value = retry.task;
    project.value = retry.project || "";
  }
  input.required = true;
  input.maxLength = 4000;
  record(input, form);
  const note = append(
    "small",
    link
      ? launchNote(a?.launchMode || "chat", a?.harness, a?.projectFolder) + " Provider fees may apply."
      : "Simulated replies only.",
    form,
  );
  const share = append("label", "", form);
  share.className = "context-choice";
  const context = append("input", "", share);
  context.type = "checkbox";
  share.append("Include office layout, desk and team counts");
  const permission = append("label", "", form);
  permission.className = "context-choice";
  const personalize = append("input", "", permission);
  personalize.type = "checkbox";
  personalize.name = "personalize";
  personalize.checked = a?.personalize ?? true;
  permission.append("Let agent choose clothes and desk decor");
  const pin = pinChoice(form);
  const options = append("details", "", form);
  options.className = "desk-options";
  append("summary", "Office options", options);
  options.append(share, permission, pin.parentElement);
  if (!link) {
    const setup = append("a", "Run real agents locally ↗", note);
    setup.href = "https://github.com/gabecodez/pipshift#start-your-office";
    setup.target = "_blank";
    setup.rel = "noopener";
  }
  const error = append("p", "", form);
  error.role = "alert";
  const submit = append(
    "button",
    a ? "Send prompt" : link ? "Create agent" : "Create demo agent",
    form,
  );
  submit.className = "primary";
  let ready = !!a,
    pending = false;
  function toggle(current) {
    submit.disabled = !ready || pending || inProgress(current);
    if (a)
      submit.textContent = inProgress(current)
        ? "Waiting for reply…"
        : "Send prompt";
    if (close) close.disabled = submit.disabled;
    if (select && ready) select.disabled = pending;
    if (gallery) gallery.back.disabled = pending;
  }
  if (!a) {
    input.required = false;
    input.placeholder = "Optional · Leave blank for a short hello";
    submit.textContent = link ? "Start harness" : "Start demo harness";
    note.prepend("A blank prompt sends a greeting request. ");
  }
  const close = a ? append("button", "Close desk", form) : null;
  if (close) {
    close.type = "button";
    close.className = "close-desk";
    close.onclick = async () => {
      pending = true;
      toggle(a);
      try {
        if (link) {
          await api(link, "dismiss", { id: a.id });
          completions.acknowledge(a);
          poll(link);
        } else {
          completions.acknowledge(a);
          refresh = null;
          receive(agents.filter((b) => b !== a));
        }
        modal.close();
      } catch (err) {
        error.textContent = err.message;
        pending = false;
        toggle(a);
      }
    };
  }
  toggle(a);
  let picker;
  if (!a) {
    if (!retry) {
      gallery = agentGallery(form, select, append, (canvas, name) =>
        queueFace(canvas, { name }, outfit(), false),
      );
    }
    picker = harnessPicker({
      retry,
      gallery,
      select,
      form,
      input,
      submit,
      note,
      error,
      link,
      append,
      setReady(value) {
        ready = value;
        toggle();
      },
    });
    if (!gallery) input.focus();
  }
  form.onsubmit = async (e) => {
    e.preventDefault();
    const prompt =
      input.value.trim() ||
      (!a && !input.required ? "Say hello and tell me you are ready in one short sentence." : "");
    if (!prompt) {
      error.textContent = "Describe your task first.";
      return;
    }
    if (input.readOnly || submit.disabled || !prompt) return;
    pending = true;
    toggle(a);
    try {
      if (picker?.app) {
        const result = await picker.open();
        if (form.isConnected) modal.close();
        notify(result.notice);
        return;
      }
      const group = rooms?.find((g) => g.label === project.value.trim());
      const name = group?.name || project?.value.trim();
      if (link) {
        await api(link, a ? "prompt" : "create", {
          ...(a ? { id: a.id } : { harness: select.value, ...picker.selection() }),
          ...(name ? { project: name } : {}),
          ...(group?.id ? { projectId: group.id } : {}),
          prompt,
          environment: context.checked,
          pin: pin.checked,
          personalize: personalize.checked,
        });
        poll(link);
      } else
        demoTurn(
          a?.id,
          select?.value,
          prompt,
          context.checked,
          pin.checked,
          personalize.checked,
          name,
        );
      if (form.isConnected) modal.close();
      notify(a ? "Prompt sent" : "Desk added · Select the agent to follow up");
    } catch (err) {
      pending = false;
      toggle(a);
      error.textContent = err.message;
    }
  };
  return toggle;
}
$("#create").onclick = () => {
  panel("Start a harness");
  if (live && !live.local) {
    if (PIPSHIFT_MOBILE) {
      append(
        "p",
        "Start new agents on your computer. To send a message here, choose an agent with a connected inbox.",
      );
      action(section, "View agents", () => list(false));
      return;
    }
    append("p", "Create agents from your local office.");
    const open = append("a", "Open local office ↗");
    open.href = "http://127.0.0.1:8765/";
    return;
  }
  studioForm();
};

function list(help) {
  panel(help ? "Inbox" : "Agents");
  if (!help)
    action(
      section,
      "Meet in the hall",
      () => frontDesk.book("hall"),
      "hall-booking",
    );
  const rows = new Map();
  const empty = append(
    "p",
    help ? "All caught up!" : "Waiting for an agent to check in.",
  );
  const finder = !help && (PIPSHIFT_MOBILE || matchMedia("(pointer: coarse), (max-width: 740px)").matches);
  if (finder) append("p", "Tap a face to follow an agent.");
  const body = append("div", "");
  const arrange = projectDirectory(body, (team) => {
    focusProject(team);
    modal.close();
  });
  refresh = () => {
    const visible = agents.filter(
      (a) => !help || a.question || completions.pending(a),
    );
    empty.hidden = visible.length > 0;
    for (const [id, row] of rows) {
      if (!visible.some((a) => a.id === id)) {
        row.remove();
        rows.delete(id);
      }
    }
    for (const a of visible) {
      let row = rows.get(a.id);
      if (!row) {
        const open = () => {
          const index = agents.findIndex(item => item.id === a.id);
          if (index >= 0) (help ? detail : inspectAgent)(index);
        };
        row = append(finder ? "div" : "button", "", body);
        const entry = finder ? append("button", "", row) : row;
        entry.className = "row";
        entry.innerHTML = "<i></i><span><b></b><small></small></span>";
        if (finder) {
          row.className = "agent-finder";
          const face = document.createElement("canvas");
          face.width = face.height = 64;
          entry.prepend(face);
          entry.onclick = () => {
            focusAgent(a.id);
            modal.close();
          };
          action(row, "", open, "open-agent");
        } else {
          entry.onclick = open;
          entry.querySelector("i").after(harnessIcon(a.harness || a.name));
          append("small", "", entry);
        }
        rows.set(a.id, row);
      }
      if (finder) {
        queueFace(row.querySelector("canvas"), a, look(a));
        const open = row.querySelector(".open-agent");
        open.textContent = completions.pending(a) ? "Review" : a.question ? "Reply" : "Chat";
        open.setAttribute("aria-label", open.textContent + " · " + a.name);
      }
      row.querySelector("i").dataset.state = a.state;
      row.querySelector("b").textContent =
        (a.parentId != null
          ? "↳ " + agents.find((m) => m.id === a.parentId)?.name + " / "
          : "") +
        a.name +
        " · " +
        (completions.pending(a)
          ? "Task finished"
          : help
            ? a.question
            : a.state);
      const task = row.querySelector("span small");
      task.className = "agent-task";
      task.textContent = help ? "" : a.task;
      if (!finder) row.querySelector(":scope > small").textContent = completions.pending(a)
        ? "Review ›"
        : help
          ? "Reply ›"
          : percent(a);
    }
    if (!help) arrange(agents, rows);
  };
  refresh();
}
$("#agents").onclick = () => list(false);
$("#inbox").onclick = () => list(true);
// This stays open beside the live scene. Keep the same card in view if a
// new update arrives while the user is reading further down the stack.
function renderActivity() {
  const cards = $(".activity-cards");
  const old = cards.firstElementChild;
  if (old?.entry === logs[0] && old) return;
  const offset = cards.scrollTop;
  const fragment = document.createDocumentFragment();
  if (!logs.length) append("p", "No activity yet.", fragment);
  for (const item of logs) {
    if (old?.entry === item) break;
    const card = append("article", "", fragment);
    card.entry = item;
    const split = item.msg.indexOf(" · ");
    const who = split < 0 ? "Office" : item.msg.slice(0, split);
    const heading = append("div", "", card);
    const agent = agents.find((a) => a.name === who);
    if (agent) heading.append(harnessIcon(agent.harness || who));
    append("b", who, heading);
    append("time", item.time, heading);
    append("p", split < 0 ? item.msg : item.msg.slice(split + 3), card);
  }
  if (!old?.entry || !logs.includes(old.entry)) cards.replaceChildren(fragment);
  else {
    const top = old.offsetTop;
    cards.prepend(fragment);
    if (offset > 0) cards.scrollTop = offset + old.offsetTop - top;
    while (cards.children.length > logs.length) cards.lastElementChild.remove();
  }
}
function showActivity(open) {
  $("#activity-drawer").hidden = !open;
  $("#activity").setAttribute("aria-expanded", String(open));
  if (open) {
    renderActivity();
    $(".activity-cards").focus({ preventScroll: true });
  }
}
$("#activity").onclick = () => showActivity(true);
$("#activity-drawer button").onclick = () => {
  showActivity(false);
  $("#activity").focus();
};
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !$("#activity-drawer").hidden)
    $("#activity-drawer button").click();
});
function closet(a, initialLook = look(a)) {
  panel("Wardrobe");
  const draft = { ...initialLook };
  let angle = 0.3;
  const stage = append("div", "");
  stage.className = "fitting";
  const sample = append("canvas", "", stage);
  sample.width = sample.height = 152;
  sample.setAttribute("aria-label", a.name + " outfit preview");
  const turn = (dir) => {
    angle += (dir * Math.PI) / 4;
    tryOn(sample, a, draft, angle);
  };
  for (const k of [-1, 1]) {
    const button = action(stage, k === 1 ? "›" : "‹", () => turn(k));
    button.setAttribute("aria-label", k === 1 ? "Rotate right" : "Rotate left");
    if (k === -1) stage.prepend(button);
  }
  append(
    "small",
    a.name + (followsAgent(a) ? " · Agent chooses" : " · Your saved outfit"),
  );
  const selects = {};
  for (const [key, caption] of [
    ["outfit", "Clothes"],
    ["hat", "Headwear"],
    ["accessory", "Accessory"],
  ]) {
    const row = append("label", caption);
    row.className = "closet-row";
    const select = (selects[key] = append("select", "", row));
    select.name = key;
    for (const name of options[key]) select.add(new Option(name, name));
    select.onchange = () => {
      draft[key] = select.value;
      paint();
    };
  }
  const swatches = append("div", "");
  swatches.className = "swatches";
  for (const color of options.color) {
    const b = action(swatches, "", () => {
      draft.color = color;
      paint();
    });
    b.style.backgroundColor =
      "#" + fabrics[color].toString(16).padStart(6, "0");
    b.setAttribute("aria-label", color);
    b.title = color;
  }
  function paint() {
    for (const [key, select] of Object.entries(selects))
      select.value = draft[key];
    for (const b of swatches.children)
      b.setAttribute("aria-pressed", b.title === draft.color);
    tryOn(sample, a, draft, angle);
  }
  const actions = append("div", "");
  actions.className = "agent-actions";
  action(actions, "Reset", () => {
    Object.assign(draft, outfit());
    paint();
  });
  action(
    actions,
    "Wear it",
    () => {
      const saved = wear(a, draft);
      modal.close();
      pat(a);
      notify(saved ? "Outfit saved" : "Outfit applied for this tab only");
    },
    "primary",
  );
  if (!followsAgent(a)) {
    action(
      section,
      "Let agent choose again",
      () => {
        const saved = wear(a, null);
        modal.close();
        notify(
          saved
            ? "Following the agent’s outfit choices"
            : "Following agent choices for this tab",
        );
      },
      "auto-outfit",
    );
  }
  paint();
}

function detail(i) {
  const a = agents[i];
  if (!a) return list(false);
  panel(a.name, '<small></small><p></p><progress max="100"></progress>');
  inspector(a, "Details");
  if (a.managed && live?.local && a.harness === "OpenCode" && a.launchMode === "chat" && !a.projectFolder)
    action(section, "Reuse task in Build project", () => {
      panel("Start a harness");
      studioForm(null, a);
    });
  const tools = append("div", "");
  tools.className = "agent-actions";
  if (a.parentId == null && (!live || live.local))
    action(tools, "Project", () => assignRoom(a));
  if (writable(a)) action(tools, "Message", () => chat(a.id), "message-agent");
  else if (a.detected && live?.local)
    action(tools, "New chat", () => $("#create").click());
  action(
    tools,
    "Pet",
    () => {
      modal.close();
      petAgent(a);
    },
    "pet-agent",
  );
  action(
    tools,
    "Outfit",
    () => closet(agents.find((b) => b.id === a.id) || a),
    "edit-outfit",
  );
  const screen = append("pre", "");
  screen.className = "desk-terminal";
  screen.setAttribute("aria-label", "Terminal preview");
  const outfitInfo = append("small", "");
  const deskInfo = append("p", "");
  const team = append("div", "");
  const managed = a.managed && !a.closed && (!live || live.local);
  const ack = append("button", "Acknowledge", section);
  ack.className = "primary acknowledge";
  ack.onclick = () => acknowledge(a);
  const past = append("details", "");
  past.hidden = true;
  let toggle;
  const update = () => {
    i = agents.findIndex((b) => b.id === a.id);
    const current = agents[i];
    if (!current || current.id !== a.id) return list(false);
    ack.hidden = !completions.pending(current);
    ack.textContent = current.closed
      ? "Acknowledge & say goodbye"
      : "Acknowledge";
    if (
      a.closed !== current.closed ||
      a.question !== current.question ||
      a.requestId !== current.requestId
    )
      return detail(i);
    const relatives = agents.filter(
      (b) => b.parentId === a.id || b.id === a.parentId,
    );
    team.replaceChildren();
    if (relatives.length)
      append(
        "small",
        a.parentId == null ? "Subagents" : "Project manager",
        team,
      );
    for (const b of relatives) {
      const btn = append(
        "button",
        b.name + " · " + (b.question || b.state),
        team,
      );
      btn.prepend(harnessIcon(b.harness || b.name));
      btn.className = "row";
      btn.onclick = () => detail(agents.indexOf(b));
    }
    const peer = agents.find(
      (b) => b.id === current.talkingTo || b.talkingTo === current.id,
    );
    $("section small").textContent = [
      current.meeting
        ? "Group discussion"
        : peer
          ? "Chatting with " + peer.name
          : current.state,
      percent(current),
      current.model,
      current.detected
        ? "Local · read only"
        : live
          ? "Connected office"
          : "Demo",
    ]
      .filter(Boolean)
      .join(" · ");
    $("section p").textContent = current.task;
    screen.textContent = monitorText(current.terminal);
    screen.hidden = !screen.textContent;
    if (managed) {
      toggle(current);
      const previous = current.history.slice(
        0,
        current.output ? -1 : undefined,
      );
      if (
        previous.length &&
        past.childElementCount !== 1 + 2 * previous.length
      ) {
        past.replaceChildren();
        append("summary", "Earlier turns · " + previous.length, past);
        for (const turn of previous) {
          append("p", turn.prompt, past);
          append("p", turn.answer, past);
        }
        past.hidden = false;
      }
    }
    const wearing = look(current);
    outfitInfo.textContent = [
      followsAgent(current)
        ? current.look
          ? "Agent’s pick"
          : "Default outfit"
        : "Your pick",
      wearing.outfit === "Original"
        ? "Original"
        : wearing.color + " " + wearing.outfit,
      wearing.hat,
      wearing.accessory,
    ]
      .filter((part) => part !== "None")
      .join(" · ");
    const style = styleFor(current);
    deskInfo.hidden = current.parentId != null;
    deskInfo.textContent = [
      style.color + " cubicle",
      style.mug + " mug",
      style.item === "none" ? "" : style.item,
    ]
      .filter(Boolean)
      .join(" · ");
    if (current.host != null)
      deskInfo.textContent +=
        " — review led by " +
        (agents.find((b) => b.id === current.host)?.name || "teammate");
    $("progress").hidden = current.progress == null;
    $("progress").value = current.progress ?? 0;
    for (const key of ["output", "summary"]) {
      const block = $("." + key);
      const value =
        (key === "output" && managed && current.failure) || current[key];
      block.hidden = !value;
      block.textContent = value || "";
    }
  };
  const summary = append("p", "");
  summary.className = "summary";
  const output = append("p", "");
  output.className = "output";
  tools.before(summary, output);
  section.append(ack);
  if (managed) toggle = studioForm(a);
  // Scroll the result independently. Keep acknowledgment out of the text
  // scroller, including when a live desk finishes with Details open.
  const content = append("div", "");
  content.className = "detail-content";
  const tabs = section.querySelector(".inspector-tabs");
  while (tabs.nextElementSibling !== content)
    content.append(tabs.nextElementSibling);
  section.append(ack);
  update();
  refresh = update;
  if (a.answer) append("p", "Your reply · " + a.answer);
  if (!a.question) return;
  replyForm(a);
}
function replyForm(a) {
  const form = append("form", "");
  append("p", a.question, form);
  const input = append("textarea", "", form);
  input.placeholder = "Type your reply…";
  input.setAttribute("aria-label", "Reply");
  input.maxLength = 1500;
  record(input, form);
  input.required = true;
  input.focus();
  const submit = append("button", "Send reply", form);
  submit.className = "primary";
  const error = append("p", "", form);
  error.role = "alert";
  form.onsubmit = async (e) => {
    e.preventDefault();
    const answer = input.value.trim();
    if (input.readOnly || !answer || submit.disabled) return;
    submit.disabled = true;
    const link = live;
    try {
      if (link) {
        await api(link, "reply", { id: a.id, requestId: a.requestId, answer });
        if (live !== link) return;
      } else {
        a.answer = answer;
        a.output = "Got it, thanks!";
        delete a.question;
        a.state = "thinking";
        a.progress = Math.min(100, a.progress + 5);
      }
      log("You answered " + a.name + " · " + answer);
      if (form.isConnected) modal.close();
      beep();
      notify("Reply sent to " + a.name);
      if (link) poll(link);
      else sync();
    } catch (err) {
      error.textContent = "Reply failed. " + err.message;
      submit.disabled = false;
    }
  };
}
function roomChoices(onChange) {
  const choices = append("div", "");
  choices.className = "designs";
  function highlight() {
    for (const button of choices.children)
      button.setAttribute(
        "aria-pressed",
        String(button.dataset.design === currentDesign()),
      );
  }
  for (const [id, design] of Object.entries(designs)) {
    const button = action(choices, design.name, () => {
      button.focus();
      changeDesign(id);
      highlight();
      onChange(saveDesign(id));
    });
    button.dataset.design = id;
    button.insertAdjacentHTML("afterbegin", icon(id));
  }
  highlight();
  return choices;
}
function chooseDesign() {
  panel("Office design");
  modal.classList.add("design-picker");
  const choices = roomChoices((saved) => {
    $("h2").textContent = saved
      ? "Office design"
      : "Office design · This visit only";
  });
  const group = append("fieldset", "");
  group.className = "upgrades";
  append(
    "legend",
    live?.hasUpgrades && !live.local
      ? "Office upgrades · managed on host"
      : "Office upgrades",
    group,
  );
  for (const [key, title] of Object.entries(amenities)) {
    const label = append("label", "", group);
    const input = append("input", "", label);
    input.type = "checkbox";
    input.name = key;
    input.checked = upgrades[key];
    label.append(title);
    const link = live;
    input.disabled =
      !!(link?.hasUpgrades && !link.local) ||
      (key === "extraRooms" && !upgrades.conference);
    input.onchange = async () => {
      group.disabled = true;
      try {
        const change = { [key]: input.checked };
        if (link?.local) {
          const result = await api(link, "actions", {
            action: "upgrades",
            upgrades: change,
          });
          if (live !== link) return;
          setUpgrades(result.upgrades);
          await poll(link);
        } else {
          setUpgrades({ ...upgrades, ...change });
          if (!saveUpgrades(upgrades)) notify("Saved for this visit only.");
          if (!live) {
            for (const a of agents) {
              if (
                a.venue &&
                a.venue !== "hall" &&
                (!upgrades.conference ||
                  (!upgrades.extraRooms && a.venue !== "a"))
              ) {
                delete a.meeting;
                delete a.venue;
                delete a.host;
              }
              if (!upgrades.kitchen) delete a.outing;
            }
          }
          sync();
        }
      } catch (error) {
        notify(error.message);
      } finally {
        for (const box of group.querySelectorAll("input")) {
          box.checked = upgrades[box.name];
          box.disabled = box.name === "extraRooms" && !upgrades.conference;
        }
        group.disabled = false;
      }
    };
  }
  choices.querySelector('[aria-pressed="true"]').focus();
}
$("#design").onclick = chooseDesign;
function completeTour() {
  finishSetup();
  if (!firstTour) return;
  firstTour = false;
  if (live && !live.loaded) live.firstWalk = true;
  openOffice(agents, reduce);
}
function setupTour() {
  stopLoops();
  startGuide({
    panel,
    append,
    action,
    section,
    link: live,
    roomChoices,
    onFinish: completeTour,
  });
}
const frontDesk = reception({
  harnessIcon,
  upgrades,
  panel,
  append,
  action,
  section,
  list,
  bulletin,
  poll,
  roster: () => agents,
  connection: () => live,
  clock: () => elapsed,
  close: () => modal.close(),
  resume: () => {
    paused = false;
  },
  watch: (fn) => {
    refresh = fn;
    fn();
  },
});
function assignRoom(agent) {
  const link = live;
  panel("Project · " + agent.name);
  projectPicker({
    agent,
    agents,
    link,
    section,
    append,
    action,
    done: async () => {
      if (link) await poll(link);
      else sync();
      if (link === live) list(false);
    },
  });
}
$("#reception").onclick = () => activate("Reception");
const updateSettings = preview
  ? null
  : installUpdates({ version, mobile: PIPSHIFT_MOBILE, append, action });
window.addEventListener("pipshift-check-updates", () => {
  if (modal.open && !$(".releaseSettings"))
    return notify("Close the current panel to check for updates.");
  if (!modal.open) $("#settings").click();
  $(".releaseSettings button")?.click();
});
$("#settings").onclick = () => {
  panel(
    "Settings",
    '<label><input id="motion" type="checkbox">Reduce motion</label><br><label><input id="audio" type="checkbox">Sound effects</label><br><label id="pauseRow"><input id="pause" type="checkbox">Pause demo</label><p>Use ← and → to turn the camera, ↑ for north and ↓ for south. The film button follows working agents. Press Esc to stop. Hold Shift with the arrows or drag to pan. Scroll or use + and − to zoom. Select a coworker to message them or change their outfit. Press and hold a robot to pet it.</p><p>🟢 Working　🟣 Thinking<br>🟡 Active · no specific action reported<br>🔴 Needs help　🔵 Done</p><a href="https://github.com/gabecodez/pipshift" target="_blank" rel="noopener">Source &amp; setup on GitHub ↗</a>',
  );
  const design = action(
    section,
    "Office design & upgrades · " + designs[currentDesign()].name,
    chooseDesign,
    "row",
  );
  design.insertAdjacentHTML("afterbegin", icon("design"));
  $("h2").after(design);
  const items = append("details", "");
  append("summary", "Explore office items", items);
  const controls = append("div", "", items);
  controls.className = "item-actions";
  action(controls, "Bulletin board", bulletin);
  for (const name of officeItems)
    action(controls, name, () => {
      modal.close();
      activate(name);
    });
  design.after(items);
  if (updateSettings) items.after(updateSettings(section));
  items.after(action(section, "Report a bug", () => reportBug({
    panel, section, append, action, version, mobile: PIPSHIFT_MOBILE,
    back: () => $("#settings").click(),
  }), "row"));
  design.before(action(section, "Replay setup guide", setupTour, "row"));
  $("#motion").checked = reduce;
  $("#motion").onchange = (e) => {
    reduce = e.target.checked;
    document.body.classList.toggle("still", reduce);
  };
  $("#audio").checked = audioEnabled();
  $("#audio").onchange = () => $("#sound").click();
  $("#pauseRow").hidden = !!live;
  $("#pause").checked = paused;
  $("#pause").onchange = (e) => (paused = e.target.checked);
};
function receive(next, walkIn = false) {
  next = completions.retain(agents, next);
  if (JSON.stringify(next) === JSON.stringify(agents)) return;
  noticeTools(agents, next);
  const { departures, arrivals, updates } = rosterChanges(agents, next);
  for (const { agent } of departures) {
    drafts.delete(agent.id);
    const parent = agents.find(a => a.id === agent.parentId);
    log(parent ? agent.name + " returned to " + parent.name + "." : agent.name + " left the office.");
  }
  if (departures.length) leave(departures);
  if (walkIn) enter(arrivals);
  for (const { agent: a, question } of updates) {
    if (question) callForHelp(a.id);
    log(a.name + " · " + speech(a) + (a.talkingTo ? " → " + a.talkingTo : ""));
  }
  agents = next;
  sync();
  refresh?.();
}
// An action can force a poll while a scheduled one is in flight. Only the
// latest request for the current connection may update the visible office.
async function poll(link) {
  const seq = ++link.seq;
  link.pending = true;
  const started = performance.now();
  try {
    const next = await api(link, "agents");
    if (link !== live || link.seq !== seq) return;
    link.status = link.local ? "Local office" : "Live office";
    link.checked = Date.now();
    link.latency = Math.round(performance.now() - started);
    link.error = "";
    link.hasUpgrades = !!next.upgrades;
    if (next.upgrades) setUpgrades(next.upgrades);
    updateBoard(next.notes, !!link.loaded);
    const walkIn = link.loaded || link.firstWalk;
    link.loaded = true;
    receive(next.roster, walkIn);
  } catch (e) {
    if (link !== live || link.seq !== seq) return;
    link.status = "Offline";
    link.error =
      e.name === "TimeoutError"
        ? "Office reply timed out."
        : e instanceof TypeError
          ? "Could not reach the bridge."
          : e.message;
  }
  link.pending = false;
  sync();
  if (
    $(".briefing") ||
    $(".desk-health") ||
    modal.classList.contains("dialogue")
  )
    refresh?.();
}
setInterval(() => {
  if (PIPSHIFT_MOBILE && document.hidden) return;
  if (live && !live.pending) poll(live);
}, 2500);
$("#connect").onclick = () => {
  if (live) {
    panel(
      live.status,
      '<p></p><small></small><button class="primary">Return to demo</button>',
    );
    $("section p").textContent = live.local
      ? "Watching supported local harnesses. Detected sessions are read only."
      : live.url;
    $("section small").textContent =
      live.status === "Offline"
        ? live.error + " Showing last known data. Retrying…"
        : "Updates every 2.5 seconds.";
    const connection = live;
    action(section, "Check connection", async () => {
      await poll(connection);
      if (live === connection && modal.open && !refresh) $("#connect").click();
    });
    $("section button").onclick = () => {
      demo();
      modal.close();
    };
    return;
  }
  panel(
    "Connect agents",
    '<p>Run python3 bridge.py serve and open the local office to detect active local harnesses. Or connect here with your bridge token.</p><form><label>Bridge URL<input required type="url" value="http://127.0.0.1:8765"></label><label>Bridge token<input type="password" required autocomplete="off" placeholder="Only use a Pipshift token"></label><button class="primary">Connect</button><p role="alert"></p></form><a href="https://github.com/gabecodez/pipshift#start-your-office" target="_blank" rel="noopener">Bridge setup ↗</a>',
  );
  const form = $("form"),
    submit = $("form button");
  if (PIPSHIFT_MOBILE) {
    $("section p").textContent =
      "Enter the HTTPS address of a trusted Pipshift bridge. Your token stays in memory until you disconnect or close the app.";
    form.elements[0].value = "";
    form.elements[0].placeholder = "https://office.example.com";
    form.elements[0].autocapitalize = "none";
    form.elements[0].spellcheck = false;
    $("section a").href =
      "https://github.com/gabecodez/pipshift#mobile-preview";
  }
  form.onsubmit = async (e) => {
    e.preventDefault();
    submit.disabled = true;
    try {
      const link = {
        url: bridgeURL(form.elements[0].value),
        token: form.elements[1].value,
        status: "Live office",
        seq: 0,
      };
      if (PIPSHIFT_MOBILE && !link.url.startsWith("https://"))
        throw new Error("Use an HTTPS bridge on your network.");
      const next = await api(link, "agents");
      if (!form.isConnected || !modal.open) return;
      if (PIPSHIFT_MOBILE) form.reset();
      modal.close();
      drafts.clear();
      live = link;
      clearActivity();
      agents = [];
      messages.clear();
      completions.clear();
      reset();
      paused = false;
      link.hasUpgrades = !!next.upgrades;
      setUpgrades(next.upgrades ?? savedUpgrades());
      updateBoard(next.notes, false);
      link.loaded = true;
      receive(next.roster);
      sync();
      if (!next.roster.length) notify("Connected! Waiting for agents.");
    } catch (err) {
      submit.disabled = false;
      $("form p")?.replaceChildren("Could not connect. " + err.message);
    }
  };
};

if (
  !preview &&
  location.search !== "?demo" &&
  location.origin === "http://127.0.0.1:8765"
) {
  live = { local: true, url: location.origin, status: "Local office", seq: 0 };
  agents = [];
  clearActivity();
  updateBoard([], false);
  sync();
  poll(live);
} else if (!preview) {
  // Landing-page links only open panels in the simulated office.
  const pi = agents.find((a) => a.name === "Pi");
  const style = location.hash.match(/^#wardrobe-(.+)$/)?.[1];
  if (location.hash === "#design") chooseDesign();
  else if (location.hash === "#talk") chat(pi.id);
  else if (style && Object.hasOwn(previewLooks, style))
    closet(pi, previewLooks[style]);
}

// Intentional deep links and embedded scenes must go straight to their content.
if (!preview && !modal.open && firstVisit()) {
  firstTour = true;
  setupTour();
}
