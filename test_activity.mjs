import test from "node:test";
import assert from "node:assert/strict";
import { deskPose, inProgress } from "./src/activity.mjs";
import { updateMessage } from "./src/bubbles.mjs";

test("turns remain busy without showing keyboard activity", () => {
  for (const [state, pose] of [
    ["active", "neutral"],
    ["thinking", "thinking"],
    ["working", "typing"],
  ]) {
    const agent = { state, output: "Running tests", progress: 54 };
    assert(inProgress(agent));
    assert.equal(deskPose(agent), pose);
  }
  for (const state of ["idle", "help", "done", undefined]) {
    assert(!inProgress({ state }));
    assert.equal(deskPose({ state }), "neutral");
  }
});
test("social actions, questions and breaks interrupt both desk poses", () => {
  for (const state of ["thinking", "working"]) {
    for (const event of [
      { talkingTo: 0 },
      { meeting: "team" },
      { outing: { kind: "snack" } },
      { question: "Proceed?" },
    ]) {
      assert.equal(deskPose({ state, ...event }), "neutral");
    }
    assert.equal(deskPose({ state }, true), "neutral");
  }
});
test("a thinking bubble closes when the agent starts doing work", () => {
  const thought = updateMessage(
    null,
    { state: "thinking", summary: "Choosing a file" },
    0,
  );
  assert.equal(thought.type, "thinking");
  const working = updateMessage(
    thought,
    { state: "working", summary: thought.summary },
    1,
  );
  assert(!working.text);
});
