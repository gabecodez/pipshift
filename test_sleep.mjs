import test from "node:test";
import assert from "node:assert/strict";
import { Group } from "three";
import { snore } from "./src/sleep.mjs";

function robot() {
  return {
    p: new Group(),
    body: new Group(),
    mouth: new Group(),
    head: new Group(),
  };
}

test("each breath sends up three staggered, fading Zs and reuses them", () => {
  const a = robot();
  snore(a, true, 0.4, false);
  const [first, second, third] = a.snores.children;
  assert(first.visible && !second.visible && !third.visible);
  assert(a.mouth.scale.y > 1);
  const y = first.position.y;
  const opacity = first.material.opacity;
  snore(a, true, 1.9, false);
  assert(second.visible && third.visible);
  assert(first.position.y > y);
  assert(first.material.opacity > 0 && first.material.opacity < opacity);
  snore(a, true, 2.5, false);
  assert(!first.visible && second.visible);
  snore(a, true, 3.9, false);
  assert.equal(first, a.snores.children[0]);
  assert(first.visible && !second.visible);
});

test("waking and petting hide the trail, and reduced motion keeps it still", () => {
  const a = robot();
  snore(a, false, 1, false);
  assert(!a.snores);
  snore(a, true, 1, true);
  const snapshot = () =>
    a.snores.children.map((c) => [c.visible, c.position.y, c.material.opacity]);
  const still = snapshot();
  snore(a, true, 2, true);
  assert.deepEqual(snapshot(), still);
  a.hearts = { visible: true };
  snore(a, true, 2, false);
  assert(!a.snores.visible);
  a.hearts.visible = false;
  snore(a, true, 2, false);
  assert(a.snores.visible);
  snore(a, false, 2, false);
  assert(!a.snores.visible);
});
