import assert from "node:assert/strict";
import test from "node:test";
import { Group, Vector3 } from "three";
import { backrest, cushion, sit } from "./src/chair.mjs";
import { OfficeTraffic, kitchenPath } from "./src/navigation.mjs";

const home = new Vector3(-2.62, 0, -2.73);
function robot() {
  const p = new Group(),
    body = new Group(),
    feet = [new Group(), new Group()];
  p.add(body, ...feet);
  return { home, p, body, feet };
}

test("shoes and jacket clear the cushion and backrest throughout the hop in both directions", () => {
  const worker = robot();
  const top = cushion.y + cushion.height / 2,
    front = cushion.z + cushion.depth / 2;
  for (const angle of [0, Math.PI]) {
    for (let frame = 0; frame <= 200; frame++) {
      const d = frame / 100;
      const position = home.clone();
      position.z += d;
      worker.p.position.copy(position);
      worker.p.rotation.y = angle;
      worker.body.position.y = -0.57;
      worker.feet.forEach((f, i) =>
        f.position.set(i ? 0.26 : -0.26, 0.2, i ? 0.26 : -0.26),
      );
      sit(worker, { angle, position, home, scale: 1 });
      const yaw = worker.p.rotation.y;
      const sin = Math.abs(Math.sin(yaw)),
        cos = Math.abs(Math.cos(yaw));
      const rear = d - 0.63 * cos - 0.63 * sin;
      assert(rear > backrest.z + backrest.depth / 2);
      if (rear < front) assert(worker.body.position.y + 0.785 >= top);
      for (const shoe of worker.feet) {
        const heel =
          shoe.getWorldPosition(new Vector3()).z -
          home.z -
          0.255 * cos -
          0.215 * sin;
        if (heel < front) assert(shoe.position.y - 0.195 >= top);
        if (heel < 0.7) assert(shoe.position.y - 0.195 > 0.26);
      }
    }
  }
});

test("the chair finishes turning before travel starts, including a mid-turn disconnect", () => {
  const office = new OfficeTraffic(),
    worker = robot();
  const actor = office.add("agent", home, 1, false);
  worker.p.rotation.y = -1.9;
  sit(worker, actor);
  const visit = { key: "water", path: kitchenPath(home, false) };
  for (let i = 0; i < 5; i++) {
    if (i === 2) office.depart("agent");
    office.update(actor, home, visit, 0.05);
    sit(worker, actor);
    assert(actor.position.equals(home));
    assert.equal(worker.p.rotation.y, actor.seatYaw);
  }
  assert.equal(actor.seatYaw, 0);
  office.update(actor, home, null, 0.05);
  assert(actor.position.z > home.z);
});

test("a mini or an agent waiting at the end of an aisle stays on the floor", () => {
  for (const props of [{ scale: 0.52 }, { scale: 1, staged: true }]) {
    const worker = robot();
    worker.body.position.y = -0.57;
    sit(worker, { position: home, home, ...props });
    assert.equal(worker.body.position.y, -0.57);
  }
});
