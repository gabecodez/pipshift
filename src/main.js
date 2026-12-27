import { monitorText } from "./monitor.mjs";
import { inProgress } from "./activity.mjs";
import {
  setOffice,
  look,
  wear,
  followsAgent,
  options,
  outfit,
  fabrics,
} from "./outfits.mjs";
import { boardNotes, demoNote } from "./notes.mjs";
import { designs, saveDesign } from "./interiors.mjs";
import {
  showPins,
  playItem,
  officeItems,
  pat,
  tryOn,
  changeDesign,
  currentDesign,
} from "./world";
import { Voice } from "./voice.mjs";
import { demoMind, demoStyle, styleFor } from "./choices.mjs";
import { updateMessage } from "./bubbles.mjs";
import { completions } from "./lifecycle.mjs";
import { previewLooks, showcase } from "./showcase.mjs";
import { draw, hit, reset, resize, leave, enter, preview } from "./world";
const $ = (s) => document.querySelector(s),
  canvas = $("#world"),
  modal = $("dialog"),
  section = $("section");
const icons = {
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
  fit: "M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6",
};
function icon(id) {
  return (
    '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="' +
    icons[id] +
    '" fill="' +
    ({
      board: "#ffdd76",
      design: "#ff9cae",
      studio: "#ffac8b",
      tea: "#9ade9b",
      arcade: "#d09aff",
      seaside: "#76d7ff",
      agents: "#9ce0cc",
      inbox: "#ff9cae",
      activity: "#c4affb",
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
  bubble.onpointerenter = () => tag.classList.add("reveal");
  bubble.onpointerleave = () => tag.classList.remove("reveal");
  tag.onclick = () => detail(i);
  bubble.onclick = () => {
    const a = agents[i];
    if (a && messages.get(a.id)?.direct && writable(a)) chat(a.id);
    else detail(i);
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
  const total = agents.filter((a) => a.parentId == null).length;
  while (labels.length < total) labels.push(makeLabel(labels.length));
  const present = new Set(agents.map((a) => a.id));
  for (const id of messages.keys()) if (!present.has(id)) messages.delete(id);
  labels.forEach(({ tag, bubble }, i) => {
    const a = agents[i]?.parentId == null ? agents[i] : null;
    tag.hidden = !a;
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
    if (bubble.title !== line || bubble.dataset.type !== (message.type || "")) {
      bubble.className = "bubble " + (message.type || "");
      bubble.dataset.type = message.type || "";
      bubble.title = line;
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
function demo() {
  live = null;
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
    summary: state === "thinking" ? demoLines[id][0] : undefined,
  }));
  logs = [];
  agents.push(
    {
      id: 4,
      parentId: 0,
      name: "Orca · 1",
      harness: "Orca",
      task: "Check the mobile layout",
      progress: 61,
      state: "working",
      output: "The buttons fit on a phone!",
    },
    {
      id: 5,
      parentId: 0,
      name: "Orca · 2",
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
  decide = demoMind(agents, log);
  agents.forEach((a) => log(a.name + " · " + (a.question || a.task)));
  sync();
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
}
demo();
function tick() {
  const n = Math.floor(elapsed);
  if (n === offset) return;
  offset = n;
  if (preview) {
    showcase(agents, n);
    sync();
    return;
  }
  decide(n);
  for (const a of agents)
    if (a.managed && a.due <= elapsed) {
      a.state = "done";
      a.output = a.environment
        ? "Demo · " +
          agents.filter((b) => b.parentId == null).length +
          " occupied cubicles, with snacks and water in the kitchen on the right."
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
        a.managed ||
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
    beep();
  }
  sync();
  refresh?.();
}
let last = 0;
let previewReady = false;
function signalPreview(message) {
  parent.postMessage(
    message,
    location.origin === "null" ? "*" : location.origin,
  );
}
if (preview) {
  agents[2].look = previewLooks.kitty;
  document.body.classList.add("preview");
  window.addEventListener("message", (event) => {
    if (event.source !== parent || typeof event.data?.playOffice !== "boolean")
      return;
    paused = !event.data.playOffice;
    document.body.classList.toggle("still", paused);
  });
  // A viewport resize clears WebGL, even if the visitor paused the preview.
  window.addEventListener("resize", () => {
    if (paused) draw(agents, elapsed, 0, labels, reduce, !live);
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
  if (preview && previewReady && paused) return;
  if (ms - last < (preview ? 49 : 33)) return;
  const dt = Math.min(0.1, (ms - last) / 1000);
  last = ms;
  if (!paused) {
    elapsed += dt;
    if (!live) tick();
  }
  draw(agents, elapsed, paused ? 0 : dt, labels, reduce, !live);
  if (preview && !previewReady) {
    previewReady = true;
    signalPreview("office-ready");
  }
}
requestAnimationFrame(frame);
let drag = null,
  press;
function activate(name) {
  playItem(name);
  if (name === "Clock")
    notify(
      new Date().toLocaleString([], {
        weekday: "long",
        hour: "numeric",
        minute: "2-digit",
      }),
    );
  beep();
}
function petAgent(a) {
  pat(a);
  beep();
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
          ? i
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
    canvas.style.cursor = a || typeof i === "string" ? "pointer" : "grab";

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
      else activate(i);
    } else if (i >= 0 && agents[i]) detail(i);
  }
  drag = null;
};
canvas.onwheel = (e) => {
  e.preventDefault();
  resize(e.deltaY > 0 ? 0.92 : 1.09);
};
$("#plus").onclick = () => resize(1.2);
$("#minus").onclick = () => resize(0.83333);
$("#fit").onclick = () => resize(0);
let audio,
  enabled = false;
function beep() {
  if (!enabled) return;
  const o = audio.createOscillator(),
    g = audio.createGain();
  o.type = "sine";
  o.frequency.value = 640;
  o.frequency.exponentialRampToValueAtTime(960, audio.currentTime + 0.075);
  g.gain.value = 0.065;
  g.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + 0.17);
  o.connect(g).connect(audio.destination);
  o.start();
  o.stop(audio.currentTime + 0.18);
}
$("#sound").onclick = () => {
  audio ??= new AudioContext();
  audio.resume();
  enabled = !enabled;
  $("#sound").innerHTML = icon(enabled ? "on" : "sound");
  $("#sound").title = enabled ? "Mute sounds" : "Enable sounds";
  $("#sound").setAttribute("aria-label", $("#sound").title);
  beep();
};
let timer, refresh;
function notify(msg) {
  clearTimeout(timer);
  $("#toast").textContent = msg;
  timer = setTimeout(() => ($("#toast").textContent = ""), 3600);
}
function panel(title, html = "") {
  modal.classList.remove("design-picker", "bulletin");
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
  modal.classList.remove("design-picker", "bulletin");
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
function record(input, parent, submit) {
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
function chat(id) {
  const link = live;
  const choices = agents.filter(writable);
  const a = choices.find((b) => b.id === id) || choices[0];
  panel("Talk to an agent");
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
  const picker = append("select", "");
  picker.setAttribute("aria-label", "Message recipient");
  function fill() {
    const options = agents.filter(writable);
    const current = options.findIndex((b) => b.id === a.id);
    picker.replaceChildren(
      ...options.map(
        (b) =>
          new Option(
            b.name + (b.parentId != null ? " · mini" : ""),
            String(b.id),
          ),
      ),
    );
    picker.selectedIndex = current;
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
  input.setAttribute("aria-label", "Message");
  const send = append("button", "Send", form);
  send.className = "primary";
  const pin = !link || a.managed ? pinChoice(section) : null;
  const error = append("small", "");
  error.role = "alert";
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
      const result = link
        ? await api(link, a.managed ? "prompt" : "message", {
            id: a.id,
            prompt,
            ...(pin?.checked ? { pin: true } : {}),
          })
        : demoChat(current(), prompt, pin?.checked);
      if (pin) pin.checked = false;
      if (link === live && link) await poll(link);
      if (!available()) return;
      if (!spoken) input.value = "";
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
  const controls = record(input, section, (text) => post(text, true));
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
      if (input.isConnected && modal.open) chat();
      return;
    }
    const list = agents.filter(writable);
    if (
      picker.options.length !== list.length ||
      Array.from(picker.options).some((o, i) => o.value !== String(list[i]?.id))
    )
      fill();
    const turns = conversation(b);
    const key = JSON.stringify([turns, b.failure]);
    if (previous !== key) {
      previous = key;
      history.replaceChildren();
      if (!turns.length) append("p", "Say hello to " + b.name + "!", history);
      for (const turn of turns) {
        append("p", turn.prompt, history).className = "mine";
        append("p", turn.answer || "Waiting for " + b.name + "…", history);
      }
      if (b.failure) append("p", b.failure, history);
      history.scrollTop = history.scrollHeight;
    }
    const locked = posting || busy(b);
    if (pin) pin.disabled = locked;
    controls(locked);
    send.disabled = locked || input.readOnly;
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
function demoTurn(id, harness, prompt, environment, pin, personalize) {
  let a = agents.find((b) => b.id === id);
  if (!a) {
    a = {
      id: "sample-" + ++sampleId,
      name: harness + " " + sampleId,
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
function studioForm(a) {
  const form = append("form", "");
  form.className = "composer";
  const link = live;
  let select;
  if (!a) {
    const label = append("label", "Harness", form);
    select = append("select", "", label);
    select.name = "harness";
    select.disabled = true;
  }
  const label = append("label", a ? "Follow-up prompt" : "First prompt", form);
  const input = append("textarea", "", label);
  input.placeholder = a
    ? "Ask another question…"
    : "Suggest three names for a tiny moon base.";
  input.rows = 3;
  input.required = true;
  input.maxLength = 4000;
  record(input, form);
  const note = append(
    "small",
    link
      ? "Uses your local CLI and its configured provider. Usage may cost money. Chat only, with tools disabled by request."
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
  if (!a) {
    const fill = ({ tools }) => {
      if (!tools.length) {
        error.textContent =
          "Install Pi, OpenCode or Claude Code on your PATH and restart the bridge.";
        return;
      }
      for (const tool of tools) select.add(new Option(tool, tool));
      ready = true;
      select.disabled = false;
      toggle();
    };
    if (!link) fill({ tools: ["OpenCode", "Pi", "Claude Code"] });
    else
      api(link, "tools", {})
        .then(fill)
        .catch(() => {
          error.textContent =
            "Start the local bridge with python3 bridge.py serve --launch to enable creation.";
        });
    input.focus();
  }
  form.onsubmit = async (e) => {
    e.preventDefault();
    const prompt =
      input.value.trim() ||
      (!a ? "Say hello and tell me you are ready in one short sentence." : "");
    if (input.readOnly || submit.disabled || !prompt) return;
    pending = true;
    toggle(a);
    try {
      if (link) {
        await api(link, a ? "prompt" : "create", {
          ...(a ? { id: a.id } : { harness: select.value }),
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
    append("p", "Create agents from your local office.");
    const open = append("a", "Open local office ↗");
    open.href = "http://127.0.0.1:8765/";
    return;
  }
  studioForm();
};

function list(help) {
  panel(help ? "Inbox" : "Agents");
  const rows = new Map();
  const empty = append(
    "p",
    help ? "All caught up!" : "Waiting for an agent to check in.",
  );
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
        row = append("button", "");
        row.className = "row";
        row.innerHTML = "<i></i><span></span><small></small>";
        row.onclick = () =>
          detail(agents.findIndex((item) => item.id === a.id));
        rows.set(a.id, row);
      }
      row.querySelector("i").dataset.state = a.state;
      row.querySelector("span").textContent =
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
      row.querySelector("small").textContent = completions.pending(a)
        ? "Review ›"
        : help
          ? "Reply ›"
          : percent(a);
    }
  };
  refresh();
}
$("#agents").onclick = () => list(false);
$("#inbox").onclick = () => list(true);
$("#activity").onclick = () => {
  panel("Activity");
  if (!logs.length) append("p", "No activity yet.");
  logs.forEach((item) => {
    append("small", item.time);
    append("p", item.msg);
  });
};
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
  const tools = append("div", "");
  tools.className = "agent-actions";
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
  ack.onclick = () => {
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
  };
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
  append("p", "").className = "summary";
  append("p", "").className = "output";
  section.append(ack);
  if (managed) toggle = studioForm(a);
  update();
  refresh = update;
  if (a.answer) append("p", "Your reply · " + a.answer);
  if (!a.question) return;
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
function chooseDesign() {
  panel("Office design");
  modal.classList.add("design-picker");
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
      $("h2").textContent = saveDesign(id)
        ? "Office design"
        : "Office design · This visit only";
    });
    button.dataset.design = id;
    button.insertAdjacentHTML("afterbegin", icon(id));
  }
  highlight();
  choices.querySelector('[aria-pressed="true"]').focus();
}
$("#design").onclick = chooseDesign;
$("#settings").onclick = () => {
  panel(
    "Settings",
    '<label><input id="motion" type="checkbox">Reduce motion</label><br><label><input id="audio" type="checkbox">Sound effects</label><br><label id="pauseRow"><input id="pause" type="checkbox">Pause demo</label><p>Drag to pan. Scroll or use + and − to zoom. Select a coworker to message them or change their outfit. Press and hold a robot to pet it.</p><p>🟢 Working　🟣 Thinking<br>🟡 Active · no specific action reported<br>🔴 Needs help　🔵 Done</p><a href="https://github.com/gabecodez/pipshift" target="_blank" rel="noopener">Source &amp; setup on GitHub ↗</a>',
  );
  const design = action(
    section,
    "Office design · " + designs[currentDesign()].name,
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
  $("#motion").checked = reduce;
  $("#motion").onchange = (e) => {
    reduce = e.target.checked;
    document.body.classList.toggle("still", reduce);
  };
  $("#audio").checked = enabled;
  $("#audio").onchange = () => $("#sound").click();
  $("#pauseRow").hidden = !!live;
  $("#pause").checked = paused;
  $("#pause").onchange = (e) => (paused = e.target.checked);
};
async function api(link, path, data) {
  const res = await fetch(link.url + "/" + path, {
    method: data ? "POST" : "GET",
    cache: "no-store",
    credentials: "omit",
    redirect: "error",
    headers: {
      ...(link.local
        ? { "X-Pipshift": "local" }
        : { Authorization: "Bearer " + link.token }),
      "Content-Type": "application/json",
    },
    body: data ? JSON.stringify(data) : undefined,
    signal: AbortSignal.timeout(7000),
  });
  if (!res.ok && link.local && data && path !== "reply") {
    const info = await res.json().catch(() => ({}));
    throw Error(info.error || "Local bridge unavailable.");
  }
  if (!res.ok)
    throw Error(
      res.status === 401
        ? "Check your token."
        : res.status === 409
          ? "This request has changed."
          : "Bridge error " + res.status,
    );
  const json = await res.json();
  if (data) return json;
  if (
    !Array.isArray(json.agents) ||
    new Set(json.agents.map((a) => a?.id)).size !== json.agents.length ||
    json.agents.some(
      (a) =>
        a?.parentId != null &&
        !json.agents.some((b) => b?.id === a.parentId && b.parentId == null),
    ) ||
    json.agents.some(
      (a) =>
        !a ||
        !["id", "name", "task", "state"].every(
          (k) => typeof a[k] === "string" && a[k],
        ) ||
        !["active", "working", "thinking", "help", "done", "idle"].includes(
          a.state,
        ) ||
        (a.outing != null &&
          (!["water", "snack"].includes(a.outing.kind) ||
            typeof a.outing.id !== "string")) ||
        (a.desk != null &&
          ["color", "item", "mug"].some(
            (k) => a.desk[k] != null && typeof a.desk[k] !== "string",
          )) ||
        (a.terminal != null &&
          (typeof a.terminal !== "object" ||
            ["input", "output"].some(
              (k) => a.terminal[k] != null && typeof a.terminal[k] !== "string",
            ) ||
            (a.terminal.exitCode != null &&
              !Number.isInteger(a.terminal.exitCode)))) ||
        (a.messages === true &&
          a.conversation != null &&
          (!Array.isArray(a.conversation) ||
            a.conversation.some(
              (t) =>
                typeof t?.prompt !== "string" ||
                typeof t.messageId !== "string" ||
                (t.answer != null && typeof t.answer !== "string"),
            ))) ||
        (a.progress !== null && !Number.isFinite(a.progress)) ||
        ["output", "summary", "question"].some(
          (k) => a[k] != null && typeof a[k] !== "string",
        ) ||
        a.progress < 0 ||
        a.progress > 100 ||
        (a.state === "help" && (!a.question || !a.requestId)),
    )
  )
    throw Error("Unexpected bridge response.");
  const roster = json.agents.sort(
    (a, b) => Number(a.parentId != null) - Number(b.parentId != null),
  );
  return { roster, notes: boardNotes(json.notes) };
}
function receive(next) {
  next = completions.retain(agents, next);
  if (JSON.stringify(next) === JSON.stringify(agents)) return;
  const gone = [];
  agents.forEach((a, i) => {
    // A process placeholder becomes a detected session without walking out.
    if (
      a.presenceOnly &&
      next.some((b) => b.detected && b.harness === a.harness)
    )
      return;
    if (!next.some((b) => b.id === a.id)) {
      gone.push({ i, agent: a, mini: a.parentId != null });
      log(a.name + " left the office.");
    }
  });
  if (gone.length) leave(gone);
  enter(
    next.filter(
      (a) =>
        a.parentId == null &&
        !agents.some(
          (b) => b.id === a.id || (b.presenceOnly && b.harness === a.harness),
        ),
    ),
  );
  next.forEach((a) => {
    const prev = agents.find((b) => b.id === a.id);
    if (a.question && a.requestId !== prev?.requestId) beep();
    if (
      JSON.stringify({ ...prev, terminal: undefined }) !==
      JSON.stringify({ ...a, terminal: undefined })
    )
      log(
        a.name + " · " + speech(a) + (a.talkingTo ? " → " + a.talkingTo : ""),
      );
  });
  agents = next;
  sync();
  refresh?.();
}
async function poll(link) {
  const seq = ++link.seq;
  link.pending = true;
  try {
    const next = await api(link, "agents");
    if (link !== live || link.seq !== seq) return;
    link.status = link.local ? "Local office" : "Live office";
    updateBoard(next.notes, !!link.loaded);
    link.loaded = true;
    receive(next.roster);
  } catch {
    if (link !== live || link.seq !== seq) return;
    link.status = "Offline";
  }
  link.pending = false;
  sync();
}
setInterval(() => {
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
        ? "Showing last known data. Retrying…"
        : "Updates every 2.5 seconds.";
    $("section button").onclick = () => {
      demo();
      modal.close();
    };
    return;
  }
  panel(
    "Connect agents",
    '<p>Run python3 bridge.py serve and open the local office to detect active local harnesses. Or connect here with your bridge token.</p><form><label>Bridge URL<input required type="url" value="http://127.0.0.1:8765"></label><label>Bridge token<input type="password" required autocomplete="off" placeholder="Only use a Pipshift token"></label><button class="primary">Connect</button><p role="alert"></p></form><a href="https://github.com/gabecodez/pipshift#live-agents" target="_blank" rel="noopener">Bridge setup ↗</a>',
  );
  const form = $("form"),
    submit = $("form button");
  form.onsubmit = async (e) => {
    e.preventDefault();
    submit.disabled = true;
    try {
      const url = new URL(form.elements[0].value);
      if (
        url.search ||
        url.hash ||
        url.username ||
        url.password ||
        !(
          url.protocol === "https:" ||
          (url.protocol === "http:" &&
            ["127.0.0.1", "localhost", "[::1]"].includes(url.hostname))
        )
      )
        throw Error("Use HTTPS or a loopback URL.");
      const link = {
        url: url.href.replace(/\/+$/, ""),
        token: form.elements[1].value,
        status: "Live office",
        seq: 0,
      };
      const next = await api(link, "agents");
      if (!form.isConnected || !modal.open) return;
      modal.close();
      live = link;
      logs = [];
      agents = [];
      messages.clear();
      completions.clear();
      reset();
      paused = false;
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

if (!preview && location.origin === "http://127.0.0.1:8765") {
  live = { local: true, url: location.origin, status: "Local office", seq: 0 };
  agents = [];
  logs = [];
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
