import { group, box, lit } from "./geometry.mjs";

// Use the office clock so pausing the demo freezes the party too.
export function partyAge(t, preview, reduce) {
  if (reduce) return null;
  const age = preview ? (t % 40) - 35 : (t - 90) % 300;
  return age >= 0 && age < (preview ? 5 : 8) && (preview || t >= 90)
    ? age
    : null;
}

export function canDance(a) {
  return (
    !a.question &&
    !a.outing &&
    !a.meeting &&
    a.talkingTo == null &&
    !a.dispute &&
    ["active", "working", "thinking", "done"].includes(a.state)
  );
}

const colors = [0xff749a, 0xffcf4d, 0x62f7d5, 0xb58cff].map(lit);
function confetti(worker) {
  const cloud = group(worker.p);
  for (let i = 0; i < 16; i++) {
    const bit = box(cloud, colors[i % 4], 0, 0, 0, 0.115, 0.18, 0.075);
    bit.castShadow = false;
  }
  return cloud;
}

export function dance(worker, age, index) {
  const { body, hands, head, eyes } = worker;
  const cloud = (worker.confetti ??= confetti(worker));
  cloud.visible = true;
  const beat = age * 7 + index * 0.7;
  const bounce = Math.abs(Math.sin(beat));
  body.position.y += 0.31 * bounce;
  body.rotation.z = 0.16 * Math.cos(beat);
  head.rotation.z = -0.32 * Math.cos(beat);
  for (const [i, hand] of hands.entries()) {
    const side = i ? 1 : -1;
    hand.position.set(side * 0.83, 1.94 + 0.48 * side * Math.sin(beat), 0.53);
    eyes[i].scale.y = bounce > 0.8 ? 0.14 : 1;
  }
  cloud.children.forEach((bit, i) => {
    const f = (age * 0.82 + i * 0.31) % 1;
    const angle = i * 2.4;
    bit.position.set(
      Math.cos(angle) * (0.5 + f),
      3.96 - f * 3.3,
      0.66 + Math.sin(angle) * 0.65,
    );
    bit.rotation.set(angle + age * 6, angle, age * 4);
    bit.visible = age > i * 0.027;
  });
}

// Once a completed session has gone, only its departing model remains.
// Turn towards the other cubicle and have one last drink before heading out.
export function toast(worker, t) {
  const { cup, hands, head } = worker;
  const sip = Math.max(0, Math.sin(t * 2.3));
  hands[0].position.set(-0.74, 1.55 + 0.24 * Math.sin(t * 6), 0.49);
  hands[1].position.set(0.44 - 0.4 * sip, 1.39 + 0.39 * sip, 0.7);
  cup.visible = true;
  cup.position.copy(hands[1].position);
  cup.position.y += 0.16;
  cup.position.z += 0.12;
  cup.rotation.x = -0.76 * sip;
  head.rotation.x = 0.12 * sip;
  head.rotation.y = 0.31 * Math.sin(t * 2);
  return sip;
}
