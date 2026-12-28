import assert from "node:assert/strict";
import test from "node:test";
import { Group, Vector3 } from "three";
import { climb, onDesk, shareKeys } from "./src/mini-keys.mjs";
import {
  layout,
  miniHome,
  OfficeTraffic,
  columns,
  rowZ,
} from "./src/navigation.mjs";
import { runRoundups } from "./src/roundup.mjs";

test("five typing siblings share one keyboard per bay and keep their landing spots", () => {
  const parent = { id: 0, state: "active" };
  const crew = Array.from({ length: 5 }, (_, i) => ({
    id: i + 1,
    parentId: 0,
    state: "working",
  }));
  const all = [parent, ...crew],
    seating = layout(all),
    room = new OfficeTraffic();
  const keyboards = new Map();
  room.add(0, new Vector3(-2.62, 0, -2.73), 1);
  for (const mini of crew) {
    const { bay, slot } = seating.slots.get(mini.id);
    const seat = [columns[bay % 2], rowZ(Math.floor(bay / 2))];
    const home = miniHome(seat, slot);
    const actor = room.add(mini.id, home, 0.52);
    assert.equal(climb(actor, home, bay, slot, true, 0.2, false).typing, false);
    const perch = climb(actor, home, bay, slot, true, 0.27, false);
    assert(perch.typing);
    if (!keyboards.has(bay)) keyboards.set(bay, new Group());
    const keys = keyboards.get(bay);
    shareKeys(keys, perch.amount);
    const p = new Group(),
      body = new Group(),
      hands = [new Group(), new Group()];
    p.position.copy(home);
    p.scale.setScalar(0.52);
    p.add(body);
    body.add(...hands);
    onDesk(
      { p, body, hands, feet: [new Group(), new Group()], head: new Group() },
      perch,
      seat,
      1,
      false,
    );
    for (const hand of hands) {
      const tip = hand.getWorldPosition(new Vector3());
      assert(Math.abs(tip.x - seat[0] - keys.position.x * 0.95) < 0.95);
      assert(Math.abs(tip.z - seat[1] - keys.position.z) < 0.235);
    }
    assert(actor.position.equals(home));
    assert(p.position.y > 1.2);
  }
  assert.equal(keyboards.size, 3);
  for (const t of [0, 2, 6])
    assert.equal(runRoundups(all, seating, room, t, false, new Set()).size, 0);
  const first = room.actors.get(1);
  assert.equal(climb(first, first.home, 0, 0, false, 0.1, false).typing, false);
  assert.equal(climb(first, first.home, 0, 0, false, 0.4, false), null);
  assert(room.actors.get(2).perch.typing);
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
  const keys = new Group();
  shareKeys(keys, 1);
  shareKeys(keys, 0);
  assert.equal(keys.scale.x, 1);
  assert.equal(keys.rotation.y, 1.28);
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
