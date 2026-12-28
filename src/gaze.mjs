import { Quaternion, Vector3 } from "three";

// Eye motion follows the session even when the office reassigns its model.
// Each pose sets its own eye height first, so a blink can only close it further.
export class Gaze {
  constructor(random = Math.random) {
    this.random = random;
    this.memory = new WeakMap();
    this.present = new Map();
    this.offset = new Vector3();
  }

  add(actor, rig, mode = "free") {
    if (!rig.p.visible) return;
    let state = this.memory.get(actor);
    if (!state) {
      state = {
        position: new Vector3(), inverse: new Quaternion(),
        blink: 0.55 + this.random() * 4, glance: this.random() * 1.2,
        x: 0, y: 0, dx: 0, dy: 0,
      };
      this.memory.set(actor, state);
    }
    if (state.mode !== mode) {
      state.mode = mode;
      state.target = null;
      state.fixation = state.column = state.row = 0;
    }
    state.rig = rig;
    this.present.set(actor, state);
  }

  // Transform into the viewer's head coordinates, independent of camera yaw.
  distance(viewer, other) {
    const delta = this.offset.subVectors(other.position, viewer.position);
    const distance = delta.length();
    if (distance < 0.1 || distance > 6.5) return Infinity;
    delta.applyQuaternion(viewer.inverse);
    return delta.z < -0.12 * distance ? Infinity : distance;
  }

  look(state, dt) {
    if ((state.fixation -= dt) <= 0) {
      if (state.mode === "screen") {
        // Short stops across a line, then a quick return to the next line.
        if (!state.column) state.steps = 3 + Math.floor(this.random() * 3);
        state.dx = -0.1 + 0.2 * state.column / state.steps;
        state.dy = 0.018 - 0.025 * state.row;
        if (++state.column > state.steps) {
          state.column = 0;
          state.row = (state.row + 1) % 4;
        }
        state.fixation = 0.14 + this.random() * 0.22;
      } else {
        const range = state.mode === "dialogue" ? 0.024 : 0.055;
        state.dx = (this.random() * 2 - 1) * range;
        state.dy = (this.random() - 0.5) * range;
        state.fixation = 0.24 + this.random() * 0.82;
      }
    }
    // Search only at the start of a glance. Track the same passer-by between
    // fixations, then release them even if they stay beside the desk.
    if (state.mode === "free" && (state.glance -= dt) <= 0) {
      if (!state.target) {
        let best = Infinity;
        for (const [actor, other] of this.present) {
          if (other === state) continue;
          const score = this.distance(state, other) * (actor.leg ? 0.55 : 1);
          if (score < best) {
            best = score;
            state.target = actor;
          }
        }
        state.glance = 0.7 + this.random() * 1.2;
      } else {
        state.target = null;
        state.glance = 1.2 + this.random() * 2.3;
      }
    }
    let x = state.dx, y = state.dy;
    if (state.target) {
      const other = this.present.get(state.target);
      const distance = other ? this.distance(state, other) : Infinity;
      if (distance === Infinity) state.target = null;
      else {
        x = 0.12 * this.offset.x / distance + x * 0.22;
        y = 0.084 * this.offset.y / distance + y * 0.22;
      }
    }
    const response = 1 - Math.exp(-32 * dt);
    state.x += (x - state.x) * response;
    state.y += (y - state.y) * response;
  }

  blink(state, dt) {
    state.blink -= dt;
    if (state.blink > 0) return 1;
    const elapsed = -state.blink;
    if (elapsed < 0.18)
      return Math.max(0.08, 1 - elapsed / 0.052, (elapsed - 0.078) / 0.102);
    state.double = !state.double && this.random() < 0.09;
    state.blink = state.double ? 0.1 : 2.4 + this.random() * 4;
    return 1;
  }

  update(dt, reduce) {
    if (!reduce) for (const state of this.present.values()) {
      const { head } = state.rig;
      head.getWorldPosition(state.position);
      head.getWorldQuaternion(state.inverse).invert();
    }
    for (const state of this.present.values()) {
      const still = reduce || state.mode === "sleep";
      if (still) state.x = state.y = 0;
      else this.look(state, dt);
      const lid = still ? 1 : this.blink(state, dt);
      state.rig.eyes.forEach((eye, i) => {
        eye.position.x = (i ? 0.33 : -0.33) + state.x;
        eye.position.y = 0.022 + state.y;
        eye.scale.y *= lid;
      });
      state.rig = null;
    }
    this.present.clear();
  }
}
