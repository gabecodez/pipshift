import { draw, hit, reset, resize } from "./world";
const $ = (s) => document.querySelector(s),
  sky = $("#sky"),
  canvas = $("#world"),
  modal = $("dialog"),
  section = $("section");
function backdrop() {
  const w = (sky.width = Math.ceil(innerWidth / 4)),
    h = (sky.height = Math.ceil(innerHeight / 4));
  const ctx = sky.getContext("2d");
  let seed = 129;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < (w * h) / 650; i++) {
    const x = Math.floor(rnd() * w),
      y = Math.floor(rnd() * h);
    ctx.fillStyle = i % 3 ? "#ffffff98" : "#fff2af";
    ctx.fillRect(x, y, 1, 1);
    if (i % 3 === 0) {
      ctx.fillRect(x - 1, y, 3, 1);
      ctx.fillRect(x, y - 2, 1, 5);
    }
  }
  function cloud(x, y, s) {
    ctx.save();
    ctx.translate(Math.round(x), Math.round(y));
    ctx.scale(s, s);
    for (const [dy, c] of [
      [3, "#dfcdff"],
      [1, "#ffe6f4"],
      [0, "#fff4f4"],
    ]) {
      ctx.fillStyle = c;
      for (const [a, b, d] of [
        [-22, 2, 43],
        [-19, 4, 38],
        [-16, 6, 29],
        [-11, 9, 21],
        [-8, 12, 16],
        [-5, 14, 10],
        [11, 7, 5],
      ])
        ctx.fillRect(a, dy - b, d, b);
    }
    ctx.restore();
  }
  ctx.globalAlpha = 0.68;
  for (const [x, y, s] of [
    [0.035, 0.29, 2],
    [0.235, 0.18, 0.7],
    [0.83, 0.22, 0.85],
    [0.99, 0.39, 1.7],
    [0.08, 0.74, 1.3],
    [0.91, 0.81, 1.6],
    [0.02, 0.96, 2],
    [0.27, 1.06, 2],
    [0.8, 1.09, 2],
    [1, 1, 2],
  ])
    cloud(x * w, y * h, s * Math.min(1, w / 280));
}
backdrop();
window.addEventListener("resize", backdrop);
const icons = {
  agents: "M3 7h3V4h3v3h5V4h3v3h3v12H3z M7 12v2m8-2v2m-5 2h2",
  inbox: "M2 5h19v14H2z M2 6l9.5 7L21 6",
  activity: "M3 3h17v18H3z M7 8h9m-9 4h9m-9 4h5",
  settings:
    "M10 2h4v3l2 1 3-1 2 4-2 2v2l2 2-2 4-3-1-2 1v3h-4v-3l-2-1-3 1-2-4 2-2v-2L3 9l2-4 3 1 2-1z M9 10h6v5H9z",
  sound: "M3 9h4l5-5v16l-5-5H3z M16 10l5 5m0-5-5 5",
  on: "M3 9h4l5-5v16l-5-5H3z M16 9q3 3 0 6m3-9q6 6 0 12",
  fit: "M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6",
};
function icon(id) {
  return (
    '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="' +
    icons[id] +
    '" fill="' +
    ({ agents: "#9ce0cc", inbox: "#ff9cae", activity: "#c4affb" }[id] ||
      "none") +
    '" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round"/></svg>'
  );
}
for (const id of Object.keys(icons))
  if ($("#" + id)) $("#" + id).insertAdjacentHTML("afterbegin", icon(id));
const initial = [
  ["Pip", "Build the landing page", 68, "working"],
  [
    "Mochi",
    "Choose a launch illustration",
    42,
    "help",
    "Should I draw a sunrise or a starry sky for the welcome screen?",
  ],
  ["Bean", "Plan the next release", 24, "thinking"],
  ["Sprout", "Run the browser tests", 83, "working"],
];
let agents = [],
  logs = [],
  live = null,
  offset = 0,
  elapsed = 0,
  reduce = matchMedia("(prefers-reduced-motion: reduce)").matches,
  paused = false;
const labels = Array.from({ length: 4 }, (_, i) => {
  const tag = document.createElement("button"),
    bubble = document.createElement("button");
  tag.className = "tag";
  tag.innerHTML = "<i></i><span></span>";
  tag.onclick = bubble.onclick = () => detail(i);
  $("#labels").append(tag, bubble);
  return { tag, bubble };
});
function sync() {
  labels.forEach(({ tag, bubble }, i) => {
    const a = agents[i];
    tag.hidden = bubble.hidden = !a;
    if (!a) return;
    tag.querySelector("span").textContent = a.name;
    tag.querySelector("i").dataset.state = a.state;
    tag.title = a.name + " · " + a.state + " · " + a.progress + "%";
    bubble.className = "bubble " + a.state;
    bubble.textContent = a.question ? "!" : "...";
    bubble.setAttribute(
      "aria-label",
      a.question ? "Answer " + a.name : "Inspect " + a.name,
    );
  });
  $("#agents strong").textContent = agents.length;
  const badge = $("#inbox strong");
  badge.textContent = agents.filter((a) => a.question).length;
  badge.hidden = badge.textContent === "0";
  $("#connect span").textContent = live ? live.status : "Demo office";
  $("#connect i").dataset.state =
    live?.status === "Offline" ? "offline" : "working";
}
function demo() {
  live = null;
  reset();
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
  }));
  logs = [];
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
  if (n % 28 !== 5 && n % 28 !== 15 && n % 6 && n % 55) return;
  const pip = agents[0];
  if (n % 28 === 5) {
    pip.talkingTo = 2;
    log("Pip went to chat with Bean about the release.");
  }
  if (n % 28 === 15) {
    delete pip.talkingTo;
    log("Pip headed back to work.");
  }
  if (n % 6 === 0)
    agents.forEach((a, i) => {
      if (a.question || a.talkingTo) return;
      if (a.state === "done") {
        a.state = "thinking";
        a.progress = 0;
      } else if (a.state === "thinking" && (i !== 2 || n % 24 === 0))
        a.state = "working";
      else if (a.state === "working") {
        a.progress = Math.min(100, a.progress + 3);
        if (a.progress === 100) {
          a.state = "done";
          log(a.name + " finished " + a.task);
        }
      }
    });
  if (n % 55 === 0 && !agents.some((a) => a.question)) {
    const a = agents[3];
    a.question = "Which browser should I check next?";
    a.state = "help";
    log(a.name + " · " + a.question);
    beep();
  }
  sync();
  refresh?.();
}
let last = 0;
function frame(ms) {
  requestAnimationFrame(frame);
  if (ms - last < 33) return;
  const dt = Math.min(0.1, (ms - last) / 1000);
  last = ms;
  if (!paused) {
    elapsed += dt;
    if (!live) tick();
  }
  if (!modal.open) draw(agents, elapsed, paused ? 0 : dt, labels, reduce);
}
requestAnimationFrame(frame);
let drag = null;
canvas.onpointerdown = (e) => {
  drag = { x: e.clientX, y: e.clientY, moved: false };
  canvas.setPointerCapture(e.pointerId);
};
canvas.onpointermove = (e) => {
  if (!drag) {
    canvas.style.cursor = hit(e.clientX, e.clientY) >= 0 ? "pointer" : "grab";
    return;
  }
  const x = e.clientX - drag.x,
    y = e.clientY - drag.y;
  if (!drag.moved && Math.hypot(x, y) < 4) return;
  drag = { x: e.clientX, y: e.clientY, moved: true };
  resize(1, x, y);
};
canvas.onpointercancel = () => (drag = null);
canvas.onpointerup = (e) => {
  if (drag && !drag.moved) {
    const i = hit(e.clientX, e.clientY);
    if (i >= 0 && agents[i]) detail(i);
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
  refresh = null;
  section.innerHTML = "<h2></h2>" + html;
  $("h2").textContent = title;
  if (!modal.open) modal.showModal();
}
$("#close").onclick = () => modal.close();
modal.onclick = (e) => {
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
  refresh = null;
  section.replaceChildren();
};
function append(tag, msg, parent = section) {
  const el = document.createElement(tag);
  el.textContent = msg;
  parent.append(el);
  return el;
}
function list(help) {
  panel(help ? "Inbox" : "Agents");
  const rows = new Map();
  const empty = append(
    "p",
    help ? "All caught up!" : "Waiting for an agent to check in.",
  );
  refresh = () => {
    const visible = agents.filter((a) => !help || a.question);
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
        a.name + " · " + (help ? a.question : a.state);
      row.querySelector("small").textContent = help
        ? "Reply ›"
        : a.progress + "%";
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
function detail(i) {
  const a = agents[i];
  if (!a) return list(false);
  panel(a.name, '<small></small><p></p><progress max="100"></progress>');
  const update = () => {
    const current = agents[i];
    if (!current || current.id !== a.id) return list(false);
    if (a.question !== current.question || a.requestId !== current.requestId)
      return detail(i);
    const peer = agents.find(
      (b) => b.id === current.talkingTo || b.talkingTo === current.id,
    );
    $("section small").textContent =
      (peer ? "Chatting with " + peer.name : current.state) +
      " · " +
      current.progress +
      "% · " +
      (live ? "Connected office" : "Demo");
    $("section p").textContent = current.task;
    $("progress").value = current.progress;
  };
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
  input.required = true;
  input.focus();
  const submit = append("button", "Send reply", form);
  submit.className = "primary";
  const error = append("p", "", form);
  error.role = "alert";
  form.onsubmit = async (e) => {
    e.preventDefault();
    const answer = input.value.trim();
    if (!answer || submit.disabled) return;
    submit.disabled = true;
    const link = live;
    try {
      if (link) {
        await api(link, "reply", { id: a.id, requestId: a.requestId, answer });
        if (live !== link) return;
      } else {
        a.answer = answer;
        delete a.question;
        a.state = "working";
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
$("#settings").onclick = () => {
  panel(
    "Settings",
    '<label><input id="motion" type="checkbox">Reduce motion</label><br><label><input id="audio" type="checkbox">Sound effects</label><br><label id="pauseRow"><input id="pause" type="checkbox">Pause demo</label><p>Drag to pan. Scroll or use + and − to zoom. Select a coworker to see their task.</p><p>🟢 Working　🟣 Thinking<br>🔴 Needs help　🔵 Done</p><a href="https://github.com/gabecodez/cubicle-club" target="_blank" rel="noopener">Source &amp; setup on GitHub ↗</a>',
  );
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
      Authorization: "Bearer " + link.token,
      "Content-Type": "application/json",
    },
    body: data ? JSON.stringify(data) : undefined,
    signal: AbortSignal.timeout(7000),
  });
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
    json.agents.length > 4 ||
    json.agents.some(
      (a) =>
        !a ||
        !["id", "name", "task", "state"].every(
          (k) => typeof a[k] === "string" && a[k],
        ) ||
        !["working", "thinking", "help", "done", "idle"].includes(a.state) ||
        !Number.isFinite(a.progress) ||
        a.progress < 0 ||
        a.progress > 100 ||
        (a.state === "help" && (!a.question || !a.requestId)),
    )
  )
    throw Error("Unexpected bridge response.");
  return json.agents;
}
function receive(next) {
  if (JSON.stringify(next) === JSON.stringify(agents)) return;
  if (agents.some((a, i) => next[i]?.id !== a.id)) reset();
  next.forEach((a) => {
    const prev = agents.find((b) => b.id === a.id);
    if (a.question && a.requestId !== prev?.requestId) beep();
    if (JSON.stringify(prev) !== JSON.stringify(a))
      log(
        a.name +
          " · " +
          (a.question || a.task + " · " + a.state + " " + a.progress + "%") +
          (a.talkingTo ? " → " + a.talkingTo : ""),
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
    link.status = "Live office";
    receive(next);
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
    $("section p").textContent = live.url;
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
    '<p>This demo uses simulated coworkers. Connect a local bridge or a trusted cloud endpoint to see your own agents.</p><form><label>Bridge URL<input required type="url" value="http://127.0.0.1:8765"></label><label>Bridge token<input type="password" required autocomplete="off" placeholder="Only use a Cubicle Club token"></label><button class="primary">Connect</button><p role="alert"></p></form><a href="https://github.com/gabecodez/cubicle-club#live-agents" target="_blank" rel="noopener">Bridge setup ↗</a>',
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
      reset();
      paused = false;
      receive(next);
      sync();
      if (!next.length) notify("Connected! Waiting for agents.");
    } catch (err) {
      submit.disabled = false;
      $("form p")?.replaceChildren("Could not connect. " + err.message);
    }
  };
};
