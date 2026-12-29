// The UI can talk to the loopback bridge or a compatible remote adapter.
// Reject an invalid roster as a unit so the last good office stays visible.
import { boardNotes } from "./notes.mjs";

const states = new Set([
  "active",
  "working",
  "thinking",
  "help",
  "done",
  "idle",
]);
const hasText = (s) => typeof s === "string" && s.length > 0;
const optionalText = (s) => s == null || typeof s === "string";

function validTurn(turn) {
  return typeof turn?.prompt === "string" && optionalText(turn.answer);
}

function validTerminal(screen) {
  return (
    typeof screen === "object" &&
    !Array.isArray(screen) &&
    optionalText(screen.input) &&
    optionalText(screen.output) &&
    (screen.exitCode == null || Number.isInteger(screen.exitCode))
  );
}

function validAgent(a) {
  if (!a || !hasText(a.id) || !hasText(a.name) || !hasText(a.task))
    return false;
  if (!states.has(a.state)) return false;
  if (a.state === "help" && (!hasText(a.question) || !hasText(a.requestId)))
    return false;
  if (
    a.progress !== null &&
    (!Number.isFinite(a.progress) || a.progress < 0 || a.progress > 100)
  )
    return false;
  if (
    ![a.output, a.summary, a.question, a.project, a.projectId, a.model, a.toolEvent, a.projectFolder].every(
      optionalText,
    )
  )
    return false;
  if (
    a.outing != null &&
    (!["water", "snack", "sofa", "gym"].includes(a.outing.kind) ||
      !hasText(a.outing.id))
  )
    return false;
  if (
    a.desk != null &&
    ![a.desk.color, a.desk.item, a.desk.mug].every(optionalText)
  )
    return false;
  if (
    a.files != null &&
    (!Array.isArray(a.files) ||
      a.files.length > 80 ||
      !a.files.every((f) => hasText(f?.name) && optionalText(f.text)))
  )
    return false;
  if (!optionalText(a.failure)) return false;
  if (a.compacting != null && typeof a.compacting !== "boolean") return false;
  if (a.toolWaitUntil != null && !Number.isSafeInteger(a.toolWaitUntil)) return false;
  if (a.terminal != null && !validTerminal(a.terminal)) return false;
  // Chat bubbles read conversation even when the inbox is currently disabled.
  if (
    a.conversation != null &&
    (!Array.isArray(a.conversation) ||
      !a.conversation.every((t) => validTurn(t) && hasText(t.messageId)))
  )
    return false;
  if (a.managed && (!Array.isArray(a.history) || !a.history.every(validTurn)))
    return false;
  return true;
}

// Keep the underlying IDs distinct even if siblings share a display name.
export function babyName(harness) {
  return "Baby " + (harness === "Grok" ? "Grok Build" : harness);
}

export function parseOffice(json) {
  const invalid = () => new Error("Unexpected bridge response.");
  if (!Array.isArray(json?.agents)) throw invalid();
  const ids = new Set();
  const managers = [],
    minis = [];
  for (const a of json.agents) {
    if (!validAgent(a) || ids.has(a.id)) throw invalid();
    ids.add(a.id);
    if (a.parentId == null) managers.push(a);
    else minis.push(a);
  }
  // Manager indices stay stable across project moves. Parents can arrive after their children
  // on the wire, but every mini must point directly to a manager.
  // A stale break from an adapter must never mask fresh work.
  for (const [i, agent] of managers.entries()) {
    if (agent.outing && agent.state !== "idle") {
      const { outing, ...backAtDesk } = agent;
      managers[i] = backAtDesk;
    }
  }
  const parents = new Map(managers.map((a) => [a.id, a]));
  if (minis.some((a) => !parents.has(a.parentId))) throw invalid();
  const children = minis.map((a) => {
    const parent = parents.get(a.parentId);
    const harness = [a.harness, parent.harness, parent.name].find(hasText);
    return { ...a, harness, name: babyName(harness) };
  });
  // A peer may finish or disappear between two adapter updates. Never let
  // a dangling invitation suppress unrelated keyboard or help animations.
  const roster = managers.concat(children);
  const available = new Set(roster.filter(a => a.state !== "done" && !a.question && !a.compacting).map(a => a.id));
  for (const [i, a] of roster.entries()) {
    if (a.talkingTo == null) continue;
    if (a.id === a.talkingTo || !available.has(a.id) || !available.has(a.talkingTo)) {
      const { talkingTo, ...solo } = a;
      roster[i] = solo;
    }
  }
  const authors = new Map(children.map((a) => [a.id, a.name]));
  return {
    roster,
    notes: boardNotes(json.notes).map((n) =>
      authors.has(n.agentId) ? { ...n, author: authors.get(n.agentId) } : n,
    ),
    ...(json.upgrades ? { upgrades: json.upgrades } : {}),
  };
}

export function bridgeURL(value) {
  const url = new URL(value);
  const loopback = ["127.0.0.1", "localhost", "[::1]"].includes(url.hostname);
  if (
    url.search ||
    url.hash ||
    url.username ||
    url.password ||
    !(url.protocol === "https:" || (url.protocol === "http:" && loopback))
  )
    throw Error("Use HTTPS or a loopback URL.");
  return url.href.replace(/\/+$/, "");
}

// Only the agents endpoint is polled. Action responses have their own shapes.
export async function api(link, path, data) {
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
    signal: AbortSignal.timeout(
      path === "handoff" ? 40000 : path === "models" ? 25000 : 7000,
    ),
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
  return data ? json : parseOffice(json);
}
