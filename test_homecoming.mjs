import test from "node:test";
import assert from "node:assert/strict";
import { Group, Vector3 } from "three";
import { OfficeTraffic, columns, rowZ, chairX, chairZ, miniHome, playPath } from "./src/navigation.mjs";
import { approachChair, enterDoor, queueReturns } from "./src/homecoming.mjs";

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
    office.update(manager, chair, null, 0.05);
    if (!pending.size) break;
    assert(manager.position.equals(chair));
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
