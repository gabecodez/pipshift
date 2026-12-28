import test from "node:test";
import assert from "node:assert/strict";
import { proximity, sip } from "./src/acoustics.mjs";

test("centered sources grow louder with zoom, distant sounds fade in either direction", () => {
  const normal = proximity(0, 0, 1);
  assert(proximity(0, 0, 0.78) < normal && normal < proximity(0, 0, 1.5));
  assert(proximity(0, 0, 10) <= 1.32);
  assert(proximity(-0.75, 0, 1) === proximity(0, 0.75, 1));
  assert(proximity(0.75, 0, 1) < normal);
  assert(proximity(1.6, 1, 2) < 0.25 * normal);
});

test("a sip plays once per lift at the cooler and while lingering", () => {
  const holder = {};
  assert.deepEqual(
    [0, 0.2, 0.69, 0.85, 1, 0.75, 0.15, 0.89].map((value) =>
      sip(holder, value),
    ),
    [false, false, true, false, false, false, false, true],
  );
});
