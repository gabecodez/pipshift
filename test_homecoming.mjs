import test from "node:test";
import assert from "node:assert/strict";
import { Group, Vector3 } from "three";
import { OfficeTraffic, columns, rowZ, chairX, chairZ, miniHome, playPath } from "./src/navigation.mjs";
import { approachChair, beginPop, enterDoor, hatchQueue, hatchVisit, hatchYaw, queueReturns, reversePop } from "./src/homecoming.mjs";

function model(scene) {
  const p = new Group(), body = new Group();
  scene.add(p);
  p.add(body);
  return { p, body, head: new Group(), hands: [new Group(), new Group()],
    feet: [new Group(), new Group()] };
}

test("siblings from a shared desk and an overflow row enter one at a time before the manager exits", () => {
  const scene = new Group(), host = model(scene), office = new OfficeTraffic();
  const chair = new Vector3(columns[0] + chairX, 0, rowZ(0) + chairZ);
  const manager = office.add(0, chair, 1, false);
  host.p.position.copy(chair);
  host.p.rotation.y = 0.644;
  const crew = [1, 2, 3].map((id, i) => {
    const home = miniHome([columns[0], rowZ(i === 2 ? 1 : 0)], i % 2);
    const actor = office.add(id, home, 0.52, false);
    if (i === 2)
      office.update(actor, home, {key: "play", path: playPath(home, 0, "neighbor")}, 0.1);
    assert.equal(office.detach(id), actor);
    assert(!actor.exiting);
    return { ...model(scene), parentId: 0, active: true, actor, elapsed: 0 };
  });
  office.depart(0);
  const finished = [];
  for (let tick = 0; tick < 800; tick++) {
    const pending = queueReturns(crew);
    manager.exiting = !pending.has(0);
    office.update(manager, chair, pending.size ? hatchVisit(manager) : null, 0.05);
    if (!pending.size && manager.leg === "out") break;
    host.p.position.copy(manager.position);
    host.p.rotation.y = hatchYaw;
    for (const d of crew) {
      if (!d.active) continue;
      const a = d.actor;
      if (pending.get(0) === d) approachChair(d, manager, office.traffic);
      office.update(a, a.home, d.approach, 0.05);
      assert.notEqual(a.leg, "out");
      if (!d.approach || a.leg) continue;
      assert.equal(pending.get(0), d);
      const done = enterDoor(d, host, 0.05);
      if (d.elapsed > 0.8 && d.elapsed < 1.1) {
        assert(host.hatch.hinge.rotation.y < -1.5);
        assert(manager.position.distanceTo(chair) > 1.85);
        assert(d.p.position.z > manager.position.z);
        assert(d.p.position.y > 0);
      }
      if (done) {
        assert.equal(d.p.scale.x, 0);
        assert.equal(host.hatch.frame.scale.x, 0);
        finished.push(d);
        d.active = false;
        office.traffic.remove(a);
      }
    }
  }
  assert.equal(finished.length, 3);
  assert.equal(office.traffic.claims.size, 1);
  assert.equal(manager.leg, "out");
});

test("minis emerge into the aisle only after the manager stands and never cross the chair", () => {
  const office = new OfficeTraffic(), scene = new Group(), host = model(scene);
  const chair = new Vector3(columns[0] + chairX, 0, rowZ(0) + chairZ);
  const manager = office.add("boss", chair, 1, false);
  const child = office.add("baby", miniHome([columns[0], rowZ(0)], 0), 0.52, true);
  const mini = { ...model(scene), actor: child };
  const start = () => beginPop(child, manager, office.traffic);
  const step = () => office.update(manager, chair, hatchVisit(manager), 0.05);
  assert(!start());
  step();
  assert(!start());
  for (let i = 0; i < 60 && manager.leg; i++) step();
  assert(start());
  host.p.position.copy(manager.position);
  host.p.rotation.y = hatchYaw;
  const size = [];
  for (let frame = 0; frame < 60; frame++) {
    const done = enterDoor(mini, host, 0.05, child.pop);
    assert(host.hatch.frame.position.z < 0);
    assert(mini.p.position.z >= manager.position.z);
    assert(mini.p.position.distanceTo(chair) > 1.85);
    size.push(mini.p.scale.x);
    if (done) break;
  }
  assert.equal(size[0], 0);
  assert.equal(size.at(-1), child.scale);
  assert(mini.p.position.equals(child.position));
  assert.equal(host.hatch.frame.scale.x, 0);
  for (let frame = 0; frame < 80; frame++) {
    office.update(child, child.home, null, 0.05);
    assert(child.position.distanceTo(chair) > 1.85);
    assert.notEqual(child.leg, "in");
  }
  assert(child.position.equals(child.home));
  assert.equal(child.visit, null);
});

test("a crossing owns the back door across reorder, early close and reduced motion", () => {
  const office = new OfficeTraffic(), scene = new Group(), host = model(scene);
  const kids = ["a", "b"].map(id => ({id, parentId:"boss"}));
  const waiting = new Set(["b", "a"]);
  const closed = {active:true, parentId:"boss"};
  const queue = reduce => hatchQueue(kids, waiting, office.actors, [closed], reduce);
  assert.equal(queue(false).returning.get("boss"), closed);
  const manager = office.add("boss", new Vector3(), 1, false);
  office.update(manager, manager.home, hatchVisit(manager), 0, true);
  host.p.position.copy(manager.position);
  host.p.rotation.y = hatchYaw;
  const actor = office.add("b", new Vector3(-3,0,1.52), 0.52, true);
  assert(beginPop(actor, manager, office.traffic));
  assert.equal(queue(false).popping.get("boss"), "b");
  assert.equal(queue(false).returning.size, 0);
  assert.equal(queue(true).popping.size, 0);
  const child = { ...model(scene), actor };
  enterDoor(child, host, 1.2, actor.pop);
  const before = child.p.position.clone(), size = child.p.scale.x;
  reversePop(child, actor, office.traffic);
  enterDoor(child, host, 0);
  assert(child.p.position.distanceTo(before) < 1e-6);
  assert.equal(child.p.scale.x, size);
  assert(enterDoor(child, host, 1.3));
  assert.equal(child.p.scale.x, 0);
});
