import test from "node:test";
import assert from "node:assert/strict";
import { demoMind, styleFor } from "./src/choices.mjs";
test("desk preferences override only the fields supplied", () => {
  const agent = { name: "Orca", id: "lead" };
  assert.deepEqual(styleFor({ ...agent, desk: { item: "rocket" } }), {
    ...styleFor(agent),
    item: "rocket",
  });
});
test("demo side activities never interrupt work", () => {
  const people = ["thinking", "working", "active"].map((state, id) => ({
    state, id, name: String(id), progress: 30,
  }));
  const decide = demoMind(people, () => {}, () => 0);
  for (let t = 0; t < 160; t++) {
    decide(t);
    for (const a of people) assert(!a.outing && !a.meeting && a.talkingTo == null);
  }
});
test("demo policies choose social activities and avoid pending requests", () => {
  const workers = [68, 42, 24, 83].map((progress, id) => ({
    id,
    name: String(id),
    progress,
    state: "idle",
    question: id === 1 ? "Help" : "",
  }));
  const tick = demoMind(
    workers,
    () => {},
    () => 0.2,
  );
  const events = new Set();
  for (let t = 1; t < 150; t++) {
    tick(t);
    for (const a of workers) {
      if (a.outing) events.add(a.outing.kind);
      if (a.meeting) events.add("meeting");
      if (a.talkingTo != null) events.add("chat");
      if (t % 6 === 0) a.progress += 2;
      if (a.question) assert(!a.meeting && !a.outing && a.talkingTo == null);
    }
  }
  assert.deepEqual(events, new Set(["chat", "meeting", "snack", "water"]));
});

test("demo workers choose valid outfits and change decorations between tasks", () => {
  const team = [0, 1, 2, 3].map((id) => ({
    id,
    name: "Worker" + id,
    progress: 0,
    state: id === 1 ? "help" : "idle",
  }));
  team.push({ id: 4, name: "Mini", parentId: 0, state: "idle" });
  const tick = demoMind(
    team,
    () => {},
    () => 0.65,
  );
  assert.equal(team[2].desk.item, "cat");
  assert.equal(team[0].look.hat, "Headphones");
  assert(team[4].look);
  assert(!team[4].desk);
  const desk = team[3].desk;
  tick(12);
  assert.notEqual(team[3].desk.item, desk.item);
  assert.equal(team[3].progress, 0);
});

test("demo chats and kitchen breaks wait for an ongoing workout", () => {
  const team = [0, 1].map((id) => ({ id, progress: 0, state: "idle" }));
  const decide = demoMind(
    team,
    () => {},
    () => 0,
  );
  for (let t = 17; t <= 33; t++) {
    decide(t, 0);
    for (const a of team) assert(!a.outing && a.talkingTo == null);
  }
  decide(34);
  assert.equal(team[0].talkingTo, 1);
});
