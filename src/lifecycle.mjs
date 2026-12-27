// Keep decisions separate from immutable bridge snapshots. A repeated poll must
// neither restart applause nor bring a dismissed completion back to the Inbox.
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
    const present = new Set(next.map((a) => a.id));
    const previous = new Map(agents.map((a) => [a.id, a]));
    // An adapter may switch to idle immediately after reporting success.
    const result = next.map((a) => {
      if (a.state !== "idle" || !this.pending(a)) return a;
      return { ...previous.get(a.id), closed: false };
    });
    for (const a of agents) {
      if (present.has(a.id) || !this.pending(a)) continue;
      const held = { ...a, closed: true };
      if (held.parentId != null && !present.has(held.parentId))
        delete held.parentId;
      result.push(held);
      present.add(a.id);
    }
    return result.sort(
      (a, b) => Number(a.parentId != null) - Number(b.parentId != null),
    );
  }
}
export const completions = new Completions();
