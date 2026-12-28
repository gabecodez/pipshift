import test from "node:test";
import assert from "node:assert/strict";
import { Group } from "three";
import { Gaze } from "./src/gaze.mjs";

function robot(x = 0, z = 0) {
  const p = new Group(), head = new Group();
  p.add(head);
  p.position.set(x, 0, z);
  return { p, head, eyes: [new Group(), new Group()] };
}
function frame(gaze, cast, dt = 0.05, reduce = false) {
  for (const [rig, mode, height = 1] of cast) {
    for (const eye of rig.eyes) eye.scale.y = height;
    gaze.add(rig, rig, mode);
  }
  gaze.update(dt, reduce);
}

test("reception tracks the same passer-by across its rotated field of view", () => {
  const gaze = new Gaze(() => 0.5), reception = robot(), walker = robot(2, 2);
  reception.p.rotation.y = Math.PI / 2;
  const cast = [[reception], [walker]];
  const left = reception.eyes[0];
  for (let i = 0; i < 15; i++) frame(gaze, cast);
  assert(left.position.x < -0.4);
  walker.p.position.z = -2;
  frame(gaze, cast, 0.15);
  assert(left.position.x > -0.26);
  walker.p.position.x = -2;
  frame(gaze, cast, 0.15);
  assert(Math.abs(left.position.x + 0.33) < 0.002);
});

test("reading follows short lines and returns left, dialogue looks forward", () => {
  const gaze = new Gaze(() => 0.5), reader = robot(), walker = robot(1, 1);
  const [left, right] = reader.eyes;
  const lines = [];
  for (let i = 0; i < 6; i++) {
    frame(gaze, [[reader, "screen"], [walker]], 0.26);
    lines.push(left.position.clone());
    assert(Math.abs(right.position.x - left.position.x - 0.66) < 1e-6);
  }
  assert(lines[4].x - lines[0].x > 0.19);
  assert(lines[5].x < lines[4].x && lines[5].y < lines[4].y);
  frame(gaze, [[reader, "dialogue"], [walker]], 0.2);
  assert(Math.abs(left.position.x + 0.33) < 0.001);
});

test("blinks are staggered and preserve pose, sleep and reduced motion", () => {
  let n = 0;
  const gaze = new Gaze(() => (n++ % 5) / 5), a = robot(), b = robot(), c = robot();
  const cast = [[a], [b], [c, "sleep", 0.1]];
  const heights = [];
  for (let i = 0; i < 120; i++) {
    frame(gaze, cast);
    assert.equal(c.eyes[0].scale.y, 0.1);
    heights.push([a, b].map(rig => rig.eyes[0].scale.y));
  }
  assert(heights.some(([x, y]) => x < 0.3 && y === 1));
  assert(heights.some(([x, y]) => y < 0.3 && x === 1));
  frame(gaze, [[a, "free", 1.32], [b, "screen"]], 1, true);
  assert.equal(a.eyes[0].scale.y, 1.32);
  assert.equal(b.eyes[0].position.x, -0.33);
});
