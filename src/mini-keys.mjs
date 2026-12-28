// The shared keyboard turns toward the front lip while the minis work.
// Keep one transform per desk even when siblings arrive at different times.
const lane = (slot) => (slot ? -0.38 : -1.4);
const top = 1.235;
export function shareKeys(keys, amount) {
  const turn = Math.min(1, amount * 1.5);
  keys.rotation.y = 1.28 * (1 - turn);
  keys.position.set(-0.27 - 0.55 * turn, 1.27, 0.47 + 0.54 * turn);
  keys.scale.x = 1 + 0.88 * turn;
}

// Keep the ground spot reserved in OfficeTraffic during the hop. Store
// the progress on the session actor, since roster polls can reorder meshes.
export function climb(actor, dest, bay, slot, wantsKeys, dt, reduce) {
  const old = actor.perch;
  const ready =
    actor.visible &&
    !actor.leg &&
    !actor.visit &&
    actor.position.equals(dest) &&
    actor.home.equals(dest);
  const up =
    ready && wantsKeys && (!old || (old.bay === bay && old.slot === slot));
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
  perch.typing = up && amount === 1;
  return perch;
}

export function onDesk(worker, perch, seat, t, reduce) {
  const { p, hands, head, feet, body } = worker;
  const { slot, amount } = perch;
  const slide = Math.max(0, (amount - 0.35) / 0.65);
  const spring = Math.sin(Math.PI * amount);
  p.position.x += (seat[0] + lane(slot) * 0.95 - p.position.x) * slide;
  p.position.z += (seat[1] + 1.49 - p.position.z) * slide + 0.26 * spring;
  p.position.y = top * amount + 1.03 * spring;
  p.rotation.y = Math.PI;
  const time = reduce ? 0 : t;
  const beat = Math.sin(time * 17 + slot * 2.1);
  // Teeter on one toe with an occasional little kick for balance.
  const wobble = reduce ? 0 : Math.sin(time * 3.6 + slot) * amount;
  const kick = reduce ? 0 : Math.max(0, Math.sin(time * 2.6 + slot * 2)) ** 3;
  body.position.y = -0.63 + 0.038 * Math.abs(beat);
  body.rotation.z = 0.095 * wobble;
  head.rotation.x = 0.29 + 0.1 * Math.sin(time * 8);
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
      perch.typing ? 1.17 + 0.13 * side * beat : 1.24 + spring,
      perch.typing ? 0.92 + 0.09 * side * beat : 0.44,
    );
  }
}
