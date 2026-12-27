import { draw, hit, reset, resize, leave } from "./world";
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
    [0.34, 0.32, 0.64],
    [0.44, 0.215, 0.85],
    [0.29, 0.43, 0.68],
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
  ["Orca", "Build the landing page", 68, "working"],
  [
    "OpenCode",
    "Choose a launch illustration",
    42,
    "help",
    "Sunrise or starry sky?",
  ],
  ["Pi", "Plan the next release", 24, "thinking"],
  ["Claude Code", "Run the browser tests", 83, "working"],
];
let agents = [],
  logs = [],
  live = null,
  offset = 0,
  elapsed = 0,
  reduce = matchMedia("(prefers-reduced-motion: reduce)").matches,
  paused = false;
const labels = [];
function makeLabel(i) {
  const tag = document.createElement("button"),
    bubble = document.createElement("button");
  tag.className = "tag";
  tag.innerHTML = "<i></i><span></span>";
  bubble.onpointerenter = () => tag.classList.add("reveal");
  bubble.onpointerleave = () => tag.classList.remove("reveal");
  tag.onclick = bubble.onclick = () => detail(i);
  $("#labels").append(tag, bubble);
  return { tag, bubble };
}
const demoLines = [
  ["Header is ready!", "Links are wired up.", "Mobile layout fits!"],
  ["Drawing the sky…", "Colors are in!", "Added soft clouds."],
  ["What ships first?", "Sorting the wishlist…", "Drafted a roadmap!"],
  ["12 tests passed!", "Checking Firefox…", "No broken links!"],
];
function speech(a) {
  if (a.question) return a.question;
  if (a.state === "thinking" && a.summary) return a.summary;
  return a.output || a.summary || (a.detected ? "Working…" : a.task);
}
const percent = (a) => (a.progress == null ? "" : a.progress + "%");
function sync() {
  const total = agents.filter((a) => a.parentId == null).length;
  while (labels.length < total) labels.push(makeLabel(labels.length));
  labels.forEach(({ tag, bubble }, i) => {
    const a = agents[i]?.parentId == null ? agents[i] : null;
    tag.hidden = bubble.hidden = !a;
    if (!a) return;
    const crew = agents.filter((b) => b.parentId === a.id);
    tag.querySelector("span").textContent =
      a.name + (crew.length ? " +" + crew.length : "");
    tag.querySelector("i").dataset.state = a.state;
    tag.setAttribute(
      "aria-label",
      [a.name, a.state, percent(a)].filter(Boolean).join(" · "),
    );
    bubble.className = "bubble " + a.state;
    const line = speech(a);
    bubble.title = line;
    bubble.replaceChildren();
    append("span", line, bubble);
    bubble.setAttribute(
      "aria-label",
      (a.question ? "Answer " : "Inspect ") + a.name + " · " + line,
    );
  });
  $("#empty").hidden = !live || agents.length > 0;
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
    output: demoLines[id][0],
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
  if (
    n % 64 !== 5 &&
    n % 64 !== 15 &&
    n % 6 &&
    n % 55 &&
    n % 64 !== 17 &&
    n % 64 !== 27
  )
    return;
  const pip = agents[0];
  if (n % 64 === 5) {
    pip.talkingTo = 2;
    pip.output = "Ready for review?";
    agents[2].output = "Yep! Send it over.";
    log("Orca went to chat with Pi about the release.");
  }
  if (n % 64 === 15) {
    delete pip.talkingTo;
    pip.output = "Sent the preview!";
    agents[2].output = "Reviewing the page…";
    log("Orca headed back to work.");
  }
  if (n % 64 === 17) {
    for (const i of [0, 2, 3]) agents[i].meeting = "review";
    pip.output = "Preview is ready!";
    agents[2].output = "Adding it to the release.";
    agents[3].output = "All tests passed!";
    log("Orca, Pi and Claude Code gathered for review.");
  }
  if (n % 64 === 27) for (const a of agents) delete a.meeting;
  if (n % 6 === 0)
    agents.forEach((a, i) => {
      if (
        a.parentId != null ||
        a.meeting ||
        a.question ||
        a.talkingTo ||
        pip.talkingTo === i
      )
        return;
      a.output = demoLines[i][Math.floor(n / 6) % 3];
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
const miniTip = append("div", "", document.body);
miniTip.id = "miniTip";
miniTip.hidden = true;
function hover(i, e) {
  labels.forEach(({ tag }, j) => tag.classList.toggle("reveal", j === i));
  const a = agents[i];
  miniTip.hidden = a?.parentId == null;
  if (!miniTip.hidden) {
    miniTip.textContent = a.name + " · " + speech(a);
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
    canvas.style.cursor = a ? "pointer" : "grab";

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
        (a.parentId != null
          ? "↳ " + agents.find((m) => m.id === a.parentId)?.name + " / "
          : "") +
        a.name +
        " · " +
        (help ? a.question : a.state);
      row.querySelector("small").textContent = help ? "Reply ›" : percent(a);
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
  const team = append("div", "");
  const update = () => {
    const current = agents[i];
    if (!current || current.id !== a.id) return list(false);
    if (a.question !== current.question || a.requestId !== current.requestId)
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
    $("progress").hidden = current.progress == null;
    $("progress").value = current.progress ?? 0;
    for (const key of ["output", "summary"]) {
      const block = $("." + key);
      block.hidden = !current[key];
      block.textContent = current[key] || "";
    }
  };
  append("p", "").className = "summary";
  append("p", "").className = "output";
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
        a.output = "Got it, thanks!";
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
    '<label><input id="motion" type="checkbox">Reduce motion</label><br><label><input id="audio" type="checkbox">Sound effects</label><br><label id="pauseRow"><input id="pause" type="checkbox">Pause demo</label><p>Drag to pan. Scroll or use + and − to zoom. Select a coworker to see their task.</p><p>🟢 Working　🟣 Thinking<br>🔴 Needs help　🔵 Done</p><a href="https://github.com/gabecodez/pipshift" target="_blank" rel="noopener">Source &amp; setup on GitHub ↗</a>',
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
      ...(link.local
        ? { "X-Pipshift": "local" }
        : { Authorization: "Bearer " + link.token }),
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
        !["working", "thinking", "help", "done", "idle"].includes(a.state) ||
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
  return json.agents.sort(
    (a, b) => Number(a.parentId != null) - Number(b.parentId != null),
  );
}
function receive(next) {
  if (JSON.stringify(next) === JSON.stringify(agents)) return;
  const gone = [];
  agents.forEach((a, i) => {
    if (!next.some((b) => b.id === a.id)) {
      gone.push({ i, agent: a, mini: a.parentId != null });
      log(a.name + " left the office.");
    }
  });
  if (gone.length) leave(gone);
  if (agents.some((a, i) => next[i]?.id !== a.id)) reset();
  next.forEach((a) => {
    const prev = agents.find((b) => b.id === a.id);
    if (a.question && a.requestId !== prev?.requestId) beep();
    if (JSON.stringify(prev) !== JSON.stringify(a))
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

if (location.origin === "http://127.0.0.1:8765") {
  live = { local: true, url: location.origin, status: "Local office", seq: 0 };
  agents = [];
  logs = [];
  sync();
  poll(live);
}
