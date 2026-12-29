import { MathUtils } from "three";
import { group, box, ink, paper, rose, gold } from "./geometry.mjs";

// One folding laptop per pooled rig. Only the session owns the opening
// animation so reordering a roster cannot move an open lid to another lap.
function buildLaptop(worker) {
  const base = group(worker.p, 0, 0.43, 0.78);
  box(base, paper, 0, 0, 0, 1.25, 0.11, 0.72);
  const hinge = group(base, 0, 0.08, 0.32);
  box(hinge, rose, 0, 0.42, 0, 1.26, 0.87, 0.105);
  box(hinge, ink, 0, 0.42, -0.059, 1.12, 0.73, 0.035);
  // A pale pixel heart on the back and a tiny scrolling terminal inside.
  for (const [y, w] of [[0.33, 0.09], [0.42, 0.27], [0.51, 0.45]])
    box(hinge, paper, 0, y, 0.058, w, 0.091, 0.022);
  for (const side of [-1, 1])
    box(hinge, paper, side * 0.135, 0.60, 0.058, 0.18, 0.091, 0.022);
  const lines = [gold, 0x67efcb, paper, 0x67efcb].map((color, i) =>
    box(hinge, color, 0, 0.65 - i * 0.14, -0.083, 1, 0.065, 0.015));
  const keys = [-1, 1].map(side => {
    const row = group(base, side * 0.29, 0.1, -0.08);
    for (const x of [-0.17, 0, 0.17])
      for (const z of [-0.09, 0.09])
        box(row, 0x97708c, x, 0, z, 0.14, 0.07, 0.14);
    return row;
  });
  base.traverse(node => { node.castShadow = false; });
  return { base, hinge, lines, keys };
}

export function lapWork(worker, actor, time, dt, reduce, active, watching) {
  actor.laptopTyping = false;
  if (!active) {
    actor.lid = 0;
    if (worker.laptop) worker.laptop.base.visible = false;
    return;
  }
  const { base, hinge, lines, keys } = worker.laptop ??= buildLaptop(worker);
  base.visible = true;
  actor.lid = reduce ? 1 : Math.min(1, (actor.lid || 0) + dt * 2.6);
  const open = MathUtils.smoothstep(actor.lid, 0, 1);
  base.scale.setScalar(0.3 + open * 0.7);
  hinge.rotation.x = MathUtils.lerp(-1.46, 0.17, open);
  const typing = actor.laptopTyping = !watching && open === 1;
  const clock = typing && !reduce ? time : 0;
  worker.body.position.y = -0.77 + 0.025 * Math.sin(clock * 9);
  worker.body.rotation.x = 0.09;
  worker.head.rotation.x = 0.22 + 0.045 * Math.sin(clock * 6);
  worker.feet.forEach((foot, i) => {
    foot.position.set(i ? 0.44 : -0.44, 0.19, 0.57);
    const strike = clock ? Math.cos(clock * 17 + i * Math.PI) : 0;
    keys[i].position.y = 0.10 - 0.045 * Math.max(0, strike);
    const hand = worker.hands[i];
    hand.position.set(i ? 0.29 : -0.29, 1.56 - 0.12 * strike, 0.6 + (1 - open) * 0.18);
  });
  lines.forEach((line, i) => {
    line.scale.x = 0.16 + ((Math.floor(clock * 9) + 6 * i) % 14) * 0.054;
    line.position.x = -0.48 + line.scale.x / 2;
  });
}
