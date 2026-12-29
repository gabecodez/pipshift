import { MeshBasicMaterial, NoBlending } from "three";
import { box, group, batch } from "./geometry.mjs";
import { entranceX, floorEnd, pitch, kitchenX, arcadeEast } from "./navigation.mjs";

export const kitchenWest = kitchenX - 0.4;

// Existing north and west walls carry the windows, shelves and artwork.
// These spans close the remaining edges of the stepped floor plan.
export function outline(upgrades, extraRows) {
  const end = floorEnd + extraRows * pitch;
  const door = upgrades.extraRooms ? end : floorEnd;
  const upper = upgrades.gym ? 23.45 : upgrades.conference ? 17.05 : 12.45;
  const lower = upgrades.extraRooms ? 21.85 : 12.45;
  const spans = [];
  const add = (side, edge, a, b) => {
    if (b > a + 0.02) spans.push({side, edge, a, b});
  };
  add("east", upper, -5.85, 3.58);
  add("east", lower, 3.58, door);
  add("south", 3.58, lower, upper);
  add("north", 3.58, upper, lower);
  add("south", end, -7.65, end === door ? entranceX - 2.15 : 7.65);
  if (end > door) {
    add("east", 7.65, door, end);
    add("south", door, 7.65, entranceX - 2.15);
  }
  add("south", door, entranceX + 2.15, lower);
  if (upgrades.kitchen) {
    add("west", -1.7, -9.6, -5.68);
    add("east", 1.7, -9.6, -5.68);
    add("south", -9.6, kitchenWest, -1.7);
    add("south", -9.6, 1.7, arcadeEast);
    add("east", arcadeEast, -19.2, -9.6);
  }
  return {door, spans};
}

export function windowBuilder(interior) {
  const finish = interior.finishes;
  // The window opens onto the same white background as the rest of the office.
  const glass = new MeshBasicMaterial({
    color: 0,
    transparent: true,
    opacity: 0,
    blending: NoBlending,
  });
  return function windowPane(p, x, w, standalone = false) {
    const a = group(p, x, 2.84, 0.18);
    box(a, finish.wood, 0, 0, 0, w + 0.28, 2.68, 0.12);
    const pane = box(a, glass, 0, 0, 0.093, w, 2.48, 0.056);
    pane.renderOrder = 1;
    pane.castShadow = false;
    for (const t of w < 1.8 ? [-1, 1] : [-1, 0, 1])
      box(a, finish.frame, (t * w) / 2, 0, 0.2, 0.12, 2.6, 0.14);
    for (const t of [-1, 1])
      box(a, finish.frame, 0, t * 1.25, 0.2, w + 0.2, 0.13, 0.15);
    box(a, finish.frame, 0, 0.18, 0.19, w, 0.075, 0.12);
    box(a, finish.sill, 0, -1.34, 0.22, w + 0.43, 0.14, 0.56);
    for (let i = 0; i < 3; i++)
      box(a, finish.blind, 0, 1.27 - i * 0.135, 0.31, w + 0.24, 0.093, 0.2);
    // Fixed rooms batch all their frames together. Reusable windows move
    // individually, so batch their bars before adding the switchable trim.
    if (standalone) batch(a);
    if (w >= 1.8) interior.windowTrim(a, w);
    return a;
  };
}

// Window widths are independent of wall length. Leave room at the corners
// for adjacent sills, and keep the short door jambs and kitchen return solid.
function evenlySpaced(a, b) {
  const length = b - a;
  if (length < 1.5) return [];
  const count = Math.max(1, Math.round(length / 5.7));
  const bay = length / count;
  const width = bay >= 5 ? 3.58 : bay >= 3.5 ? 2.24 : bay >= 2.5 ? 1.3 : 0.68;
  return Array.from({ length: count }, (_, i) => ({
    center: a + (i + 0.5) * bay,
    width,
  }));
}

// Keep the windows in occupied rooms still as new rows are added.
export function windowLayout({ side, a, b }) {
  if (side !== "east" || b <= floorEnd) return evenlySpaced(a, b);
  const panes = evenlySpaced(a, floorEnd);
  for (let start = floorEnd; start + 0.01 < b; start += pitch)
    panes.push(...evenlySpaced(start, start + pitch));
  return panes;
}

const inward = { north: 0, west: Math.PI / 2, east: -Math.PI / 2, south: Math.PI };

// Reuse a small pool of sections when an upgrade or extra desk changes
// the outline. Each side fades independently, even across a shared corner.
export function enclosure(scene, finish, windowPane) {
  const pool = new Map();
  const lintel = group(scene, entranceX, 0, floorEnd);
  lintel.userData.wallSide = "south";
  box(lintel, finish.wall, 0, 4.08, 0, 4.3, 0.66, 0.24);
  box(lintel, finish.trim, 0, 4.35, 0, 4.3, 0.2, 0.47);
  box(lintel, finish.cap, 0, 4.49, 0, 4.3, 0.1, 0.48);
  function panel(side) {
    const g = group(scene);
    g.userData.wallSide = side;
    const rim = (color, y, h, depth) => box(g, color, 0, y, 0, 1, h, depth);
    rim(finish.wall, 2.2, 4.4, 0.24);
    rim(finish.panel, 0.68, 1.36, 0.32);
    rim(finish.trim, 0.12, 0.22, 0.39);
    rim(finish.sill, 1.35, 0.15, 0.4);
    rim(finish.trim, 4.35, 0.2, 0.47);
    rim(finish.cap, 4.49, 0.1, 0.48);
    return g;
  }
  // Pool by side as well as width. Cutaway caches each mesh's original
  // side, so a window must never change sides when the office grows.
  function acquire(key, create) {
    if (!pool.has(key)) pool.set(key, []);
    const list = pool.get(key);
    let g = list.find(p => !p.visible);
    if (!g) list.push(g = create());
    g.visible = true;
    return g;
  }
  return (upgrades, rows) => {
    const {door, spans} = outline(upgrades, rows);
    for (const list of pool.values()) for (const g of list) g.visible = false;
    for (const span of spans) {
      const {side, edge, a, b} = span;
      const g = acquire(side, () => panel(side));
      const lateral = side === "west" || side === "east";
      const mid = (a + b) / 2;
      g.position.set(lateral ? edge : mid, 0, lateral ? mid : edge);
      g.rotation.y = inward[side];
      g.scale.x = b - a + 0.04;
      for (const { center, width } of windowLayout(span)) {
        const pane = acquire(side + width, () => {
          const mount = group(scene);
          mount.userData.wallSide = side;
          windowPane(mount, 0, width, true);
          return mount;
        });
        pane.rotation.y = inward[side];
        pane.position.set(lateral ? edge : center, 0, lateral ? center : edge);
      }
    }
    lintel.position.z = door;
    return door;
  };
}
