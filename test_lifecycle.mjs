import test from "node:test";
import assert from "node:assert/strict";
import { Completions } from "./src/lifecycle.mjs";

const a = { id: 0, state: "done", task: "Build", output: "Ready" };

test("one ovation per turn, even if the same result is polled again", () => {
  const inbox = new Completions();
  inbox.update([a]);
  assert.equal(inbox.wave(a, 4), 0);
  inbox.update([{ ...a }]);
  assert.equal(inbox.wave(a, 24), 20);
  assert.equal(inbox.cheer.started, 4);
  inbox.acknowledge(a);
  inbox.update([a]);
  assert.equal(inbox.wave(a, 27), null);
  inbox.update([{ ...a, state: "working" }]);
  inbox.update([a]);
  assert.equal(inbox.wave(a, 30), 0);
  inbox.acknowledge(a);
  inbox.update([{ ...a, completionId: "new" }]);
  assert(inbox.pending(a));
});

test("a closed session holds its result until acknowledged", () => {
  const inbox = new Completions();
  inbox.update([a]);
  const held = inbox.retain([a], []);
  assert.deepEqual(held, [{ ...a, closed: true }]);
  assert.deepEqual(inbox.retain(held, [a]), [a]);
  inbox.acknowledge(held[0]);
  assert.deepEqual(inbox.retain(held, []), []);
});

test("a finished mini can be reviewed even after its manager leaves", () => {
  const inbox = new Completions();
  const mini = { ...a, id: "mini", parentId: 0 };
  const manager = { ...a, state: "working" };
  inbox.update([manager, mini]);
  const [held] = inbox.retain([manager, mini], []);
  assert.equal(held.id, mini.id);
  assert.equal(held.parentId, undefined);
  assert(inbox.pending(held));
  inbox.update([{ ...held, question: "Continue?" }]);
  assert(!inbox.pending(held));
});

test("an idle poll preserves the result until acknowledged or new work arrives", () => {
  const inbox = new Completions();
  inbox.update([a]);
  const idle = { ...a, state: "idle", output: "" };
  const [held] = inbox.retain([a], [idle]);
  assert.equal(held.output, "Ready");
  assert.equal(held.closed, false);
  inbox.acknowledge(held);
  assert.deepEqual(inbox.retain([held], [idle]), [idle]);
});
