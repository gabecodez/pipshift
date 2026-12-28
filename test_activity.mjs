import test from "node:test";
import assert from "node:assert/strict";
import { deskPose, inProgress, noticeTools } from "./src/activity.mjs";
import { updateMessage } from "./src/bubbles.mjs";

test("only public summaries get the thinking pose and a cloud", () => {
  for (const summary of ["", undefined, "   ", "Checking the tests"]) {
    const a = { state: "thinking", summary, harness: "Codex" };
    const show = !!summary?.trim();
    assert.equal(deskPose(a), show ? "thinking" : "typing");
    assert.equal(updateMessage(null, a, 1).type === "thinking", show);
  }
});

test("a short tool call plays once across polls and yields to public updates", () => {
  const prior = { id: 1, state: "active" };
  const a = { ...prior, toolEvent: "one" };
  noticeTools([], [a], 0);
  assert.equal(deskPose(a, false, 0), "listening");
  noticeTools([prior], [a], 1);
  assert.equal(deskPose(a, false, 100), "typing");
  const repeated = { ...a };
  noticeTools([a], [repeated], 800);
  assert.equal(deskPose(repeated, false, 1200), "listening");
  const idle = { ...a, state: "idle", toolEvent: "two" };
  noticeTools([repeated], [idle], 1201);
  assert.equal(deskPose(idle, false, 1300), "neutral");
});

test("turns remain busy without showing keyboard activity", () => {
  for (const [state, pose] of [
    ["active", "listening"],
    ["thinking", "typing"],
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
    ]) {
      assert.equal(deskPose({ state, ...event }), "neutral");
    }
    assert.equal(deskPose({ state, question: "Proceed?" }), "asking");
    assert.equal(deskPose({ state, question: "Proceed?" }, true), "neutral");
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

import { ponder, deskGesture } from "./src/play-poses.mjs";
import { Vector3 } from "three";

test("thinking leans both ways and rests in a still chin pose with reduced motion", () => {
  function sample(t, reduce = false) {
    const part = () => ({
      rotation: new Vector3(),
      position: new Vector3(),
      scale: new Vector3(1, 1, 1),
    });
    const robot = {
      body: part(),
      head: part(),
      hands: [part(), part()],
      eyes: [part(), part()],
    };
    ponder(robot, t, reduce);
    return robot;
  }
  assert.ok(sample(1).head.rotation.z > 0.3);
  assert.ok(sample(3).head.rotation.z < -0.3);
  assert.ok(sample(1).hands[1].position.y > 1.4);
  assert.deepEqual(sample(1, true), sample(3, true));
});

import {
  workoutSchedule,
  exercise,
  pressHeight,
  workoutSeconds,
} from "./src/gym.mjs";
import { Group } from "three";

test("workouts rotate eligible agents and never change their real task", () => {
  const agents = ["working", "help", "idle", "done", "thinking", "idle"].map(
    (state, id) => Object.freeze({ id, state }),
  );
  const schedule = workoutSchedule();
  assert.equal(
    schedule(agents, 10, () => true),
    -1,
  );
  assert.equal(
    schedule(agents, 60, () => false),
    -1,
  );
  assert.equal(
    schedule(agents, 61, () => true),
    2,
  );
  assert.equal(
    schedule(agents, 90, () => true),
    -1,
  );
  assert.equal(
    schedule(agents, 175, () => true),
    5,
  );
  assert.equal(
    schedule(agents, 176, () => true, true),
    2,
  );
});
test("two sets of five presses with a breather on the mat", () => {
  assert.equal(workoutSeconds, 16);
  for (const start of [0, 9])
    for (let i = 0; i < 5; i++) {
      assert.equal(pressHeight(start + i * 1.4), 0);
      assert.equal(pressHeight(start + i * 1.4 + 0.7), 1);
    }
  for (const t of [7, 8, 9, workoutSeconds]) assert.equal(pressHeight(t), 0);
});
test("both weights follow the hands and stay still in reduced motion", () => {
  const pair = () => [new Group(), new Group()];
  const robot = {
    body: new Group(),
    p: new Group(),
    head: new Group(),
    hands: pair(),
    eyes: pair(),
  };
  const weights = pair();
  const height = (weight) => weight.getWorldPosition(new Vector3()).y;
  robot.body.add(...robot.hands);
  exercise(robot, weights, 0, false);
  const low = height(weights[0]);
  exercise(robot, weights, 0.7, false);
  assert.ok(weights.every((w) => height(w) > low + 1));
  exercise(robot, weights, 0, true);
  const still = height(weights[0]);
  exercise(robot, weights, 0.7, true);
  assert.equal(height(weights[0]), still);
});

test("a seated hand raise, resting hands and alternating keystrokes are distinct", () => {
  function sample(pose, t, reduce = false) {
    const worker = { head: new Group(), hands: [new Group(), new Group()] };
    deskGesture(worker, pose, t, reduce);
    return worker.hands.map((hand) => hand.position);
  }
  const [low, high] = sample("asking", 1);
  assert.ok(low.y < 1.5 && high.y > 2.5);
  assert.deepEqual(sample("listening", 1), sample("listening", 2));
  const [left, right] = sample("typing", Math.PI / 26);
  const [nextLeft, nextRight] = sample("typing", (3 * Math.PI) / 26);
  assert.ok(left.y < right.y && nextLeft.y > nextRight.y);
  for (const pose of ["asking", "listening", "typing"])
    assert.deepEqual(sample(pose, 1, true), sample(pose, 2, true));
});
