import { box, cyl, group, ink, paper, rose, gold, orb } from "./geometry.mjs";
import { gymX, gymZ } from "./navigation.mjs";

function dumbbell(owner, color) {
  const weight = group(owner);
  cyl(weight, paper, 0, 0, 0, 0.1, 0.8).rotation.z = Math.PI / 2;
  for (const side of [-1, 1]) {
    cyl(weight, ink, 0.36 * side, 0, 0, 0.27, 0.18).rotation.z = Math.PI / 2;
    cyl(weight, color, 0.46 * side, 0, 0, 0.22, 0.11).rotation.z = Math.PI / 2;
  }
  return weight;
}

// One shared room, reached through the opening on the first cross aisle.
export function buildGym({ room, wall, windowPane, finish, target, scene }) {
  const gym = group(room, gymX, 0, gymZ);
  box(gym, finish.base, 0, -0.56, 0, 6.4, 0.28, 9.4);
  box(gym, finish.edge, 0, -0.34, 0, 6.55, 0.38, 9.5);
  box(gym, finish.lip, 0, -0.14, 0, 6.6, 0.19, 9.55);
  for (let i = 0; i < 13; i++)
    box(
      gym,
      i % 2 ? finish.tile : finish.frame,
      0,
      -0.05,
      (i - 6) * 0.72,
      6.4,
      0.1,
      0.71,
    );
  windowPane(wall(gymX, -5.68, 6.45, 0), 2.17, 1.03);
  // Keep the front edge low so the workout is visible from the lobby.
  box(gym, finish.panel, 3.1, 0.45, 0, 0.18, 0.9, 9.4);
  box(gym, finish.sill, 3.1, 0.95, 0, 0.22, 0.1, 9.4);
  box(gym, finish.panel, 0, 0.42, 4.6, 6.4, 0.84, 0.18);
  box(gym, finish.trim, 0, 0.89, 4.6, 6.4, 0.1, 0.22);
  for (const [height, color, size] of [
    [0.01, ink, 4.35],
    [0.035, paper, 4.18],
    [0.06, 0x78d9c5, 4.02],
  ]) {
    box(gym, color, 0, height, 0, size, 0.025, size + 0.26);
  }
  for (const side of [-1, 1])
    for (let i = -1; i <= 1; i++)
      box(gym, paper, i * 0.39, 0.08, side * 1.8, 0.24, 0.02, 0.08);
  // Free weights and a pixel heart over the rack.
  const rack = group(gym, -0.45, 0, -3.42);
  for (const side of [-1, 1])
    box(rack, ink, side * 1.97, 0.7, 0, 0.16, 1.4, 0.82);
  for (const [level, y] of [0.22, 1].entries()) {
    box(rack, finish.wood, 0, y, 0, 4.1, 0.16, 0.76);
    for (let j = -1; j <= 1; j++) {
      const weight = dumbbell(rack, [0x70c9ff, rose, gold][j + 1]);
      weight.position.set(j * 1.18, y + 0.35, 0);
      weight.scale.setScalar(level ? 0.9 : 1);
    }
  }
  const picture = group(gym);
  picture.userData.wallSide = "north";
  picture.position.x = -0.25;
  box(picture, finish.frame, -0.45, 2.96, -4.18, 3.88, 1.99, 0.16);
  box(picture, ink, -0.45, 2.96, -4.07, 3.66, 1.8, 0.09);
  for (const [i, line] of [
    "0110110",
    "1111111",
    "1111111",
    "0111110",
    "0011100",
    "0001000",
  ].entries())
    for (const [j, bit] of [...line].entries())
      if (bit === "1")
        box(
          picture,
          i === 1 && j === 1 ? paper : rose,
          -0.45 + (j - 3) * 0.22,
          3.52 - i * 0.22,
          -3.98,
          0.225,
          0.225,
          0.1,
        );
  for (const side of [-1, 1])
    for (let i = 0; i < 3; i++)
      box(
        picture,
        gold,
        -0.45 + side * (1.02 + 0.29 * i),
        2.96,
        -3.98,
        0.22,
        0.42 + i * 0.22,
        0.12,
      );
  orb(gym, 0xb499fa, 2.21, 0.77, -3.36, 0.76, 0.76);
  for (let i = 0; i < 3; i++)
    cyl(
      gym,
      [rose, 0x7ec8ff, gold][i],
      2.43,
      0.53,
      2.44+i*0.58,
      0.262,
      1.06,
    );
  target(gym, "Gym", 0, 0.7, 0, 5.8, 1.5, 8.7);
  const weights = [dumbbell(scene, rose), dumbbell(scene, rose)];
  for (const weight of weights) {
    weight.visible = false;
    // The room's shadow map is baked. Only the rack should cast into it.
    weight.traverse((part) => (part.castShadow = false));
  }
  return { weights };
}

// Five presses, a two-second breather, then five more. Only time on the
// mat counts toward the workout, even when traffic slows the approach.
export const workoutSeconds = 16;
export function pressHeight(age) {
  const setTime = age < 7 ? age : Math.max(0, age - 9);
  return 0.5 - 0.5 * Math.cos((setTime * 10 * Math.PI) / 7);
}

// The same pair of weights follows the hands of the current visitor.
// Feet stay planted while the torso dips in anticipation of each press.
export function exercise(worker, weights, age, reduce) {
  const { body, head, hands, eyes } = worker;
  const lift = reduce ? 0.93 : pressHeight(age);
  body.position.y = -0.58 + 0.21 * lift;
  head.rotation.x = 0.18 - 0.41 * lift;
  head.rotation.z = 0;
  hands.forEach((hand, j) => {
    const side = j ? 1 : -1;
    hand.position.set(side * (0.88 + 0.16 * lift), 1.3 + 1.51 * lift, 0.48);
    if (!reduce && lift > 0.9) eyes[j].scale.y = 0.15;
    const weight = weights[j];
    // Dialogue adds a torso bounce after the press pose. Keep the grip in
    // hand-local coordinates so every subsequent gesture moves the weight.
    if (weight.parent !== hand) hand.add(weight);
    weight.visible = true;
    weight.rotation.z = side * (lift - 0.5) * 0.32;
  });
}

// Live exercise is visual only. A real interruption always takes priority.
export function workoutSchedule() {
  let next = 55,
    cursor = 0;
  return (agents, time, available, requested = false) => {
    if (!requested && time < next) return -1;
    for (let n = 0; n < agents.length; n++) {
      const i = (cursor + n) % agents.length,
        a = agents[i];
      if (
        a.state === "idle" &&
        !a.outing &&
        !a.question &&
        !a.meeting &&
        a.talkingTo == null &&
        available(i)
      ) {
        next = time + 75 + 15 * (i % 3);
        cursor = i + 1;
        return i;
      }
    }
    return -1;
  };
}
