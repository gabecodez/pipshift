import test from "node:test";
import assert from "node:assert/strict";
import { showcase } from "./src/showcase.mjs";

test("the preview loops, with silent breaks and both chats and meetings", () => {
  const cast = Array.from({ length: 4 }, (_, id) => ({ id }));
  const events = new Set();
  const trips = new Set();
  showcase(cast, 0);
  const initial = JSON.stringify(cast);
  for (let t = 1; t <= 80; t++) {
    showcase(cast, t);
    for (const a of cast) {
      if (a.outing) {
        assert(!a.output && !a.question && !a.summary && !a.meeting);
        trips.add(a.outing.id);
        events.add(a.outing.kind);
      }
      if (a.meeting) events.add("meeting");
      if (a.talkingTo != null) events.add("chat");
    }
    if (t % 40 === 0) assert.equal(JSON.stringify(cast), initial);
  }
  assert.equal(trips.size, 4);
  assert.deepEqual(events, new Set(["chat", "meeting", "water", "snack"]));
});
