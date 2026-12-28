import { box, group } from "./geometry.mjs";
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

// Reuse a small pool of sections when an upgrade or extra desk changes
// the outline. Each side fades independently, even across a shared corner.
export function enclosure(scene, finish) {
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
  return (upgrades, rows) => {
    const {door, spans} = outline(upgrades, rows);
    for (const list of pool.values()) for (const g of list) g.visible = false;
    for (const {side, edge, a, b} of spans) {
      if (!pool.has(side)) pool.set(side, []);
      const list = pool.get(side);
      let g = list.find(p => !p.visible);
      if (!g) list.push(g = panel(side));
      g.visible = true;
      const lateral = side === "west" || side === "east";
      const mid = (a + b) / 2;
      g.position.set(lateral ? edge : mid, 0, lateral ? mid : edge);
      g.rotation.y = lateral ? Math.PI / 2 : 0;
      g.scale.x = b - a + 0.04;
    }
    lintel.position.z = door;
    return door;
  };
}
