// Keep decisions separate from immutable bridge snapshots. A repeated poll must
// neither restart a cheer nor bring a dismissed completion back to the Inbox.
export class Completions {
  constructor() {
    this.turns = new Map();
    this.cheer = null;
  }
  clear() {
    this.turns.clear();
    this.cheer = null;
  }
  update(agents) {
    const seen = new Set();
    for (const a of agents) {
      if (a.state !== "done" || a.question) continue;
      seen.add(a.id);
      const key = a.completionId ?? JSON.stringify([a.task, a.output]);
      if (this.turns.get(a.id)?.key !== key)
        this.turns.set(a.id, { key, ack: false, started: null });
    }
    for (const id of this.turns.keys())
      if (!seen.has(id)) this.turns.delete(id);
  }
  pending(a) {
    const turn = this.turns.get(a.id);
    return !!turn && !turn.ack;
  }
  acknowledge(a) {
    const turn = this.turns.get(a.id);
    if (turn) turn.ack = true;
  }
  wave(a, t) {
    const turn = this.turns.get(a.id);
    if (!turn || turn.ack) return null;
    if (turn.started == null) {
      turn.started = t;
      this.cheer = { id: a.id, started: t };
    }
    return t - turn.started;
  }
  retain(agents, next) {
    // A closed manager stays only while a child still needs review.
    next = next.filter(a => !a.waitingForMinis);
    const present = new Set(next.map((a) => a.id));
    const previous = new Map(agents.map((a) => [a.id, a]));
    // An adapter may switch to idle immediately after reporting success.
    const result = next.map((a) => {
      if (a.state !== "idle" || !this.pending(a)) return a;
      return { ...previous.get(a.id), closed: false };
    });
    for (const a of agents) {
      if (present.has(a.id) || !this.pending(a)) continue;
      result.push({ ...a, closed: true });
      present.add(a.id);
    }
    // Acknowledging a closed manager before a sibling must not promote
    // the remaining babies to full-sized desks or discard their results.
    for (const child of result) {
      if (child.parentId == null || present.has(child.parentId)) continue;
      const parent = previous.get(child.parentId);
      if (!parent) continue;
      result.push({
        ...parent, state: "idle", closed: true, waitingForMinis: true,
        question: null, talkingTo: null, meeting: null, outing: null,
      });
      present.add(parent.id);
    }
    return result.sort(
      (a, b) => Number(a.parentId != null) - Number(b.parentId != null),
    );
  }
}
export const completions = new Completions();

// Compare by session ID, keeping the old index for the departing mesh. A
// process-only placeholder can resolve into a session without an exit/entry.
export function rosterChanges(before, after) {
  const previous = new Map(before.map((a) => [a.id, a]));
  const present = new Set(after.map((a) => a.id));
  const detected = new Set(
    after.filter((a) => a.detected).map((a) => a.harness),
  );
  const placeholders = new Set();
  const departures = [],
    arrivals = [],
    updates = [];
  for (const [i, agent] of before.entries()) {
    if (agent.presenceOnly) {
      placeholders.add(agent.harness);
      if (detected.has(agent.harness)) continue;
    }
    if (!present.has(agent.id))
      departures.push({ i, agent, mini: agent.parentId != null });
  }
  for (const agent of after) {
    const prev = previous.get(agent.id);
    if (!prev && (agent.parentId != null || !placeholders.has(agent.harness)))
      arrivals.push(agent);
    // Shell output can change on every poll. It belongs on the monitor only.
    if (activity(prev) !== activity(agent)) {
      const question = !!agent.question && (!prev?.question || agent.requestId !== prev.requestId || agent.question !== prev.question);
      updates.push({ agent, question });
    }
  }
  return { departures, arrivals, updates };
}

function activity(agent) {
  return JSON.stringify({ ...agent, terminal: undefined, toolEvent: undefined });
}
