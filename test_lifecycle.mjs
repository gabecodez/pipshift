import test from "node:test";
import assert from "node:assert/strict";
import { Completions, rosterChanges } from "./src/lifecycle.mjs";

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
  const [host, held] = inbox.retain([manager, mini], []);
  assert.equal(host.id, manager.id);
  assert(host.closed && host.waitingForMinis);
  assert.equal(held.id, mini.id);
  assert.equal(held.parentId, manager.id);
  assert(inbox.pending(held));
  assert.deepEqual(inbox.retain([host, held], [host]), [host, held]);
  inbox.acknowledge(held);
  assert.deepEqual(inbox.retain([host, held], [host]), []);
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

test("changes use identities across reordering and old indices for departures", () => {
  const lead = { id: "lead" };
  const mini = { id: "child", parentId: "lead" };
  const newcomer = { id: "new" };
  const changes = rosterChanges([lead, mini], [newcomer, lead]);
  assert.deepEqual(changes.arrivals, [newcomer]);
  assert.deepEqual(changes.departures, [{ agent: mini, i: 1, mini: true }]);
  assert.deepEqual(changes.updates, [{ agent: newcomer, question: false }]);
});

test("process discovery and terminal output avoid spurious activity", () => {
  const process = { id: "proc", harness: "Pi", presenceOnly: true };
  const session = { id: "chat", harness: "Pi", detected: true };
  const changes = rosterChanges([process], [session]);
  assert.deepEqual(changes.departures, []);
  assert.deepEqual(changes.arrivals, []);
  const screen = { ...session, terminal: { exitCode: 0 } };
  assert.deepEqual(rosterChanges([session], [screen]).updates, []);
  const ask = { ...screen, question: "Which branch?", requestId: "1" };
  assert.equal(rosterChanges([screen], [ask]).updates[0].question, true);
  const repeat = { ...ask, progress: 80 };
  assert.equal(rosterChanges([ask], [repeat]).updates[0].question, false);
});

test("reviewing the manager first keeps the remaining mini with its original parent", () => {
  const inbox = new Completions();
  const child = { ...a, id: 1, parentId: 0 };
  inbox.update([a, child]);
  const closed = inbox.retain([a, child], []);
  inbox.acknowledge(a);
  const [host, mini] = inbox.retain(closed, [closed[1]]);
  assert.equal(host.id, 0);
  assert(host.waitingForMinis);
  assert.equal(mini.parentId, 0);
  inbox.acknowledge(mini);
  assert.deepEqual(inbox.retain([host, mini], [host]), []);
});

test("a new baby enters once, even when a process placeholder shares its harness", () => {
  const parent = {id: "boss", harness: "Pi"};
  const child = {...parent, id: "mini", parentId: parent.id};
  assert.deepEqual(rosterChanges([parent], [parent, child]).arrivals, [child]);
  assert.deepEqual(rosterChanges([{...parent, presenceOnly:true}], [parent, child]).arrivals, [child]);
  assert.deepEqual(rosterChanges([parent, child], [parent, {...child, state:"working"}]).arrivals, []);
});
