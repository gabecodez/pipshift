import assert from "node:assert/strict";
import test from "node:test";
import { Group, Matrix4, Vector3 } from "three";
import { Keyboard } from "./src/keyboard.mjs";

function desk() {
  const parent = new Group();
  parent.scale.x = 0.95;
  parent.position.set(5, 0, -3);
  const keys = new Keyboard(parent);
  const rigs = [0, 1, 2].map(i => {
    const p = new Group(), body = new Group(), head = new Group();
    const hands = [new Group(), new Group()];
    p.add(body);
    body.add(head, ...hands);
    p.position.copy(parent.position).add(new Vector3([-1.33, -0.44, 1.05][i], i === 2 ? 0 : 1.235, i === 2 ? 0.62 : 0.93));
    p.rotation.y = [2.28, 3.43, -1.91][i];
    p.scale.setScalar(i === 2 ? 1 : 0.52);
    return { p, body, head, hands };
  });
  const tips = slot => rigs[slot].hands.map(h => keys.board.worldToLocal(h.getWorldPosition(new Vector3())));
  let time = 0;
  function step(slots, { dt = 1/30, reduce = false, occupied = false } = {}) {
    time += dt;
    keys.begin();
    keys.occupied = occupied;
    for (const slot of slots) {
      const worker = rigs[slot];
      worker.body.rotation.x = worker.head.rotation.x = 0;
      worker.hands.forEach((h, i) => h.position.set(i ? 0.4 : -0.4, 1.2, 0.4));
      keys.use(worker, worker, slot, time + slot * 0.37);
    }
    return keys.animate(dt, reduce);
  }
  return { keys, rigs, tips, step };
}

test("only a grounded typist can pull, with both hands planted through the slide", () => {
  for (const slots of [[2, 0], [0], [1, 0]]) {
    const { keys, step, tips } = desk();
    const holder = slots[0];
    for (let i = 0; i < 6; i++) {
      assert.equal(step(slots), false);
      assert.equal(keys.position, 0);
    }
    const grip = tips(holder);
    for (let i = 0; i < 12; i++) {
      const before = keys.position;
      assert.equal(step(slots), false);
      assert(keys.position > before);
      assert(!keys.depth.some(Boolean));
      assert.equal(keys.board.scale.x, 1);
      tips(holder).forEach((tip, j) => assert(tip.distanceTo(grip[j]) < 1e-6));
    }
    for (let i = 0; i < 8; i++) step(slots);
    assert.equal(keys.position, 1);
    assert.equal(keys.pull, null);
    for (let i = 0; i < 30; i++) step([]);
    assert.equal(keys.position, 1);
    for (let i = 0; i < 30; i++) step([2], {occupied:true});
    assert.equal(keys.position, 1);
    for (let i = 0; i < 30; i++) step([2]);
    assert.equal(keys.position, 0);
  }
});

test("an interrupted slide stays put until a fresh grip, even if a different worker takes over", () => {
  const { keys, step } = desk();
  for (let i = 0; i < 12; i++) step([0]);
  const held = keys.position;
  assert(held > 0 && held < 1);
  step([0], {dt:0});
  for (let i = 0; i < 30; i++) step([]);
  for (let i = 0; i < 5; i++) step([1]);
  assert.equal(keys.position, held);
  for (let i = 0; i < 30; i++) step([1]);
  assert.equal(keys.position, 1);
});

test("every depressed key follows a palm and springs back when typing stops", () => {
  for (const slots of [[2], [0, 1, 2], [0], [1]]) {
    const { keys, step, tips, rigs } = desk();
    const touched = new Set();
    for (let i = 0; i < 140; i++) {
      step(slots);
      for (const [index, press] of keys.depth.entries()) {
        const m = new Matrix4();
        keys.caps.getMatrixAt(index, m);
        const pos = new Vector3().setFromMatrixPosition(m);
        assert(Math.abs(pos.y - (0.082 - press * 0.052)) < 1e-6);
        if (!press) continue;
        pos.y += 0.035;
        assert(slots.some(slot => tips(slot).some((tip, hand) => {
          tip.y -= slot === 2 ? 0.19 : 0.099;
          if (tip.distanceTo(pos) > 1e-5) return false;
          touched.add(slot * 2 + hand);
          return true;
        })));
      }
    }
    assert.equal(touched.size, slots.length * 2);
    if (slots.length === 3) assert(rigs[2].body.rotation.x > 0.1);
    assert.equal(step([]), false);
    assert(!keys.depth.some(Boolean));
    assert(!keys.caps.instanceMatrix.array.some(Number.isNaN));
  }
});

test("reduced motion keeps a shared pose without keystrokes or a prolonged pull", () => {
  const { keys, step } = desk();
  for (let i = 0; i < 10; i++) step([0, 2]);
  step([0, 2], {reduce:true});
  assert.equal(keys.position, 1);
  assert(!keys.pull && !keys.depth.some(Boolean));
});
