import test from "node:test";
import assert from "node:assert/strict";
import { Group, NoBlending, Vector3 } from "three";
import { cutaway, wallSide } from "./src/cutaway.mjs";
import { bearing, wallAlpha } from "./src/camera.mjs";
import { batch, box, cyl, group, mat } from "./src/geometry.mjs";
import { designs, interiors } from "./src/interiors.mjs";
import { enclosure, outline, windowBuilder, windowLayout } from "./src/perimeter.mjs";
import { settings } from "./src/upgrades.mjs";

function room() {
  const scene = new Group();
  const style = interiors({ mat, group, box, cyl, batch });
  const windowPane = windowBuilder(style);
  return { scene, style, enclose: enclosure(scene, style.finishes, windowPane) };
}

function panes(scene) {
  const result = [];
  scene.traverseVisible(node => {
    if (node.material?.blending === NoBlending) result.push(node);
  });
  return result;
}

test("every usable perimeter segment has an inward window clear of corners, door and hallway", () => {
  const { scene, enclose } = room();
  for (let mask = 0; mask < 16; mask++) {
    const options = settings({
      gym: !!(mask & 1), kitchen: !!(mask & 2),
      conference: !!(mask & 4), extraRooms: !!(mask & 8),
    });
    for (const rows of [0, 1, 3, 8]) {
      const { spans, door } = outline(options, rows);
      assert.equal(enclose(options, rows), door);
      const windows = panes(scene);
      let count = 0;
      for (const span of spans) {
        const { side, edge, a, b } = span;
        const lateral = side === "west" || side === "east";
        const forward = side === "west" || side === "north" ? 1 : -1;
        const layout = windowLayout(span);
        if (b - a > 1.5) assert(layout.length > 0);
        else assert.equal(layout.length, 0);
        count += layout.length;
        let last = a;
        for (const { center, width } of layout) {
          const outer = (width + 0.43) / 2;
          assert(center - outer > last && center + outer < b);
          last = center + outer;
          const pane = windows.find(mesh => {
            if (wallSide(mesh) !== side) return false;
            const p = mesh.getWorldPosition(new Vector3());
            return Math.abs((lateral ? p.z : p.x) - center) < 1e-6 &&
              Math.abs((lateral ? p.x : p.z) - edge - forward * 0.273) < 1e-6;
          });
          assert(pane, side + " window missing or facing outside");
          assert(Math.abs(pane.getWorldScale(new Vector3()).x - width) < 1e-6);
        }
      }
      assert.equal(windows.length, count);
    }
  }
});

test("all eight bearings hide window cutouts with the wall in every style and reuse pools", () => {
  const { scene, style, enclose } = room();
  const walls = cutaway(scene);
  const large = settings({ extraRooms: true, gym: false });
  const small = settings({ kitchen: false, gym: false, conference: false });
  enclose(large, 5);
  enclose(small, 0);
  const capacity = scene.children.length;
  for (const id of Object.keys(designs)) {
    style.select(id);
    for (const [upgrades, rows] of [[large, 5], [small, 0]]) {
      enclose(upgrades, rows);
      walls.invalidate();
      const glass = panes(scene);
      assert(glass.length > 0);
      for (let index = 0; index < 8; index++) {
        const angle = bearing(index);
        walls.update(angle);
        for (const pane of glass) {
          const shown = wallAlpha(wallSide(pane), angle) === 1;
          assert.equal(pane.material.visible, shown);
          assert.equal(pane.material.opacity, 0);
          assert.equal(pane.castShadow, false);
        }
      }
      assert.equal(scene.children.length, capacity);
    }
  }
});

test("expanding the building keeps the existing east windows in place", () => {
  for (const extraRooms of [true, false]) {
    const options = settings({ extraRooms });
    const eastWindows = rows => outline(options, rows).spans
      .filter(span => span.side === "east")
      .flatMap(span => windowLayout(span).map(p => [span.edge, p.center, p.width]));
    const initial = eastWindows(1);
    const expanded = eastWindows(6);
    assert(expanded.length > initial.length);
    for (const [edge, center, width] of initial)
      assert(expanded.some(([x, z, w]) => x === edge && z === center && w === width));
  }
});
