import test from "node:test";
import assert from "node:assert/strict";
import { Group, MeshStandardMaterial } from "three";
import {
  designs,
  interiors,
  saveDesign,
  savedDesign,
} from "./src/interiors.mjs";

test("saved designs survive reload and unknown or unavailable storage falls back to Studio", () => {
  let value = "constructor";
  globalThis.localStorage = {
    getItem: () => value,
    setItem: (_, id) => (value = id),
  };
  try {
    assert.equal(savedDesign(), "studio");
    assert(saveDesign("arcade"));
    assert.equal(savedDesign(), "arcade");
    globalThis.localStorage = null;
    assert.equal(savedDesign(), "studio");
    assert.equal(saveDesign("tea"), false);
  } finally {
    delete globalThis.localStorage;
  }
});

test("switching interiors reuses decorations and applies the current design to new rows", () => {
  const shared = new MeshStandardMaterial({ color: 0xffffff });
  const group = (parent) => {
    const piece = new Group();
    parent.add(piece);
    return piece;
  };
  const office = interiors({
    mat: () => shared,
    group,
    box: group,
    cyl: group,
    batch() {},
  });
  const main = new Group(),
    annex = new Group();
  office.floor(main, 0, 11.7, 2);
  office.windowTrim(main, 4.13);
  office.artwork(main);
  office.select("tea");
  office.floor(annex, 8.8, 5.9, 1);
  office.windowTrim(annex, 3.8);
  const tea = annex.children.slice();
  const visible = (node) => node.children.filter((item) => item.visible);
  assert.equal(tea.length, 2);
  for (const [id, design] of Object.entries(designs)) {
    office.select(id);
    assert.equal(visible(main).length, id === "studio" ? 0 : 3);
    assert.equal(visible(annex).length, id === "studio" ? 0 : 2);
    for (const [slot, material] of Object.entries(office.finishes))
      assert.equal(material.color.getHex(), design[slot]);
  }
  office.select("tea");
  office.select("unknown");
  assert.equal(office.current, "tea");
  assert.equal(annex.children.length, 6);
  assert.deepEqual(visible(annex), tea);
  assert.equal(shared.color.getHex(), 0xffffff);
});
