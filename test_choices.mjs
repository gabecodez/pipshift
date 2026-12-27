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
test("demo policies choose social activities and avoid pending requests", () => {
  const workers = [68, 42, 24, 83].map((progress, id) => ({
    id,
    name: String(id),
    progress,
    state: "working",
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
