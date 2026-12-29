import { lapWork } from "./src/laptop.mjs";
import assert from "node:assert/strict";
import test from "node:test";
import { Group, Vector3 } from "three";
import { climb, keyTurns, onDesk } from "./src/mini-keys.mjs";
import { Keyboard } from "./src/keyboard.mjs";
import {
  layout,
  miniHome,
  miniScale,
  OfficeTraffic,
  columns,
  rowZ,
} from "./src/navigation.mjs";
import { runRoundups } from "./src/roundup.mjs";

test("two siblings keep their keyboard spots while the others work on laptops", () => {
  const parent = { id: 0, state: "active" };
  const crew = Array.from({length:5}, (_,i) => ({ id:i+1, parentId:0, state:"working" }));
  const all = [parent, ...crew], seating = layout(all), room = new OfficeTraffic();
  const seat = [columns[0], rowZ(0)];
  room.add(0, new Vector3(-2.62, 0, -2.73), 1);
  const requests = crew.map(a => {
    const { bay, slot } = seating.slots.get(a.id);
    assert.equal(bay, 0);
    const actor = room.add(a.id, miniHome(seat, slot), miniScale);
    assert(actor.visible);
    return { actor, typing: true, spot: slot };
  });
  const typed = new Set();
  for (let i=0; i<500; i++) {
    if (i === 115) requests.reverse();
    const turns = keyTurns(requests, []);
    const perches = new Set();
    for (const { actor } of requests) {
      const perch = climb(actor, actor.home, 0, turns.get(actor), turns.has(actor), 0.05, false);
      if (!perch) continue;
      assert(!perches.has(perch.slot));
      assert([0,1].includes(perch.slot));
      perches.add(perch.slot);
      if (perch.typing) typed.add(actor);
    }
  }
  assert.equal(typed.size, 2);
  assert.equal(keyTurns(requests, []).size, 2);
  assert.equal(seating.desks, 1);
  assert.equal(runRoundups(all, seating, room, 6, false, new Set()).size, 0);
});

test("walking, leaving and reduced motion never produce phantom typing", () => {
  const home = miniHome([0, 0], 0);
  const actor = { home, position: home.clone(), visible: true, leg: "in" };
  const advance = (wants, reduce = false) =>
    climb(actor, home, 0, 0, wants, 0.05, reduce);
  assert.equal(advance(true), null);
  actor.leg = null;
  assert.equal(advance(false), null);
  assert(advance(true, true).typing);
  assert.equal(advance(false, true), null);
  actor.visit = { key: "wander" };
  assert.equal(advance(true), null);
  delete actor.visit;
  assert(advance(true, true).typing);
  assert.equal(climb(actor, home, null, null, false, 0.46, false), null);
});

test("a slip lands in the reserved spot and only a working mini springs back", () => {
  for (const resume of [true, false]) {
    const seat = [0, 0],
      home = miniHome(seat, 0);
    const a = { home, position: home.clone(), visible: true, balanceIn: 0 };
    const pair = () => [new Group(), new Group()];
    const worker = {
      p: new Group(),
      head: new Group(),
      body: new Group(),
      eyes: pair(),
      hands: pair(),
      feet: pair(),
      mouth: new Group(),
    };
    const step = (work) => climb(a, home, 0, 0, work, 0.05, false);
    let plan;
    for (let i = 0; i < 12 && plan?.slip == null; i++) plan = step(true);
    assert.equal(plan.slip, 0);
    for (let i = 0; i < 21; i++) {
      plan = step(resume);
      assert(!plan.typing);
      worker.p.position.copy(a.position);
      onDesk(worker, plan, seat, i * 0.05, false);
      assert(worker.p.position.y >= 0);
      assert(a.position.equals(home));
    }
    assert(worker.p.position.equals(home));
    for (let i = 0; i < 12; i++) plan = step(resume);
    if (resume) assert(plan.typing && a.balanceIn > 30);
    else assert.equal(plan, null);
  }
});

test("reduced motion never starts a fall and can stop one in progress", () => {
  const home = miniHome([0, 0], 1);
  const a = { home, position: home.clone(), visible: true, balanceIn: 0 };
  const step = (reduce) => climb(a, home, 0, 1, true, 0.1, reduce);
  assert(step(true).typing);
  assert.equal(step(false).slip, 0);
  assert(step(true).typing);
  assert.equal(a.perch.slip, undefined);
});

test("waiting minis keep their perch without typing or starting a new climb", () => {
  const home = miniHome([0,0], 0);
  const actor = {home, position: home.clone(), visible:true};
  const watch = () => climb(actor, home, 0, 0, false, 0.4, false, true);
  assert.equal(watch(), null);
  assert(climb(actor, home, 0, 0, true, 0.5, false).typing);
  const wait = watch();
  assert(wait.watching && !wait.typing && wait.amount === 1);
});

test("both perches and all four shared keyboard corners fit the original tabletop", () => {
  const keys = new Keyboard(new Group());
  keys.place(1);
  for (const x of [-0.515, 0.515]) for (const z of [-0.235, 0.235]) {
    const corner = keys.board.localToWorld(new Vector3(x, 0, z));
    assert(corner.x >= -2.14 && corner.x <= 0.04 && Math.abs(corner.z) <= 1.1);
  }
  for (const slot of [0, 1]) {
    const p = new Group(), body = new Group(), feet = [new Group(), new Group()];
    p.add(body, ...feet);
    p.scale.setScalar(0.52);
    const worker = { p, body, feet, head: new Group(), hands: [new Group(), new Group()] };
    for (let i = 0; i < 100; i++) {
      p.position.copy(miniHome([0, 0], slot));
      onDesk(worker, {slot, amount: 1, typing: true}, [0, 0], i / 10, false);
      const planted = feet[1 - slot].getWorldPosition(new Vector3());
      assert(planted.z < 1.1 && planted.z > 0.65);
      assert(planted.x > -2.14 * 0.95 && planted.x < 0);
      assert.equal(p.position.y, 1.235 + 1.03 * Math.sin(Math.PI));
    }
  }
});

test("a laptop opens, pauses between tool calls and stays off a reused rig", () => {
  const worker = { p: new Group(), body: new Group(), head: new Group(),
    hands: [new Group(), new Group()], feet: [new Group(), new Group()] };
  const actor = {};
  lapWork(worker, actor, 1, 0.1, false, true, false);
  const { base, hinge, keys } = worker.laptop;
  assert(base.visible && !actor.laptopTyping && hinge.rotation.x < 0);
  lapWork(worker, actor, 2, 0.35, false, true, false);
  assert(actor.laptopTyping && hinge.rotation.x > 0);
  assert.notEqual(keys[0].position.y, keys[1].position.y);
  lapWork(worker, actor, 3, 0.1, false, true, true);
  assert(!actor.laptopTyping && base.visible);
  assert.equal(keys[0].position.y, keys[1].position.y);
  lapWork(worker, {}, 4, 0, false, false, false);
  assert(!base.visible);
  lapWork(worker, {}, 5, 0, true, true, false);
  assert(base.visible && hinge.rotation.x > 0);
  assert.equal(keys[0].position.y, keys[1].position.y);
});
