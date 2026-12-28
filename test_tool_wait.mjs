import test from "node:test";
import assert from "node:assert/strict";
import { Vector3 } from "three";
import { OfficeTraffic, columns, chairX, chairZ, rowZ } from "./src/navigation.mjs";
import { planBreak, stillWaiting, typeCall } from "./src/tool-wait.mjs";
import { contextTrip } from "./src/lounge.mjs";
import { deskPose } from "./src/activity.mjs";

test("context replacement suspends typing and allows a single arcade visit", () => {
  const { room, actor, agent, home } = setup();
  assert(!contextTrip(actor, agent, room.traffic));
  agent.compacting = true;
  assert.equal(deskPose(agent), "neutral");
  const trip = contextTrip(actor, agent, room.traffic);
  assert(trip.lounge && trip.handoff);
  const request = { key:"break", speed:6.5, path:trip.path, reserveReturn:true };
  for (let i=0; i<260; i++) room.update(actor, home, request, 0.05);
  assert(actor.position.equals(trip.path.at(-1)));
  for (let i=0; i<300; i++) room.update(actor, home, null, 0.05);
  assert(actor.position.equals(home));
  assert(!contextTrip(actor, agent, room.traffic));
  agent.compacting = false;
  assert.equal(deskPose(agent), "typing");
});

function setup(row = 0) {
  const room = new OfficeTraffic();
  const home = new Vector3(columns[0] + chairX, 0, rowZ(row) + chairZ);
  const actor = room.add("manager", home, 1);
  const agent = { state: "working", toolEvent: "first", toolWaitUntil: 60000 };
  const plan = (now = 0) => planBreak(actor, agent, { gym:true, kitchen:true }, room.traffic, now);
  return { room, actor, agent, home, plan };
}

test("waits need actual typing, a known round trip and an unblocked path", () => {
  const { room, actor, agent, plan } = setup();
  typeCall(actor, agent, false, 4);
  typeCall(actor, agent, true, 1.9);
  assert(!plan());
  typeCall(actor, agent, true, 0.2);
  assert(!plan(55000));
  assert(!planBreak(actor, { ...agent, toolWaitUntil: undefined }, { gym:true }, room.traffic, 0));
  room.traffic.park("other", actor.home);
  assert(!plan());
  room.traffic.remove("other");
  const trip = plan();
  assert(trip.gym && stillWaiting(trip, agent, 5000));
  assert(!stillWaiting(trip, agent, 59000));
  assert(!stillWaiting(trip, { ...agent, toolEvent:"second" }, 5000));
  assert(!stillWaiting(trip, { ...agent, state:"active" }, 5000));
  assert(!plan(), "only one outing per call");
});

test("shorter waits fit only a snack, and long routes can rule that out", () => {
  for (const row of [0, 9]) {
    const { actor, agent, plan } = setup(row);
    typeCall(actor, agent, true, 2);
    const trip = plan(32000);
    if (row === 0) assert(trip.snack);
    else assert(!trip);
  }
});

test("an early result turns a walker around without jumping across the office", () => {
  const { actor, agent, plan, room, home } = setup();
  typeCall(actor, agent, true, 2);
  const trip = plan();
  const request = { key:"break", path:trip.path, reserveReturn:true };
  for (let i = 0; i < 32; i++) room.update(actor, home, request, 0.05);
  const midway = actor.position.clone();
  assert.equal(actor.leg, "visit");
  room.update(actor, home, null, 0.05);
  assert.equal(actor.leg, "return");
  assert(midway.distanceTo(actor.position) < 0.3);
  for (let i = 0; i < 120; i++) room.update(actor, home, null, 0.05);
  assert(actor.position.equals(home));
  assert.equal(actor.visit, null);
});

test("a tool without a safe break window gets one typing burst and a quiet wait", () => {
  const { actor, agent, plan } = setup();
  delete agent.toolWaitUntil;
  assert.equal(typeCall(actor, agent, true, 1.9), false);
  assert(typeCall(actor, {...agent}, true, 0.2));
  assert(!plan());
  assert(typeCall(actor, agent, false, 4));
  assert.equal(typeCall(actor, {...agent, toolEvent:"next"}, true, 0.1), false);
  assert.equal(typeCall(actor, {...agent, state:"idle"}, false, 1), false);
  assert(!actor.toolWait);
  const shell = {state:"working", terminal:{input:"npm test"}};
  assert(typeCall(actor, shell, true, 2));
  assert(!typeCall(actor, { state:"working" }, true, 4), "ordinary coding continues");
});
