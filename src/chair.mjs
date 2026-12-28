import { MathUtils } from "three";

// Dimensions are in the rotating chair's local coordinates (+Z is forward).
export const cushion = {
  y: 0.78,
  z: -0.17,
  width: 1.28,
  height: 0.31,
  depth: 1.1,
};
export const backrest = {
  y: 1.1,
  z: -0.75,
  width: 1.05,
  height: 0.78,
  depth: 0.16,
};
const surface = cushion.y + cushion.height / 2;
const edge = cushion.z + cushion.depth / 2;
const { smoothstep, lerp } = MathUtils;

export function chairDistance(actor) {
  if (actor.scale !== 1) return Infinity;
  return Math.min(
    actor.staged ? Infinity : actor.position.distanceTo(actor.home),
    actor.from ? actor.position.distanceTo(actor.from) : Infinity,
  );
}

// Turn on the aisle side of the chair. Keep the heels in front of the
// cushion until they lift clear, and land beyond the caster wheels.
export function chairPose(distance) {
  const standing = smoothstep(distance, 1.13, 1.85);
  const hop = smoothstep(distance, 0, 0.58);
  return {
    standing,
    turn: smoothstep(distance, 0.72, 1.82),
    bodyY: surface - 0.785 + 0.01 + 0.24 * hop,
    shoeY: surface - 0.04 + 0.27 * hop,
    shoeZ: Math.max(0.08, edge + 0.285 - 0.87 * distance),
  };
}

export function sit(worker, actor, seat = worker.home) {
  const distance = chairDistance(actor);
  if (distance >= 1.85) return;
  const { standing, turn, bodyY, shoeY, shoeZ } = chairPose(distance);
  const { p, body, feet } = worker;
  if (actor.angle != null) p.rotation.y = actor.angle * turn;
  else if (
    distance === 0 &&
    (actor.leg || actor.exiting || !actor.home.equals(seat))
  ) {
    p.rotation.y = actor.seatYaw ?? 0;
  }
  if (distance === 0)
    actor.seatYaw = Math.atan2(Math.sin(p.rotation.y), Math.cos(p.rotation.y));
  if (distance === 0 && actor.angle == null) {
    // Keep the sleeping sway and gentle breathing above the cushion.
    const breath = Math.max(0, body.position.y + 0.57);
    body.position.y = bodyY + 0.57 * Math.abs(body.rotation.z) + breath;
  } else {
    body.rotation.z *= standing;
    body.position.y = lerp(bodyY, body.position.y, standing);
  }
  for (const shoe of feet) {
    shoe.position.y = lerp(shoeY, shoe.position.y, standing);
    shoe.position.z = lerp(shoeZ, shoe.position.z, standing);
  }
}
