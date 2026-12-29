import test from "node:test";
import assert from "node:assert/strict";
import { Vector3 } from "three";
import {
  OfficeTraffic,
  columns,
  chairX,
  chairZ,
  rowZ,
  miniHome,
  playPath,
  roundupPath,
  layout,
  floorPlan,
  rowVenue,
  venueRow,
  tableCenter,
  visitPath,
  meetingPath,
  conferencePath,
  hallPath,
  gymPath,
  kitchenPath,
  loungePath,
  exitPath,
  disputePath,
  conflicts,
  relocate,
} from "./src/navigation.mjs";

const seats = Array.from({ length: 10 }, (_, i) => [
  columns[i % 2],
  rowZ(Math.floor(i / 2)),
]);
const homes = seats.map(([x, z]) => new Vector3(x + chairX, 0, z + chairZ));
const crew = seats.flatMap((s) => [miniHome(s, 0), miniHome(s, 1)]);
test("all chair, meeting, kitchen and exit routes clear the walls, counters and cubicles", () => {
  // Use the rendered furniture footprints, independent of the path planner.
  const blocks = [
    [-7.75, -5.85, -7.2, 45],
    [17.6, -5.1, 23.3, -3.72],
    [22.41, 1.02, 22.95, 2.72],
    [23.2, -5.85, 23.45, 3.55],
    [-7.65, -5.85, -1.7, -5.4],
    [1.7, -5.85, 12.45, -5.4],
    [-1.82, -9.63, -1.56, -5.8],
    [1.56, -9.63, 1.82, -5.8],
    [-2.92, -19.2, -2.48, -9.6],
    [-2.22, -13.81, 2.12, -12.49],
    [4.12, -16, 8, -13.54],
    [9.45, -19.2, 9.72, -12.65],
    [10.49, -18.5, 14.81, -16.49],
    [17.37, -17.44, 19.31, -13.12],
    [19.62, -19.2, 19.88, -12.65],
    [21.59, -18.62, 24.01, -16.49],
    [1.7, -9.8, 25.85, -9.44],
    [-2.82, -9.8, -1.7, -9.44],
    [10.12, 0.31, 14.58, 0.53],
    [8.42, 3.3, 11.68, 4.06],
    [8, 7.6, 12.18, 8.87],
    [9.1, 6.3, 11, 7.6],
    [12.45, -5.85, 23.45, -5.4],
    [12.45, 3.4, 23.45, 3.64],
    [7.55, -5.36, 7.75, -0.38],
    [16.95, -5.36, 17.15, -0.38],
    [10.23, -3.825, 14.47, -1.855],
    [12.35, 3.29, 12.55, 8.27],
    [21.66, 3.43, 21.86, 11.89],
    [15.03, 4.825, 19.27, 6.795],
    ...[1, 2, 3, 4].flatMap((row) =>
      [-1, 1].map((side) => {
        const x = side * 4.43,
          z = rowZ(row) - 1.57;
        return [x - 3.03, z - 0.115, x + 3.03, z + 0.115];
      }),
    ),
    ...seats.flatMap(([x, z]) => [
      [x - 2.24, z - 1.56, x + 2.24, z - 1.33],
      [x - 2.24, z - 1.53, x - 2.03, z + 1.49],
      [x + 2.04, z - 1.5, x + 2.25, z + 0.2],
      [x - 2.04, z - 1.1, x + 0.04, z + 1.1],
      [x - 2.07, z - 1.31, x + 2.07, z - 0.57],
    ]),
  ];
  function check(path, radius) {
    for (let k = 1; k < path.length; k++) {
      const a = path[k - 1],
        b = path[k];
      assert(a.x === b.x || a.z === b.z);
      for (const [x1, z1, x2, z2] of blocks) {
        const dx = Math.max(
          0,
          x1 - Math.max(a.x, b.x),
          Math.min(a.x, b.x) - x2,
        );
        const dz = Math.max(
          0,
          z1 - Math.max(a.z, b.z),
          Math.min(a.z, b.z) - z2,
        );
        assert(
          Math.hypot(dx, dz) >= radius,
          JSON.stringify({ a, b, x1, z1, x2, z2 }),
        );
      }
    }
  }
  for (const h of homes) {
    for (const path of [
      exitPath(h),
      disputePath(h, "a"),
      ...["a", "b"].flatMap((key) =>
        [0, 1, 2, 3].map((k) => conferencePath(h, key, k, 4)),
      ),
      hallPath(h, [0, 1], 0, 4),
      hallPath(h, [0, 1], 1, 4),
      roundupPath(h),
      gymPath(h),
      loungePath(h),
      loungePath(h, 0),
      loungePath(h, 1),
      kitchenPath(h, true),
      kitchenPath(h, false),
      meetingPath(h),
      ...homes.map((b) => visitPath(h, b)),
      ...homes.map((b) => relocate(h, b)),
    ]) {
      check(path, 1);
      for (const m of crew) assert(!conflicts(path, [m], 1.56));
    }
  }
  for (const [i, m] of crew.entries()) {
    check(exitPath(m), 0.54);
    for (const destination of ["desk", "aisle", "neighbor", "explore"]) {
      const path = playPath(m, i % 2, destination);
      check(path, 0.54);
      for (const other of crew)
        if (other !== m) assert(!conflicts(path, [other], 1.08));
      for (const chair of homes)
        assert(!conflicts(path, roundupPath(chair), 1.57));
    }
  }
});

test("large crews stay at their manager’s desk without reserving extra bays", () => {
  const { slots, desks } = layout([
    { id: 1 },
    { id: 2 },
    ...Array.from({ length: 9 }, (_, id) => ({
      id: id + 3,
      parentId: (id % 2) + 1,
    })),
  ]);
  assert.equal(desks, 2);
  for (const [id, place] of slots) assert.equal(place.bay, (id - 3) % 2);
  assert.equal(
    new Set([...slots.values()].map((s) => JSON.stringify(s))).size,
    9,
  );
});

function simulation(homes, enter = false) {
  const office = new OfficeTraffic();
  const people = homes.map((h, i) =>
    office.add(i, h, i >= 10 ? 0.52 : 1, enter),
  );
  const requests = [];
  function run(seconds) {
    for (let frame = 0; frame < seconds * 20; frame++) {
      for (const [i, a] of people.entries()) {
        if (!a.exiting || a.visible)
          office.update(a, homes[i], requests[i], 0.05);
        if (!a.visible) continue;
        for (const b of people)
          if (b !== a && b.visible)
            assert(
              a.position.distanceTo(b.position) >=
                1.03 * (a.scale + b.scale) - 1e-6,
            );
      }
    }
  }
  return { office, people, requests, run };
}
test("simultaneous arrivals, a meeting and departures all clear in a crowded office", () => {
  const { office, people, requests, run } = simulation(
    [...homes, ...crew],
    true,
  );
  // A single entrance serializes the thirty incoming and outgoing routes.
  run(95);
  people.forEach((a, i) =>
    assert(a.visible && !a.leg && a.position.equals(a.home), String(i)),
  );
  homes.forEach(
    (h, i) => (requests[i] = { key: "group", path: meetingPath(h) }),
  );
  run(16);
  homes.forEach((h, i) =>
    assert(people[i].position.equals(requests[i].path.at(-1)), String(i)),
  );
  people.forEach((a, i) => office.depart(i));
  run(140);
  assert.equal(office.traffic.claims.size, 0);
});
test("opposite flows wait safely, including a disconnect mid-walk and a replacement", () => {
  const positions = homes.slice(0, 4);
  const { office, people, requests, run } = simulation(positions);
  requests[0] = { key: "chat", path: visitPath(homes[0], homes[3]) };
  requests[2] = { key: "other", path: visitPath(homes[2], homes[1]) };
  run(2);
  assert(people[0].leg && !people[2].leg);
  office.depart(0);
  positions.push(homes[0]);
  people.push(office.add(4, homes[0], 1, true));
  run(25);
  assert(!people[0].visible);
  assert(people[4].position.equals(homes[0]) && people[4].visible);
  assert(people[2].position.equals(requests[2].path.at(-1)));
});
test("roster swaps and counter trips can finish without crossing occupied chairs", () => {
  const positions = homes.slice(0, 4);
  const { people, requests, run } = simulation(positions);
  positions.reverse();
  run(34);
  people.forEach((a, i) => assert(a.position.equals(positions[i]), String(i)));
  requests[0] = { key: "water", path: kitchenPath(positions[0], false) };
  run(10);
  assert(people[0].position.equals(requests[0].path.at(-1)));
  requests.length = 0;
  run(10);
  assert(people[0].position.equals(positions[0]));
});

test("mixed crews retain roster indices and share the correct manager desk", () => {
  const lead = { id: 0 },
    peer = { id: 1 };
  const minis = [1, 0, 1, 0, 1, 0].map((parentId, i) => ({
    id: 2 + i,
    parentId,
  }));
  const { crews, slots } = layout([lead, peer, ...minis]);
  assert.deepEqual(crews.get(0), [minis[1], minis[3], minis[5]]);
  assert.deepEqual(slots.get(7), { index: 7, bay: 0, slot: 2 });
  assert.deepEqual(slots.get(6), { index: 6, bay: 1, slot: 2 });
});

test("two full conference rooms and a hall pair can arrive and return independently", () => {
  const { people, requests, run } = simulation(homes);
  homes.forEach((home, i) => {
    requests[i] = {
      key: "meet",
      speed: 6.5,
      path:
        i < 8
          ? conferencePath(home, i % 2 ? "a" : "b", Math.floor(i / 2), 4)
          : hallPath(home, [8, 9], i, 4),
    };
  });
  run(45);
  people.forEach((a, i) =>
    assert(a.position.equals(requests[i].path.at(-1)), String(i)),
  );
  requests.length = 0;
  run(45);
  people.forEach((a, i) => assert(a.position.equals(a.home), String(i)));
});
test("a hall meeting draws coworkers from distant rows into one circle", () => {
  const { people, requests, run } = simulation(homes);
  const group = [0, 3, 6, 9];
  for (const i of group)
    requests[i] = { key: "review", path: hallPath(homes[i], group, i, 4) };
  run(45);
  for (const i of group)
    assert(people[i].position.equals(requests[i].path.at(-1)));
});

test("project bays stay together across interleaved rows, minis and duplicate names", () => {
  const agents = ["a", "b", "c", "d", "e", "f"].map((id, i) => ({
    id,
    project: ["One", "Two", "One", "Three", "Two", "One"][i],
  }));
  for (let i = 0; i < 5; i++) agents.push({ id: "kid" + i, parentId: "b" });
  const { bays, sections, slots } = layout(agents);
  assert.deepEqual(bays, [0, 4, 1, 6, 5, 2]);
  assert.deepEqual(
    sections.map((g) => g.name),
    ["One", "One", "Two", "Three"],
  );
  assert.equal(slots.get("kid4").bay, 4);
  assert.equal(sections[2].people.length, 7);
  const same = layout(
    ["a", "b"].map((id) => ({ id, project: "app", projectId: id })),
  );
  assert.deepEqual(same.bays, [0, 2]);
  assert.notEqual(same.sections[0].label, same.sections[1].label);
  const start = new Vector3(2, 0, rowZ(0) + chairZ);
  for (let row = 0; row < 40; row++) {
    const room = rowVenue(row);
    assert.equal(venueRow(room), row);
    const path = conferencePath(start, room, 0, 4);
    assert.equal(path.at(-1).z, tableCenter(room).z);
    assert.ok(Math.abs(tableCenter(room).z - rowZ(row)) < 1);
  }
});

test("a full meeting and its challenger leave the gym aisle clear", () => {
  const aisle = gymPath(homes[1]);
  const visitors = [0, 1, 2, 3].map((i) =>
    conferencePath(homes[i], "a", i, 4).at(-1),
  );
  visitors.push(disputePath(homes[4], "a").at(-1));
  for (const [i, spot] of visitors.entries()) {
    assert(!conflicts(aisle, [spot], 2.06));
    for (const other of visitors.slice(i + 1))
      assert(spot.distanceTo(other) > 2.06);
  }
});

test("expanded offices keep the automatic door on the perimeter with both halls clear", async () => {
  const {outline} = await import("./src/perimeter.mjs");
  const {entranceX, floorEnd, pitch} = await import("./src/navigation.mjs");
  for (const extraRooms of [true, false]) for (const rows of [0, 1, 4]) {
    const {spans, door} = outline({gym:true, kitchen:true, extraRooms}, rows);
    assert.equal(door, floorEnd + (extraRooms ? pitch * rows : 0));
    assert.equal(exitPath(homes[0], door).at(-1).z, door);
    for (const s of spans.filter(s => s.side === "south")) {
      if (s.edge === door) assert(s.b <= entranceX - 2 || s.a >= entranceX + 2);
      if (s.edge === -9.6) assert(s.b <= -1.65 || s.a >= 1.65);
    }
    assert(spans.some(s => s.side === "east" && s.edge === 23.45));
  }
});

test("large sibling groups get open floor without taking desks or obstructing the aisles", () => {
  const managers = ["a","b","c"].map(id => ({id}));
  const children = managers.slice(0,2).flatMap(({id}) =>
    Array.from({length: 34}, (_, k) => ({id: id + k, parentId:id})));
  const plan = layout([...managers,...children]);
  assert.equal(plan.desks, 3);
  assert.deepEqual([...floorPlan(plan)], [1,2]);
  assert.deepEqual(plan.bays, [0,1,6]);
  const points = [];
  for (const {bay, slot} of plan.slots.values()) {
    assert(bay === 0 || bay === 1);
    const pos = miniHome(seats[bay], slot);
    assert(Math.abs(pos.x) > 1.57);
    assert(points.every(p => p.distanceTo(pos) > 1.07));
    for (let row = 0; row < 3; row++) assert(Math.abs(pos.z - rowZ(row) - 4.96) > 1.56);
    points.push(pos);
  }
});
