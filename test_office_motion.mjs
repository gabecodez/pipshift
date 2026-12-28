import assert from "node:assert/strict";
import test from "node:test";
import { Vector3, Group, MeshStandardMaterial } from "three";
import { DoorSensor, buildEntrance } from "./src/entrance.mjs";
import { OfficeTraffic, floorEnd, exitPath } from "./src/navigation.mjs";
import { Disputes, protest } from "./src/disputes.mjs";
import { partyAge, canDance } from "./src/social.mjs";
import { settings } from "./src/upgrades.mjs";
const home = new Vector3(-2.62, 0, -2.73);
function advance(office, a, steps) {
  for (let i = 0; i < steps; i++) {
    if (a.exiting && !a.visible) break;
    office.door.advance(0.05);
    office.update(a, home, null, 0.05);
  }
}

test("entrance waits for the doors and a refresh restores an occupied chair silently", () => {
  const room = new OfficeTraffic();
  room.door = new DoorSensor();
  const a = room.add("A", home, 1, true);
  advance(room, a, 3);
  assert.equal(a.visible, false);
  assert(room.door.opening > 0);
  advance(room, a, 140);
  assert(a.position.equals(home));
  assert.equal(room.door.opening, 0);
  const restored = new OfficeTraffic();
  restored.door = new DoorSensor();
  const b = restored.add("B", home, 1, false);
  advance(restored, b, 2);
  assert(b.visible && b.position.equals(home));
  assert.equal(restored.door.hold, 0);
});

test("finished workers linger off the aisle then leave or return when their session resumes", () => {
  for (const resume of [false, true]) {
    const room = new OfficeTraffic();
    room.door = new DoorSensor();
    const a = room.add("A", home, 1, false);
    room.depart("A", true);
    advance(room, a, 90);
    assert(a.rest > 0 && a.visible);
    assert.equal(room.traffic.claims.get(a).path.length, 1);
    assert(a.position.distanceTo(home) > 2);
    if (resume) room.resume("A", a);
    advance(room, a, 340);
    assert.equal(a.visible, resume);
    if (resume) assert(a.position.equals(home));
    assert.equal(room.traffic.claims.size, Number(resume));
  }
});
test("office parties recur and give way to questions, meetings and reduced motion", () => {
  for (const t of [92, 392, 692]) assert.equal(partyAge(t, false, false), 2);
  for (const t of [0, 88, 98, 386])
    assert.equal(partyAge(t, false, false), null);
  assert.equal(partyAge(92, false, true), null);
  assert.equal(partyAge(36, true, false), 1);
  const a = { state: "idle" };
  assert(canDance(a));
  for (const change of [
    { state: "active" },
    { state: "working" },
    { state: "thinking" },
    { state: "done" },
    { meeting: "review" },
    { question: "Help?" },
    { outing: {} },
    { talkingTo: 0 },
  ])
    assert(!canDance({ ...a, ...change }));
});
test("a room conflict is a single ten-second animation, preserving the booking", () => {
  const disputes = new Disputes();
  const roster = [
    { id: 1, project: "A", state: "active", meeting: "review", venue: "a" },
    {
      id: 2,
      project: "B",
      state: "working",
      dispute: { id: "X", host: 1, venue: "a" },
    },
  ];
  const before = structuredClone(roster);
  const at = (t) => disputes.update(roster, settings(), t, false);
  const trip = at(1).get(1);
  assert.equal(trip.host, 0);
  trip.event.arrived = 5;
  assert.equal(at(8).size, 1);
  assert.equal(at(14.99).size, 1);
  assert.equal(at(15).size, 0);
  assert.equal(at(16).size, 0);
  assert.deepEqual(roster, before);
});

test("paper arcs to the other speaker, bursts into stars and changes hands", () => {
  const pair = () => [new Group(), new Group()];
  const robot = {
    p: new Group(),
    body: new Group(),
    head: new Group(),
    mouth: new Group(),
    hands: pair(),
    eyes: pair(),
    feet: pair(),
  };
  robot.p.add(robot.body);
  robot.body.add(...robot.hands);
  robot.p.position.set(14, 0, 1);
  robot.p.rotation.y = Math.PI / 2;
  const target = new Vector3(19, 0, 1);
  const pose = (t, reply = false, reduce = false) =>
    protest(robot, t, reply, reduce, target);
  pose(0.61);
  const [ball, sparks] = robot.toss.children;
  const apex = ball.getWorldPosition(new Vector3());
  assert.ok(ball.visible && apex.y > 3 && apex.x > 16 && apex.x < 18);
  pose(1);
  assert.ok(sparks.visible && !ball.visible);
  assert.ok(
    sparks
      .getWorldPosition(new Vector3())
      .distanceTo(new Vector3(19, 1.85, 1)) < 0.001,
  );
  pose(1.9);
  assert.ok(!robot.toss.visible);
  pose(1.9, true);
  assert.ok(robot.toss.visible && ball.visible);
  pose(1.9, true, true);
  assert.ok(!robot.toss.visible);
});

test("the sliding door sits on the front edge and fades independently of the mat", () => {
  const scene = new Group(),
    trim = new MeshStandardMaterial();
  const door = buildEntrance(scene, {
    trim,
    sill: trim,
    cap: trim,
    frame: trim,
  });
  const frame = scene.children[0],
    post = frame.children[0];
  assert.equal(frame.position.z, floorEnd);
  assert.equal(exitPath(home).at(-1).z, frame.position.z);
  assert(post.material.transparent && post.material.opacity < 0.1);
  door.request();
  assert(door.advance(0.05));
  for (let i = 0; i < 5; i++) assert(!door.advance(0.05));
  assert.equal(post.material.opacity, 1);
  assert.equal(door.request(), true);
  trim.color.set(0xde7788);
  for (let i = 0; i < 35; i++) door.advance(0.05);
  assert(post.material.opacity < 0.1);
  assert(post.material.color.equals(trim.color));
  assert.equal(trim.opacity, 1);
  door.request();
  assert(!door.advance(0.1, true));
  assert(post.material.opacity < 0.1);
});
