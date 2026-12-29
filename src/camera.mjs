import { MathUtils } from "three";

const step = Math.PI / 4;
export const bearing = index => (4 - index) * step;
export const wrap = index => ((index % 8) + 8) % 8;

// Camera position is a compass point around the office. Always take the
// shorter arc, including between northwest and north.
function shortestTurn(from, to) {
  return Math.atan2(Math.sin(to - from), Math.cos(to - from));
}

export class Orbit {
  index = 3;
  yaw = bearing(3);
  advance(dt, reduce) {
    const target = bearing(this.index);
    if (this.yaw === target) {
      this.turn = null;
      return false;
    }
    if (this.turn?.target !== target) {
      const arc = shortestTurn(this.yaw, target);
      this.turn = { target, arc, from: this.yaw, time: 0,
        duration: 0.18 + 0.06 * Math.abs(arc) / step };
    }
    const turn = this.turn;
    turn.time += dt;
    const phase = reduce ? 1 : MathUtils.smoothstep(turn.time, 0, turn.duration);
    this.yaw = phase === 1 ? target : turn.from + turn.arc * phase;
    if (phase === 1) this.turn = null;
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
        pan(x * 14, y * 14);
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
    pan(x * 250 * dt, y * 250 * dt);
  };
}

// Seven front-facing shots per cutaway. Alternate the diagonals and
// rotate through the less common side and rear views without random runs.
const frontViews = [3, 4, 5, 4];
const cutaways = [2, 6, 1, 7, 0];

// A shot belongs to a session, never to a reusable seat. Keep tracking a
// moving subject until the next shot, even if the roster order changes.
export class OfficeTour {
  elapsed = 0;
  close = false;
  seen = new Set();
  constructor(initial) {
    this.current = initial;
    // Enter the tour from the nearest bearing instead of spinning back to southeast.
    this.index = wrap(4 - Math.round(initial.yaw / step));
    this.front = this.index >= 5 ? 2 : this.index === 4 ? 1 : 0;
    this.shot = 0;
  }
  advance(people, dt, reduce) {
    if (!people.length) return null;
    let subject = people.find(p => p.id === this.id);
    if (!subject || this.elapsed >= 14) {
      const active = people.filter(p => p.working);
      const cast = active.length ? active : people;
      if (cast.every(p => this.seen.has(p.id))) this.seen.clear();
      subject = cast.find(p => !this.seen.has(p.id) && p.id !== this.id) ?? cast[0];
      this.seen.add(subject.id);
      this.id = subject.id;
      this.start = this.current;
      this.elapsed = 0;
      this.close = !this.close;
      if (this.shot > 0) {
        if (this.shot % 8 === 7)
          this.index = cutaways[Math.floor(this.shot / 8) % cutaways.length];
        else {
          if (this.index === frontViews[this.front])
            this.front = (this.front + 1) % frontViews.length;
          this.index = frontViews[this.front];
        }
      }
      this.shot++;
      this.angle = bearing(this.index);
      const arc = Math.abs(shortestTurn(this.start.yaw, this.angle));
      this.turnDuration = 1.2 + Math.max(0, arc / step - 1) * 0.6;
      // Choose once per shot. A moving subject must not reset the easing.
      const distance = this.start.center.distanceTo(subject.position);
      this.travel = MathUtils.clamp(distance / 5, 3.6, 6);
    }
    this.elapsed += dt;
    const blend = reduce ? 1 : MathUtils.smoothstep(this.elapsed, 0, this.travel);
    const turn = reduce ? 1 : MathUtils.smoothstep(this.elapsed, 0, this.turnDuration);
    const yaw = turn === 1 ? this.angle
      : this.start.yaw + shortestTurn(this.start.yaw, this.angle) * turn;
    // Orthographic span is the visible short edge in office units. A slow
    // push after the pan keeps pixels square and the compass bearing fixed.
    const push = reduce ? 0 : MathUtils.smoothstep(this.elapsed, this.travel, 12.8);
    const framing = this.close ? 8.2 - 2.8 * push : 11.4 - 1.6 * push;
    const span = MathUtils.lerp(this.start.span, framing * (subject.mini ? 0.65 : 1), blend);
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
