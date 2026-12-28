import { MathUtils } from "three";

export const directions = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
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

export function cameraControls(button, panel, orbit, pan, blocked) {
  const keys = new Set();
  const pad = panel.querySelector(".directions");
  const modes = panel.querySelectorAll("[data-mode]");
  let panning = false;
  function select(index) {
    orbit.index = wrap(index);
    for (const key of pad.querySelectorAll("[data-index]")) {
      const i = +key.dataset.index;
      key.setAttribute("aria-label", (panning ? "Pan " : "View from ") + directions[i]);
      if (panning) key.removeAttribute("aria-pressed");
      else key.setAttribute("aria-pressed", String(i === orbit.index));
    }
  }
  function toggle(open) {
    panel.hidden = !open;
    button.setAttribute("aria-expanded", String(open));
    if (open) select(orbit.index);
  }
  button.onclick = () => toggle(panel.hidden);
  for (const mode of modes) mode.onclick = () => {
    panning = mode.dataset.mode === "pan";
    for (const tab of modes) tab.setAttribute("aria-pressed", String(tab === mode));
    select(orbit.index);
  };
  directions.forEach((name, i) => {
    const key = document.createElement("button");
    key.dataset.index = i;
    key.textContent = name;
    key.style.gridArea = String(2 - Math.round(Math.cos(i * step))) + " / " +
      (2 + Math.round(Math.sin(i * step)));
    key.onclick = () => {
      if (!panning) select(i);
      else pan(-Math.sin(i * step) * 90, Math.cos(i * step) * 90);
    };
    pad.append(key);
  });
  document.addEventListener("pointerdown", e => {
    if (!panel.hidden && !panel.contains(e.target) && !button.contains(e.target)) toggle(false);
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && !panel.hidden) {
      toggle(false);
      button.focus();
      return;
    }
    if (e.defaultPrevented || !e.key.startsWith("Arrow") || e.altKey || e.metaKey ||
        e.ctrlKey || blocked() || e.target.closest("input,select,textarea,[contenteditable],dialog")) return;
    e.preventDefault();
    if (e.shiftKey || (!panel.hidden && panning)) {
      if (!keys.has(e.key)) {
        keys.add(e.key);
        const [x, y] = panVector(keys);
        pan(x * 24, y * 24);
      }
    } else if (!e.repeat) {
      if (e.key === "ArrowUp") select(0);
      else if (e.key === "ArrowDown") select(4);
      else select(orbit.index + (e.key === "ArrowRight" ? 1 : -1));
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

export function wallAlpha(axis, yaw) {
  return MathUtils.smoothstep(axis === "west" ? Math.sin(yaw) : Math.cos(yaw), 0.01, 0.58);
}
