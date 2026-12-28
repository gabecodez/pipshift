import test from "node:test";
import assert from "node:assert/strict";
import { leader, speechOutline } from "./src/tails.mjs";

const box = { left: 40, right: 200, top: 80, bottom: 140 };
test("a speech pointer tracks the actual speaker through shifts and lifts", () => {
  for (const head of [
    { x: 0, y: 165 },
    { x: 84, y: 155 },
    { x: 260, y: 230 },
    { x: 310, y: 102 },
    { x: 110, y: 49 },
  ]) {
    const { x, y, tx, ty } = leader(box, head, false, false);
    const dx = head.x - x,
      dy = head.y - y;
    assert.ok((tx - x) * dx + (ty - y) * dy > 0);
    assert.ok(Math.abs((tx - x) * dy - (ty - y) * dx) / Math.hypot(dx, dy) < 1);
    assert.ok(Math.hypot(tx - x, ty - y) < Math.hypot(dx, dy));
  }
});
test("thought beads follow the moving head, including at mobile sizes", () => {
  for (const small of [false, true]) {
    const a = leader(box, { x: 15, y: 185 }, true, small);
    const b = leader(box, { x: 250, y: 185 }, true, small);
    assert.equal(a.path.match(/M/g).length, 3);
    assert.ok(a.tx < a.x && b.tx > b.x);
    assert.equal(leader(box, { x: 100, y: 120 }, true, small), null);
  }
});

test("the outline runs around the speech pointer without closing its base", () => {
  for (const [x, y, join] of [
    [120, 80, "H111L120 55L129 80"],
    [200, 110, "V101L225 110L200 119"],
    [120, 140, "H129L120 165L111 140"],
    [40, 110, "V119L15 110L40 101"],
  ]) {
    const { path } = leader(
      box,
      {
        x: x + (x === 120 ? 0 : x === 200 ? 80 : -80),
        y: y + (y === 110 ? 0 : y === 80 ? -80 : 80),
      },
      false,
      false,
    );
    assert.ok(path.includes(join), path);
    assert.equal(path.match(/Z/g).length, 1);
    assert.equal(path.match(/M/g).length, 1);
  }
  assert.equal(speechOutline(box), "M40 80H200V140H40Z");
});
