import { MeshStandardMaterial } from "three";
import { group, box, lit, paper, ink } from "./geometry.mjs";
import { entranceX, entranceZ } from "./navigation.mjs";

// Walkers renew the sensor each frame. Open before admitting a new arrival,
// and keep a short delay after the last person clears the threshold.
export class DoorSensor {
  opening = 0;
  hold = 0;
  request() {
    this.hold = 0.52;
    return this.opening === 1;
  }
  advance(dt, reduce = false) {
    this.hold = Math.max(0, this.hold - dt);
    this.opening = reduce
      ? 0
      : Math.max(0, Math.min(1, this.opening + (this.hold ? 3.8 : -2.6) * dt));
    return this.opening;
  }
}

export function buildEntrance(scene, finish) {
  const sensor = new DoorSensor();
  const frame = group(scene, entranceX, 0, entranceZ);
  const glass = new MeshStandardMaterial({
    color: 0x91e6f7,
    transparent: true,
    opacity: 0.33,
    depthWrite: false,
  });
  const lamp = lit(0xffac7c);
  const panels = [];
  for (const side of [-1, 1]) {
    box(frame, finish.trim, side * 2.15, 1.79, 0, 0.24, 3.58, 0.32);
    box(frame, finish.sill, side * 2.15, 0.23, 0, 0.32, 0.46, 0.42);
    const panel = group(frame, 0, 0, 0);
    panels.push({ panel, side });
    box(panel, glass, 0, 1.68, 0, 1.98, 3.29, 0.08);
    for (const edge of [-1, 1])
      box(panel, finish.frame, edge * 0.98, 1.68, 0, 0.1, 3.3, 0.15);
    for (const y of [0.14, 1.15, 3.26])
      box(panel, finish.trim, 0, y, 0, 2, 0.12, 0.13);
    box(panel, ink, -side * 0.74, 1.51, 0.1, 0.095, 0.54, 0.11);
    for (const y of [2.28, 2.54])
      box(panel, paper, side * 0.34, y, 0.07, 0.42, 0.06, 0.05).rotation.z =
        0.7;
  }
  box(frame, finish.trim, 0, 3.52, 0, 4.66, 0.35, 0.46);
  box(frame, finish.cap, 0, 3.75, 0, 4.78, 0.14, 0.54);
  box(frame, ink, 0, 3.53, 0.24, 0.96, 0.23, 0.1);
  box(frame, lamp, 0, 3.53, 0.31, 0.66, 0.11, 0.05);
  // Room finishes are shared with the walls and welcome mat. Fade only
  // the door's copies, while following any changes to the office palette.
  const finishes = new Map();
  let visibility = 0;
  frame.traverse((part) => {
    part.castShadow = false;
    if (!part.isMesh) return;
    const source = part.material;
    if (!finishes.has(source)) {
      const copy = source.clone();
      copy.transparent = true;
      copy.depthWrite = false;
      copy.opacity = source.opacity * 0.09;
      finishes.set(source, copy);
    }
    part.material = finishes.get(source);
  });
  return {
    get z() { return frame.position.z; },
    set z(value) { frame.position.z = value; },
    request: () => sensor.request(),
    advance(dt, reduce, back = 0) {
      const closed = sensor.opening === 0;
      const amount = sensor.advance(dt, reduce);
      for (const { panel, side } of panels) {
        // Telescope the leaves into their side pockets.
        panel.position.x = side * (1.01 + 0.71 * amount);
        panel.scale.x = 1 - 0.71 * amount;
      }
      lamp.color.set(amount > 0.01 ? 0x5affba : 0xffac7c);
      // Stay visible through the closing stroke, then fade the frame away.
      visibility = reduce
        ? 0
        : Math.max(0, Math.min(1, visibility + (amount > 0 ? 4.5 : -1.8) * dt));
      const fade = visibility * visibility * (3 - 2 * visibility);
      for (const [source, copy] of finishes) {
        copy.color.copy(source.color);
        copy.opacity = source.opacity * (0.09 + 0.91 * Math.max(fade, back));
      }
      return closed && amount > 0;
    },
  };
}
