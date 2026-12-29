import { Vector3 } from "three";

// The keyboard and the reach targets share one transform. The desk is
// slightly narrower than its local coordinates, but actors are not scaled.
const top = 1.235,
  deskWidth = 0.95;
// Both landing spots are inside the fixed front lip (z = 1.10).
const shared = { x: -0.57, z: 0.35, angle: 0.71, stretch: 1.12 };
const lane = (slot) => (slot ? -0.46 : -1.40);
const edge = 0.93;
export function shareKeys(keys, amount) {
  const turn = Math.min(1, amount * 1.5);
  keys.rotation.y = 1.28 + (shared.angle - 1.28) * turn;
  keys.position.set(
    -0.27 + (shared.x + 0.27) * turn,
    1.27,
    0.47 + (shared.z - 0.47) * turn,
  );
  keys.scale.x = 1 + (shared.stretch - 1) * turn;
}

// Two small pairs of hands on the left and middle, adult hands on the right.
// Resolve each key into torso space after leaning, so both poses hit the keys.
const target = new Vector3();
function reach(worker, seat, slot, beat, blend) {
  const mini = slot < 2;
  const { x, z, angle, stretch } = shared;
  const c = Math.cos(angle),
    s = Math.sin(angle);
  for (const [i, hand] of worker.hands.entries()) {
    const side = i ? 1 : -1;
    const along =
      ([-0.33, -0.04, 0.32][slot] + side * (mini ? -0.068 : 0.09)) * stretch;
    const across = mini ? 0.09 : -0.05 + side * 0.105;
    const press = (1 + beat * side) / 2;
    target.set(
      seat[0] + deskWidth * (x + along * c + across * s),
      1.36 + (mini ? 0.1 : 0.19) + press * (mini ? 0.085 : 0.13),
      seat[1] + z - along * s + across * c,
    );
    hand.position.lerp(worker.body.worldToLocal(target), blend);
  }
}

export function leanToShare(worker, seat, amount, time, reduce) {
  const turn = Math.min(1, amount * 1.5);
  const beat = reduce ? 0 : Math.sin(time * 13);
  worker.body.rotation.x = (0.165 + 0.018 * Math.abs(beat)) * turn;
  worker.head.rotation.x -= 0.08 * turn;
  // Allow the chair to swivel into position before stretching the arms.
  const facing = Math.max(0, -Math.sin(worker.p.rotation.y));
  reach(worker, seat, 2, beat, turn * Math.min(1, facing * 1.12));
}

// Keep the ground spot reserved in OfficeTraffic during the hop. Store
// the progress on the session actor, since roster polls can reorder meshes.
export function climb(
  actor,
  dest,
  bay,
  slot,
  wantsKeys,
  dt,
  reduce,
  watching = false,
) {
  const old = actor.perch;
  const ready =
    actor.visible &&
    !actor.leg &&
    !actor.visit &&
    actor.position.equals(dest) &&
    actor.home.equals(dest);
  const up =
    ready &&
    (wantsKeys || (watching && old)) &&
    (!old || (old.bay === bay && old.slot === slot));
  // Finish a fall even if the task changes midair. The floor reservation
  // stays put until landing, and only a still-working mini climbs back up.
  if (old?.slip != null && !reduce) {
    old.slip += dt;
    if (old.slip < 1.08) return old;
    delete old.slip;
    old.amount = 0;
    old.recovering = true;
  }
  if (old && reduce) delete old.slip;
  const target = up ? 1 : 0;
  const amount = reduce
    ? target
    : Math.min(
        1,
        Math.max(0, (old?.amount ?? 0) + ((up ? 1 : -1) * dt) / 0.45),
      );
  if (!amount) {
    delete actor.perch;
    return null;
  }
  const perch = (actor.perch ??= { bay, slot });
  perch.amount = amount;
  perch.typing = wantsKeys && up && amount === 1;
  perch.watching = watching;
  if (perch.typing) delete perch.recovering;
  if (perch.typing && !reduce && dt > 0) {
    // Count only actual typing time. Stagger siblings and vary later
    // mishaps without tying the odds to the display's frame rate.
    actor.balanceIn ??= 8 + slot * 6 + Math.random() * 5;
    actor.balanceIn -= dt;
    if (actor.balanceIn <= 0) {
      actor.balanceIn = 32 + Math.random() * 24;
      perch.slip = 0;
      perch.typing = false;
    }
  }
  return perch;
}

export function onDesk(worker, perch, seat, t, reduce) {
  const { p, hands, head, feet, body } = worker;
  const { slot, amount } = perch;
  body.rotation.x = 0;
  if (perch.slip != null) {
    tumble(worker, seat, slot, perch.slip);
    return;
  }
  const slide = Math.max(0, (amount - 0.35) / 0.65);
  const spring = Math.sin(Math.PI * amount);
  p.position.x += (seat[0] + lane(slot) * deskWidth - p.position.x) * slide;
  p.position.z +=
    (seat[1] + edge - p.position.z) * slide + 0.26 * spring;
  p.position.y = top * amount + 1.03 * spring;
  p.rotation.y = Math.PI + (slot ? 0.29 : -0.86) * slide;
  const time = reduce ? 0 : t;
  const beat = reduce ? 0 : Math.sin(time * 17 + slot * 2.1);
  // Teeter on one toe with an occasional little kick for balance.
  const wobble = reduce ? 0 : Math.sin(time * 3.6 + slot) * amount;
  const kick = reduce ? 0 : Math.max(0, Math.sin(time * 2.6 + slot * 2)) ** 3;
  body.position.y = -0.63 + 0.038 * Math.abs(beat);
  body.rotation.x =
    (perch.watching ? 0.07 : 0.17 + 0.026 * Math.abs(beat)) * slide;
  body.rotation.z = 0.095 * wobble;
  head.rotation.x = perch.watching ? -0.24 : 0.12 + 0.1 * Math.sin(time * 8);
  head.rotation.z = -0.17 * wobble;

  for (const [i, hand] of hands.entries()) {
    const side = i ? 1 : -1;
    const lift = i === slot ? kick : 0;
    feet[i].position.set(
      side * 0.22,
      0.195 + 0.28 * lift,
      -0.015 - 0.32 * lift,
    );
    hand.position.set(
      side * 0.38 + 0.11 * Math.sin(time * 5),
      1.24 + spring,
      0.44,
    );
  }
  if (perch.typing) reach(worker, seat, slot, beat, 1);
}

// Windmill, slip backwards over the edge, squash on landing and spring up.
// The root only turns around Y, so its shadow stays flat on the floor.
function tumble(worker, seat, slot, age) {
  const { p, body, head, hands, feet, eyes, mouth } = worker;
  const side = slot ? 1 : -1;
  const windup = Math.min(1, age / 0.34);
  const fall = Math.min(1, Math.max(0, (age - 0.34) / 0.48));
  const land = Math.max(0, (age - 0.82) / 0.26);
  const flail = Math.sin(Math.PI * Math.min(1, age / 0.82));
  const squash = Math.sin(Math.PI * land);
  const reach = 1 - fall;
  p.position.x += (seat[0] + lane(slot) * deskWidth - p.position.x) * reach;
  p.position.z +=
    (seat[1] + edge - p.position.z) * reach +
    0.23 * windup * reach +
    0.19 * Math.sin(Math.PI * fall);
  p.position.y = top * (1 - fall * fall) + 0.26 * fall * reach;
  p.rotation.y = Math.PI + (slot ? 0.29 : -0.86) * reach + side * 0.92 * flail;
  body.rotation.z =
    side *
    (0.24 * Math.sin(age * 19) * flail + 0.55 * Math.sin(Math.PI * fall));
  body.position.y = -0.6 - 0.24 * squash;
  head.rotation.x = 0.22 - 0.68 * flail + 0.27 * squash;
  head.rotation.z = -body.rotation.z * 0.42;
  mouth.scale.y = 1 + 3 * flail;
  for (const [i, hand] of hands.entries()) {
    const sign = i ? 1 : -1;
    const wave = sign * Math.sin(age * 29);
    eyes[i].scale.y = 1 + 0.38 * flail - 0.94 * squash;
    hand.position.set(
      sign * (0.44 + 0.49 * flail),
      1.2 + (0.92 + 0.6 * wave) * flail,
      0.47,
    );
    feet[i].position.set(
      sign * 0.24,
      0.2 + flail * (0.25 + 0.24 * wave),
      -0.22 * flail,
    );
  }
}
