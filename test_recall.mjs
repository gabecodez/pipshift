import test from "node:test";
import assert from "node:assert/strict";
import { OfficeTraffic, kitchenPath, miniHome, columns, rowZ, layout } from "./src/navigation.mjs";
import { Vector3 } from "three";
import { runRoundups } from "./src/roundup.mjs";

const seat = [columns[0], rowZ(0)];
const home = new Vector3(seat[0] + 1.05, 0, seat[1] + 0.62);

test("a whistle reverses the traveled part of a visit and holds after arrival", () => {
  const office = new OfficeTraffic();
  const a = office.add("a", home, 1);
  const trip = { key:"meeting", path:kitchenPath(home, false) };
  for (let i = 0; i < 24; i++) office.update(a, home, trip, 0.05);
  assert.equal(a.leg, "visit");
  const start = a.position.clone();
  office.recall.ring();
  office.update(a, home, null, 0.05);
  assert.equal(a.leg, "return");
  assert(start.distanceTo(a.position) <= 0.3);
  for (let i = 0; i < 120; i++) {
    office.recall.tick(office.actors, 0.05);
    office.update(a, home, null, 0.05);
  }
  assert(a.position.equals(home) && !a.visit && !a.leg);
  assert(office.recall.active);
  office.recall.ring();
  office.recall.tick(office.actors, 7);
  assert(office.recall.active);
  office.recall.tick(office.actors, 1);
  assert(!office.recall.active);
});

test("idle minis explore, snack and drink while the manager works", () => {
  const office = new OfficeTraffic();
  const lead = { id:0, state:"working" }, child = { id:1, parentId:0, state:"idle" };
  const roster = [lead,child], seats = layout(roster);
  const parent = office.add(0, home, 1);
  const floor = miniHome(seat, 0);
  const mini = office.add(1, floor, 0.52);
  const seen = new Set();
  const step = (t, kitchen=true, recall=false) => {
    const plans = runRoundups(roster, seats, office, t, false, new Set(), false, { kitchen, recall });
    assert(!plans.has(0));
    const visit = plans.get(1);
    if (visit?.eating > 0.5) seen.add(visit.treat);
    office.update(mini, floor, visit?.request, 0.05);
    assert(parent.position.equals(home));
    return visit;
  };
  for (let n=0; n<2400; n++) step(n/20);
  assert.deepEqual([...seen], ["snack","water"]);
  for (let n=2400; n<2700; n++) assert(!step(n/20,true,true));
  assert(mini.position.equals(floor));
  for (let n=2700; n<5500; n++) assert(!step(n/20,false)?.treat);
  child.state = "working";
  for (let n=5500; n<5700; n++) assert(!step(n/20));
  assert(mini.position.equals(floor));
});
