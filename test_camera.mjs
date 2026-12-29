import { test } from "node:test";
import assert from "node:assert/strict";
import { Group, Vector3 } from "three";
import { Orbit, OfficeTour, wrap, frameOffice, bearing, panVector, wallAlpha } from "./src/camera.mjs";
import { cutaway } from "./src/cutaway.mjs";
import { batch, box } from "./src/geometry.mjs";

test("all eight views fit a long office and kitchen on phone and desktop", () => {
  const rooms = [[-8, 8, -6, 62], [-3, 16, -17, -6], [8, 23, -6, 12]];
  for (const [w, h] of [[320, 480], [1440, 740]]) {
    for (let i = 0; i < 8; i++) {
      const a = bearing(i), c = Math.cos(a), s = Math.sin(a);
      const {u, v, scale} = frameOffice(a, rooms, w, h);
      for (const [x0, x1, z0, z1] of rooms) {
        for (const x of [x0, x1]) for (const z of [z0, z1]) {
          for (const y of [-0.58, 4.6]) {
            assert(Math.abs(c*x - s*z - u) < scale*w/2);
            const height = (20*y - 12.3*(s*x + c*z)) / Math.hypot(20, 12.3);
            assert(Math.abs(height - v) < scale*h/2);
          }
        }
      }
    }
  }
});

test("camera turns by the short arc and reduced motion snaps", () => {
  const orbit = new Orbit();
  orbit.index = wrap(-1);
  orbit.advance(0, true);
  const before = orbit.yaw;
  orbit.index = wrap(orbit.index + 1);
  assert.equal(orbit.index, 0);
  orbit.advance(0.03, false);
  assert(orbit.yaw < before && orbit.yaw > before - Math.PI / 4);
  for(let n=0;n<24;n++) orbit.advance(0.05, false);
  assert.equal(orbit.yaw, bearing(0));
  assert(!orbit.advance(0.05, false));
  const [x, y] = panVector(new Set(["ArrowLeft", "ArrowUp"]));
  assert(x === y && Math.abs(Math.hypot(x,y)-1)<1e-8);
});

test("cutaways survive batching without fading shared floor paint or a second wall", () => {
  const scene = new Group();
  for (const side of ["north", "west", null]) {
    const owner = new Group();
    owner.userData.wallSide = side;
    scene.add(owner);
    for (const x of [0, 1]) box(owner, 0x777777, x, 0, 0, 1, 1, 1);
  }
  batch(scene);
  const [north, west, floor] = scene.children.filter(m => m.isMesh);
  const cuts = cutaway(scene);
  cuts.update(bearing(1));
  assert(!north.material.visible && west.material.visible && floor.material.visible);
  cuts.update(bearing(7));
  assert(!north.material.visible && !west.material.visible && floor.material.visible);
  cuts.update(0.23);
  assert(wallAlpha("west",0.23) > 0 && west.material.opacity < 1);
  cuts.update(bearing(3));
  assert.equal(north.material, floor.material);
  assert.equal(west.material, floor.material);
});

test("cinematic shots follow live workers by session, tolerate removal and avoid idle desks", () => {
  const tour = new OfficeTour({center: new Vector3(), yaw: 0, span: 30});
  const idle = { id: "napping", position: new Vector3(0, 0, 1) };
  const a = { id: 0, working: true, position: new Vector3(3, 0, 7) };
  const b = { id: "helper", working: true, mini: true, position: new Vector3(5, 0, -1) };
  assert.equal(tour.advance([], 1, false), null);
  const start = tour.advance([idle, a, b], 0.1, false);
  assert(start.span > 29);
  assert.equal(tour.id, 0);
  a.position.z++;
  const shot = tour.advance([b, idle, a], 4, false);
  assert.equal(shot.center.z, 8);
  assert(shot.span < 12);
  tour.advance([b, a], 10, false);
  tour.advance([a, b], 0.1, false);
  assert.equal(tour.id, "helper");
  const still = tour.advance([a], 1, true);
  assert.equal(tour.id, 0);
  assert.deepEqual(tour.advance([a], 1, true), still);
});

test("opposite exterior walls fade independently with the view", () => {
  for (const [index, side] of ["north","east","south","west"].entries()) {
    assert.equal(wallAlpha(side, bearing(index * 2)), 0);
    assert.equal(wallAlpha(side, bearing(wrap(index * 2 + 4))), 1);
  }
});

test("seven shots in eight face the front, with steady holds and occasional cutaways", () => {
  const people = [{ id: "reader", position: new Vector3() }];
  for (let start = 0; start < 8; start++) {
    const tour = new OfficeTour({center: new Vector3(), yaw: bearing(start), span: 35});
    const angles = new Set();
    for (let i = 0; i < 40; i++) {
      const { yaw } = tour.advance(people, 3.1, false);
      if (i === 0) assert.equal(yaw, bearing(start));
      else assert.equal(Math.abs(yaw) <= Math.PI / 4, i % 8 !== 7);
      assert.equal(tour.advance(people, 10.91, false).yaw, yaw);
      angles.add(yaw);
    }
    assert.equal(angles.size, 8);
  }
});

test("manual turns ease in, can reverse mid-turn and respect reduced motion", () => {
  const orbit = new Orbit();
  orbit.index = 4;
  orbit.advance(0.025, false);
  assert(orbit.yaw > 0.95 * bearing(3));
  orbit.advance(0.095, false);
  assert(Math.abs(orbit.yaw - bearing(3) / 2) < 1e-8);
  orbit.index = 3;
  orbit.advance(0.01, false);
  assert(Math.abs(orbit.yaw - bearing(3) / 2) < 0.01);
  orbit.advance(0, true);
  assert.equal(orbit.yaw, bearing(3));
});

test("tour starts from the current view, eases into a close-up and slows for long trips", () => {
  const tour = new OfficeTour({center: new Vector3(), yaw: bearing(7), span: 35});
  const cast = [{id: 1, position: new Vector3()}, {id: 2, position: new Vector3(35, 0, 0)}];
  const early = tour.advance(cast, 1.45, false);
  assert.equal(early.yaw, bearing(7));
  assert(early.span > 22);
  tour.advance(cast, 12.55, false);
  const turning = tour.advance(cast, 0.9, false);
  assert(Math.abs(turning.yaw - (bearing(7) + bearing(5)) / 2) < 1e-8);
  const halfway = tour.advance(cast, 2.1, false);
  assert.equal(halfway.yaw, bearing(5));
  assert(Math.abs(halfway.center.x - 17.14) < 0.01);
  assert.equal(tour.advance(cast, 3, false).center.x, 34.64);
});

test("a manual step settles in a quarter second while film zooms without drifting", () => {
  const orbit = new Orbit();
  orbit.index = 2;
  for (let i = 0; i < 15; i++) orbit.advance(1 / 60, false);
  assert.equal(orbit.yaw, bearing(2));
  const tour = new OfficeTour({center: new Vector3(), yaw: orbit.yaw, span: 30});
  const people = [{ id: "reader", position: new Vector3() }];
  const desk = tour.advance(people, 4, false);
  const closer = tour.advance(people, 4, false);
  const detail = tour.advance(people, 6, false);
  assert(desk.span > closer.span && closer.span > detail.span);
  assert(detail.span < 6 && detail.span > 5);
  assert.equal(desk.yaw, detail.yaw);
  assert.deepEqual(desk.center, detail.center);
  const wide = tour.advance(people, 13, false);
  assert(wide.span > detail.span * 1.7);
  assert.equal(wide.yaw, bearing(3));
});
