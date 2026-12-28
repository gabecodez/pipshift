import { box, cyl, group, soft, orb, ink, rose, paper, gold, lit } from "./geometry.mjs";
import { arcadeX, arcadeZ, loungePath } from "./navigation.mjs";

// One trip per continuous handoff, even if the same marker survives many polls.
export function contextTrip(actor, agent, traffic) {
  if (!actor || !agent.compacting || actor.tookBreak || !actor.visible ||
      actor.leg || actor.visit || !actor.position.equals(actor.home)) return;
  const path = loungePath(actor.home);
  if (!traffic.canStart(actor, path)) return;
  actor.tookBreak = true;
  return { path, lounge: true, handoff: true };
}

export function buildLounge(room, finish, wall, target, movable) {
  const floor = group(room, 11.45, 0, -13.2);
  box(floor, finish.base, 0, -0.49, 0, 8.6, 0.42, 7.2);
  box(floor, finish.edge, 0, -0.22, 0, 8.68, 0.21, 7.3);
  box(floor, finish.lip, 0, -0.06, 0, 8.68, 0.12, 7.3);
  wall(11.45, -16.63, 8.6, 0, room);
  for (const [x, z, w, d] of [[4.18, 0, 0.2, 7.2], [0, 3.54, 8.6, 0.2], [-4.29, -1.23, 0.2, 4.74]]) {
    box(floor, finish.panel, x, 0.43, z, w, 0.86, d);
    box(floor, finish.sill, x, 0.92, z, w + 0.06, 0.12, d + 0.06);
  }
  // Woven rug, scalloped couch and a pixel sunset above it.
  for (const [i, color] of [0xb888ca, paper, 0xc9adf7].entries())
    box(floor, color, -1.48, 0.015 + i * 0.014, 1.1, 4.72-i*0.28, 0.025, 3.32-i*0.28);
  const sofa = group(floor, -1.55, 0, -1.78);
  soft(sofa, 0x427790, 0, 0.45, 0, 4, 0.68, 1.72);
  for (const sign of [-1,1]) {
    soft(sofa, 0x62b4b2, sign*0.85, 1.32, -0.71, 1.7, 1.65, 0.54);
    soft(sofa, 0x92dfcc, sign*0.85, 0.83, 0.19, 1.69, 0.46, 1.44);
    soft(sofa, 0x58b4b1, sign*1.91, 0.99, 0, 0.5, 1.03, 1.85);
    soft(sofa, sign > 0 ? gold : rose, sign*1.21, 1.41, -0.07, 0.85, 0.85, 0.43).rotation.z=0.19*sign;
  }
  const picture = group(sofa);
  picture.userData.wallSide = "north";
  box(picture, finish.frame, 0, 3.13, -1.4, 3.5, 1.72, 0.18);
  box(picture, 0xffb18a, 0, 3.13, -1.28, 3.24, 1.48, 0.05);
  orb(picture, 0xffee98, -0.55, 3.28, -1.21, 0.47, 0.47, 0.07);
  for (let i=0;i<12;i++) {
    const h = 0.45+0.29*Math.sin(i*0.8);
    box(picture, 0x906baf, i*0.27-1.485, 2.39+h/2, -1.15, 0.27, h, 0.08);
  }
  const cab = group(room, arcadeX, 0, arcadeZ - 2.32);
  box(cab, 0x645295, 0, 1.7, 0, 2.24, 3.4, 1.64);
  box(cab, rose, 0, 3.39, 0.27, 2.42, 0.55, 1.98);
  box(cab, ink, 0, 2.29, 0.85, 1.94, 1.59, 0.16);
  for (let i=-2;i<=2;i++) box(cab, gold, i*0.36, 3.38, 1.28, 0.19, 0.24, 0.09);
  box(cab, rose, 0, 1.31, 0.91, 2.3, 0.26, 0.8);
  cyl(cab, ink, -0.5, 1.57, 1.1, 0.055, 0.32);
  orb(cab, gold, -0.5, 1.78, 1.1, 0.14, 0.14);
  for (const x of [0.28,0.62]) cyl(cab, paper, x, 1.49, 1.07, 0.12, 0.15);
  const ball = movable(box(cab, lit(gold), 0, 2.25, 0.97, 0.14, 0.14, 0.08));
  const paddles = [-1,1].map((s) => movable(box(cab, lit(s===1?rose:0x87ffee), s*0.79, 2.23, 0.97, 0.09, 0.39, 0.08)));
  target(cab, "Arcade", 0, 1.8, 0, 2.42, 3.7, 2.57);
  return (time, playing, still) => {
    const t = still ? 0 : time * (playing ? 4 : 1);
    ball.position.x = 0.69 * Math.asin(Math.sin(t)) / (Math.PI/2);
    ball.position.y = 2.28 + 0.52 * Math.sin(t*1.68);
    paddles.forEach((p,i) => p.position.y = 2.28 + 0.44*Math.sin(t*1.68 + (i?1:-1)*0.4));
  };
}

export function playArcade({ hands, head, body }, time, still) {
  const t = still ? 0 : time;
  head.rotation.y = Math.sin(t*4)*0.18;
  body.rotation.z = Math.sin(t*3)*0.085;
  hands[1].position.set(0.49+0.09*Math.sin(t*8), 1.72, 0.92);
  hands[0].position.set(-0.42, 1.65+0.08*Math.sin(t*19), 0.92);
}
