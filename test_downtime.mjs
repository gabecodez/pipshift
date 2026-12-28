import test from "node:test";
import assert from "node:assert/strict";
import { Group, Vector3 } from "three";
import { kitchenSchedule, offDuty, deskBreak, relax, wakeUp } from "./src/downtime.mjs";
import { loungePath, sofas, arcadeWest, arcadeEast } from "./src/navigation.mjs";
import { restOnSofa } from "./src/lounge.mjs";

test("only quiet desks and acknowledged open sessions can relax", () => {
  const idle = {state:"idle"};
  assert(offDuty(idle));
  assert(offDuty({state:"done"}, false));
  assert(!offDuty({state:"done"}, true));
  for (const field of ["closed","meeting","question","dispute","outing","compacting"])
    assert(!offDuty({...idle, [field]:true}));
  assert(!offDuty({...idle, talkingTo:0}));
  for (const state of ["working","help","thinking","active"])
    assert(!offDuty({state}));
});

test("naps are brief and staggered, and work interrupts them immediately", () => {
  for (const slot of [0, 1, 4, 9]) {
    const actor = {};
    const poses = Array.from({length:80}, () => deskBreak(actor, true, 1, slot, false));
    assert.equal(poses.filter(p => p === "nap").length, 6);
    assert(poses.includes("stretch") && poses.includes("look"));
    assert.notEqual(poses[0], "nap");
  }
  const actor = {quietTime:48};
  assert(!deskBreak(actor, false, 1, 0, false));
  assert(!deskBreak(actor, true, 1, 0, true));
  assert.equal(deskBreak(actor, true, 0.1, 0, false), "look");
});

test("idle workers rotate through rooms, leaving occupied desks alone", () => {
  const schedule = kitchenSchedule();
  const eligible = i => i !== 1;
  assert(!schedule(3, 0, eligible));
  const trips = [6, 27, 48, 69, 90].map(t => schedule(3, t, eligible));
  assert.deepEqual(trips.map(trip => trip.i), [0, 2, 0, 2, 0]);
  assert.deepEqual(trips.map(trip => trip.activity), ["water","Mint couch","snack","Arcade","Peach couch"]);
  assert(!schedule(3, 91, eligible));
  assert.equal(schedule(3, 91, eligible, "Arcade").i, 2);
});

test("a sitter faces into the lounge from each cushion and the arcade is beyond the divider", () => {
  const home = new Vector3(-2.62, 0, -2.73);
  const arcade = loungePath(home).at(-1);
  assert(arcade.x > arcadeWest && arcade.x < arcadeEast);
  const [a,b] = sofas;
  assert.equal(a.dx*b.dx + a.dz*b.dz, 0);
  for (const [i, seat] of sofas.entries()) {
    const person = { p:new Group(), head:new Group(), body:new Group(),
      hands:[new Group(),new Group()], feet:[new Group(),new Group()] };
    person.p.position.copy(loungePath(home,i).at(-1));
    restOnSofa(person, 4, false, i);
    assert(Math.abs(person.p.position.x - seat.x - seat.dx * 0.35) < 1e-6);
    assert(Math.abs(person.p.position.z - seat.z - seat.dz * 0.35) < 1e-6);
  }
});

test("both nods recover before the lids close and an interruption cancels sleep", () => {
  const actor = {quietTime:40};
  const robot = { head:new Group(), eyes:[new Group(),new Group()] };
  const lid = dt => {
    const state = deskBreak(actor, true, dt, 0, false);
    assert.equal(state, "doze");
    relax(robot, state, actor.quietTime);
    return robot.eyes[0].scale.y;
  };
  assert.equal(lid(0), 1);
  assert(lid(1.25) < lid(1.25));
  assert(lid(1.25) < lid(1.25));
  assert(lid(1.99) < 0.11);
  assert.equal(deskBreak(actor, true, 0.02, 0, false), "nap");
  const interrupted = {quietTime:46.95};
  assert(!deskBreak(interrupted, false, 0.1, 0, false));
  assert.equal(deskBreak(interrupted, true, 0.1, 0, false), "look");
});

test("wake animation stretches after a nap and keeps hands free on interruption", () => {
  const rig = () => ({ head:new Group(), body:new Group(), mouth:new Group(),
    eyes:[new Group(),new Group()], hands:[new Group(),new Group()] });
  for (const quick of [true,false]) {
    const actor = {}, asleep = rig();
    asleep.eyes[0].scale.y = 0.08;
    asleep.head.rotation.x = 0.32;
    wakeUp(asleep, actor, "nap", 0.05, false);
    const start = rig();
    const pose = quick ? undefined : "look";
    wakeUp(start, actor, pose, 0.2, false);
    assert(start.body.position.y > 0.15 && start.eyes[0].scale.y > 1.25);
    if (quick) assert.equal(start.hands[0].position.y,0);
    const later = rig();
    wakeUp(later, actor, pose, 0.58, false);
    if (quick) assert.equal(actor.waking, null);
    else assert(later.hands[0].position.y > 1 && later.eyes[0].scale.y < 0.2);
    wakeUp(rig(), actor, pose, 1, false);
    assert.equal(actor.waking, null);
  }
});
