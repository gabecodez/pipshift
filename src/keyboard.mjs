import { BoxGeometry, Color, DynamicDrawUsage, InstancedMesh, MathUtils, Matrix4, Vector3 } from "three";
import { box, group, mat, paper } from "./geometry.mjs";

const { lerp, smoothstep } = MathUtils;
const cap = new BoxGeometry(0.109, 0.07, 0.102);
const capTop = 0.117, travel = 0.052;
const matrix = new Matrix4(), point = new Vector3();
const columnX = col => (col - 3) * 0.13;
const rowZ = row => (row - 1) * 0.128;
const colors = [new Color(0xb58887), new Color(0xc99e92), new Color(0xe2b9a6)];
const down = new Color(0x915669), tint = new Color();

// Each hand has a lane. The adult uses the whole board alone, or its
// rightmost columns when sharing. Key changes happen at the top of a stroke.
const lanes = [
  [[1, 8], [7, 14]],
  [[17, 10], [9, 16]],
  [[20, 13], [4, 5]],
  [[5, 13, 19, 12], [8, 1, 7, 15]],
];
const grip = [
  [[-0.34, 0.19], [-0.5, 0.06]],
  [[0.08, 0.21], [-0.17, 0.21]],
  [[0.48, 0.13], [0.12, 0.21]],
];

function placeHand(worker, board, hand, x, y, z, blend) {
  point.set(x, y, z).applyMatrix4(board.matrixWorld);
  hand.position.lerp(worker.body.worldToLocal(point), blend);
}

// Each desk keeps its last physical pose, including an interrupted pull.
// The inputs are collected after walking, seating and interruptions have
// been resolved, so a jump or a roster change alone cannot move anything.
export class Keyboard {
  constructor(parent) {
    this.board = group(parent);
    this.position = 0;
    this.place(0);
    box(this.board, paper, 0, 0, 0, 1.03, 0.1, 0.47);
    this.caps = new InstancedMesh(cap, mat(0xffffff), 21);
    this.caps.receiveShadow = true;
    this.caps.instanceMatrix.setUsage(DynamicDrawUsage);
    this.board.add(this.caps);
    this.depth = new Float32Array(21);
    this.previous = new Float32Array(21).fill(-1);
    this.paint();
    this.blocked = new Set();
    this.users = [];
    this.last = [];
    this.begin();
  }

  place(progress) {
    this.position = progress;
    this.board.rotation.y = lerp(1.28, 0.71, progress);
    this.board.position.set(lerp(-0.34, -0.57, progress), 1.285, lerp(0.18, 0.35, progress));
  }

  paint() {
    let changed = false;
    for (let i = 0; i < this.depth.length; i++) {
      const press = this.depth[i];
      if (this.previous[i] === press) continue;
      this.previous[i] = press;
      const row = Math.floor(i / 7);
      matrix.makeTranslation(columnX(i % 7), capTop - 0.035 - travel * press, rowZ(row));
      this.caps.setMatrixAt(i, matrix);
      this.caps.setColorAt(i, tint.copy(colors[row]).lerp(down, press));
      changed = true;
    }
    if (changed) {
      this.caps.instanceMatrix.needsUpdate = true;
      this.caps.instanceColor.needsUpdate = true;
    }
  }

  begin() {
    this.depth.fill(0);
    [this.last, this.users] = [this.users, this.last];
    this.users.length = 0;
    this.blocked.clear();
    this.occupied = false;
  }

  use(worker, actor, slot, time) {
    const previous = this.last[slot];
    const age = previous?.actor === actor ? previous.age : 0;
    this.users[slot] = { worker, actor, slot, time, age };
  }

  wasTyping(actor, slot) {
    const previous = this.last[slot];
    return previous?.actor === actor && previous.typing;
  }

  animate(dt, reduce) {
    const { users, board } = this;
    const mini = users[1] || users[0];
    const target = mini ? 1 : this.occupied ? this.position : 0;
    const owner = users[2] || mini;
    const current = this.pull && users[this.pull.slot];
    const continuing = current && current.actor === this.pull.actor && target === this.pull.target;
    if (!owner || reduce || (!continuing && target === this.position)) {
      this.pull = null;
      if (owner && reduce) this.place(target);
    } else {
      // Keep the same grip when a second typist joins. A new pair of
      // hands must reach the current location before continuing the slide.
      if (!continuing) {
        const { actor, slot, worker } = owner;
        const last = this.last[slot];
        const start = worker.hands.map((h, i) =>
          (last?.actor === actor ? last.tips[i] : h.position).clone());
        this.pull = { actor, slot, from: this.position, target, age: 0, start };
      }
      const move = this.pull;
      move.age += dt;
      const slide = smoothstep(move.age, 0.2, 0.62);
      this.place(lerp(move.from, move.target, slide));
      if (move.age >= 0.78) this.pull = null;
    }
    if (owner) board.updateWorldMatrix(true, false);
    users.forEach(user => {
      user.age += dt;
      user.typing = !this.pull && (reduce || user.age >= 0.16);
      this.pose(user, reduce);
      const last = this.last[user.slot];
      user.tips = user.worker.hands.map((hand, i) =>
        (last?.tips[i] ?? new Vector3()).copy(hand.position));
    });
    this.paint();
    return users.some(user => user.typing);
  }

  pose({ worker, slot, time, age, typing }, reduce) {
    const mini = slot < 2;
    const move = this.pull;
    const moving = move?.slot === slot;
    const reach = moving ? smoothstep(move.age, 0, 0.2) : 1;
    const release = moving ? smoothstep(move.age, 0.62, 0.78) : 1;
    const approach = reduce ? 1 : smoothstep(age, 0, 0.16);
    const radius = mini ? 0.099 : 0.19;
    if (!mini) {
      worker.body.rotation.x = 0.065 + 0.11 * this.position;
      worker.head.rotation.x -= 0.08 * this.position;
    }
    if (moving) {
      worker.body.rotation.x += (mini ? 0.23 : 0.09) * reach * (1 - release);
      worker.head.rotation.x += 0.15 * reach * (1 - release);
    }
    const lane = lanes[!mini && !this.position ? 3 : slot];
    worker.hands.forEach((hand, index) => {
      if (moving) {
        const [x, z] = grip[slot][index];
        hand.position.copy(move.start[index]);
        placeHand(worker, this.board, hand, x, radius + 0.065, z, reach);
        if (!release) return;
      }
      const phase = reduce ? 0 : time * (mini ? 17 : 13) + index * Math.PI;
      const beat = Math.cos(phase);
      const strike = !typing || reduce ? 0 : smoothstep(beat, 0.48, 0.98);
      const lift = !typing || reduce ? 0.5 : 1 - smoothstep(beat, -1, 0.48);
      const sequence = lane[index];
      const step = phase / (2 * Math.PI);
      const n = Math.floor(step);
      const key = sequence[n % sequence.length];
      const next = sequence[(n + 1) % sequence.length];
      const shift = smoothstep(step - n, 0.23, 0.77);
      const x = lerp(columnX(key % 7), columnX(next % 7), shift);
      const z = lerp(rowZ(Math.floor(key / 7)), rowZ(Math.floor(next / 7)), shift);
      const y = radius + capTop + lift * (mini ? 0.105 : 0.16) - travel * strike;
      placeHand(worker, this.board, hand, x, y, z, moving ? release : approach);
      this.depth[shift < 0.5 ? key : next] = strike;
    });
  }
}
