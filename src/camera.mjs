import { MathUtils } from "three";

const step = Math.PI / 4;
export const bearing = index => (4 - index) * step;
export const wrap = index => ((index % 8) + 8) % 8;

// Camera position is a compass point around the office. Always take the
// shorter arc, including between northwest and north.
export class Orbit {
  index = 3;
  yaw = bearing(3);
  advance(dt, reduce) {
    const target = bearing(this.index);
    if (this.yaw === target) return false;
    const gap = target - this.yaw;
    const delta = Math.atan2(Math.sin(gap), Math.cos(gap));
    this.yaw = reduce || Math.abs(delta) < 0.003
      ? target : this.yaw + delta * (1 - Math.exp(-12 * dt));
    return true;
  }
}

// Project the footprint of each wing separately. A single bounding box
// wastes space over the missing corners of an L-shaped office.
export function frameOffice(yaw, rooms, width, height) {
  const s = Math.sin(yaw), c = Math.cos(yaw);
  const slope = 12.3 / Math.hypot(12.3, 20);
  let left = Infinity, right = -Infinity, top = -Infinity, bottom = Infinity;
  for (const [west, east, north, south] of rooms) {
    for (const x of [west, east]) for (const z of [north, south]) {
      const u = c * x - s * z, v = -slope * (s * x + c * z);
      left = Math.min(left, u);
      right = Math.max(right, u);
      bottom = Math.min(bottom, v - 0.55);
      top = Math.max(top, v + 4);
    }
  }
  return {
    u: (left + right) / 2, v: (top + bottom) / 2,
    scale: Math.max((right - left + 1.6) / width, (top - bottom + 1) / Math.max(100, height)),
  };
}

export function panVector(keys) {
  const x = Number(keys.has("ArrowLeft")) - Number(keys.has("ArrowRight"));
  const y = Number(keys.has("ArrowUp")) - Number(keys.has("ArrowDown"));
  const length = Math.hypot(x, y) || 1;
  return [x / length, y / length];
}

export function cameraControls({turn, pan, stop, blocked}) {
  const keys = new Set();
  document.addEventListener("keydown", e => {
    if (e.defaultPrevented || e.altKey || e.metaKey || e.ctrlKey || blocked() ||
        e.target.closest("input,select,textarea,[contenteditable],dialog")) return;
    if (e.key === "Escape") return stop();
    if (!e.key.startsWith("Arrow")) return;
    e.preventDefault();
    if (e.shiftKey) {
      if (!keys.has(e.key)) {
        keys.add(e.key);
        const [x, y] = panVector(keys);
        pan(x * 24, y * 24);
      }
    } else if (!e.repeat) {
      turn(e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0,
        e.key === "ArrowUp" ? 0 : 4);
    }
  });
  document.addEventListener("keyup", e => {
    keys.delete(e.key);
    if (e.key === "Shift") keys.clear();
  });
  window.addEventListener("blur", () => keys.clear());
  return dt => {
    if (!keys.size) return;
    if (blocked()) return keys.clear();
    const [x, y] = panVector(keys);
    pan(x * 400 * dt, y * 400 * dt);
  };
}

// A shot belongs to a session, never to a reusable seat. Keep tracking a
// moving subject until the next shot, even if the roster order changes.
export class OfficeTour {
  elapsed = 0;
  shot = 0;
  seen = new Set();
  constructor(initial) {
    this.current = initial;
  }
  advance(people, dt, reduce) {
    if (!people.length) return null;
    let subject = people.find(p => p.id === this.id);
    if (!subject || this.elapsed >= 9) {
      const active = people.filter(p => p.working);
      const cast = active.length ? active : people;
      if (cast.every(p => this.seen.has(p.id))) this.seen.clear();
      subject = cast.find(p => !this.seen.has(p.id) && p.id !== this.id) ?? cast[0];
      this.seen.add(subject.id);
      this.id = subject.id;
      this.start = this.current;
      this.elapsed = 0;
      this.shot++;
    }
    this.elapsed += dt;
    const phase = reduce ? 0.5 : Math.min(1, this.elapsed / 9);
    const blend = reduce ? 1 : MathUtils.smoothstep(this.elapsed, 0, 2.8);
    // A gentle sideways dolly and push in. Alternating the direction keeps
    // consecutive shots continuous, including in single-agent offices.
    const sweep = (this.shot % 2 ? 1 : -1) * Math.cos(phase * Math.PI);
    const target = 0.72 + sweep * 0.52;
    const delta = target - this.start.yaw;
    const yaw = this.start.yaw + Math.atan2(Math.sin(delta), Math.cos(delta)) * blend;
    const span = MathUtils.lerp(this.start.span, (subject.mini ? 7.1 : 10.6) + sweep * 0.74, blend);
    const position = subject.position.clone();
    position.y += subject.mini ? 0.79 : 1.39;
    position.x -= 0.36;
    const center = this.start.center.clone().lerp(position, blend);
    return this.current = {center, yaw, span};
  }
}

export function wallAlpha(axis, yaw) {
  const dot = { north: Math.cos(yaw), south: -Math.cos(yaw),
    west: Math.sin(yaw), east: -Math.sin(yaw) };
  return MathUtils.smoothstep(dot[axis], 0.01, 0.58);
}
