import test from "node:test";
import assert from "node:assert/strict";
import { Group } from "three";
import { holidays } from "./src/holidays.mjs";
import { seasonal } from "./src/seasonal.mjs";

test("observances follow local dates and move with the calendar", () => {
  for (const [day, wall] of [
    ["2025-01-20", "king"],
    ["2026-01-19", "king"],
    ["2027-01-18", "king"],
    ["2026-01-15", ""],
    ["2027-01-25", ""],
    ["2026-03-17", "shamrock"],
    ["2026-03-18", ""],
    ["2024-03-31", "easter"],
    ["2025-04-20", "easter"],
    ["2026-04-05", "easter"],
    ["2027-03-28", "easter"],
    ["2027-03-29", ""],
    ["2026-07-04", "flag"],
    ["2026-07-03", ""],
    ["2026-10-31", "luther"],
    ["2026-11-01", ""],
  ])
    assert.equal(holidays(new Date(day + "T00:00:00")).wall, wall, day);
});

test("eight evenings cover both lengths of Kislev and the New Year", () => {
  for (const [year, first] of [
    [2024, 25],
    [2025, 14],
    [2026, 4],
    [2027, 24],
  ]) {
    for (let i = 0; i <= 8; i++) {
      const before = holidays(new Date(year, 11, first + i, 17, 59));
      const after = holidays(new Date(year, 11, first + i, 18));
      assert.equal(before.lights, i);
      assert.equal(after.lights, i === 8 ? 0 : i + 1);
      assert.equal(after.christmas, first + i <= 31);
    }
  }
});

test("a running office swaps the decor and restores the ordinary furniture", () => {
  const room = new Group(),
    shelves = new Group(),
    plant = new Group();
  const change = seasonal(room, shelves, plant, { wood: 0xac7268 });
  const visit = (day) => change(new Date(day + "T18:00:00"));
  assert(visit("2024-12-25"));
  assert(!plant.visible && !shelves.visible);
  const count = () =>
    room.children
      .at(-1)
      .children.filter((part) => part.userData.personal && part.visible).length;
  assert.equal(count(), 2); // one light plus the raised shamash
  assert(!visit("2024-12-25"));
  visit("2025-01-01");
  assert.equal(count(), 9);
  assert(plant.visible && !shelves.visible);
  for (const date of [
    "2025-01-20",
    "2025-03-17",
    "2025-04-20",
    "2025-07-04",
    "2025-10-31",
  ]) {
    visit(date);
    assert.equal(room.children.filter((item) => item.visible).length, 1);
  }
  visit("2025-11-01");
  assert(shelves.visible && plant.visible);
  assert(!room.children.some((item) => item.visible));
});
