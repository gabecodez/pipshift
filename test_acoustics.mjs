import test from "node:test";
import assert from "node:assert/strict";
import { proximity, sip, cupLift, mouseClicks } from "./src/acoustics.mjs";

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

test("a four-second visit plays three different sips, even with a held frame", () => {
  for (const step of [0.033, 0.1]) {
    const holder = {},
      cues = [];
    for (let t = 0; t < 4; t += step) {
      const lift = cupLift(t);
      if (sip(holder, lift)) cues.push(holder.sipIndex);
      assert.equal(sip(holder, lift), false);
    }
    assert.deepEqual(cues, [0, 1, 2]);
    assert.equal(cupLift(4), 0);
  }
});

test("clicks are spaced across an active typing session and reset when work stops", () => {
  const click = mouseClicks(() => 0.5);
  assert(!click(0, 10));
  assert(!click(0.5, 1));
  assert(click(0.2, 0.2));
  assert(!click(1, 3.5));
  assert(click(1, 0.4));
  assert(!click(0, 6));
  assert(!click(0.6, 1));
  assert(!click(1, 0));
  assert(!click(1, 1));
  assert(click(1, 0.2));
});
