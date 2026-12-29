import { box, group, lit } from "./geometry.mjs";

// Screen-facing pixel rays make the call and the startled hop readable
// even at the default zoom. Each reused model owns just one set.
function rays(worker, pulse, mini) {
  if (!worker.rays) {
    const marks = (worker.rays = group(worker.p));
    const color = lit(mini ? 0xffe754 : 0xff994b),
      edge = lit(0x67395c);
    for (const side of [-1, 0, 1]) {
      const mark = group(marks, side * 0.46, side ? 0.2 : 0.36, 0);
      mark.rotation.z = -side * 0.65;
      box(mark, edge, 0, 0, 0, 0.205, 0.53, 0.08);
      box(mark, color, 0, 0, 0.055, 0.115, 0.39, 0.05);
    }
    marks.traverse((o) => (o.castShadow = false));
  }
  const marks = worker.rays;
  marks.visible = pulse > 0.05;
  marks.rotation.y = 0.64 - worker.p.rotation.y;
  marks.position.y = worker.body.position.y + 3.5 + 0.15 * pulse;
  marks.scale.setScalar((mini ? 1.35 : 0.85) * pulse);
}

export function perkUp(worker, age, mini) {
  if (age >= 0.6) return;
  const pop = Math.sin(age * Math.PI / 0.6);
  rays(worker, pop, mini);
  worker.head.rotation.x -= 0.18 * pop;
  worker.eyes.forEach(eye => { eye.scale.y += 0.22 * pop; });
}

export function beckon(worker, age) {
  const { body, head, mouth, hands, eyes } = worker;
  const beat = Math.sin(age * 9);
  const pull = 0.5 + 0.5 * beat;
  body.position.y += 0.09 * pull;
  head.rotation.x = 0.24 + 0.09 * beat;
  head.rotation.z = 0.13 * Math.sin(age * 4);
  mouth.scale.y = 1.4 + pull;
  hands.forEach((hand, i) => {
    hand.position.set(
      (i ? 1 : -1) * (0.75 - 0.39 * pull),
      1.36 + 0.47 * pull,
      0.94 - 0.18 * pull,
    );
    eyes[i].scale.y = pull > 0.94 ? 0.16 : 1;
  });
  rays(worker, Math.min(1, age * 8) * (0.75 + 0.25 * beat), false);
}

export function toddle(worker, actor, play, time) {
  const { body, head, mouth, feet, hands, eyes } = worker;
  const running = actor.leg === "return";
  const step = Math.sin(time * (running ? 19 : 13));
  const walking = actor.angle != null;
  const called = play.sinceCall >= 0;
  const surprise =
    called && play.sinceCall < 0.5 ? Math.sin(Math.PI * play.sinceCall * 2) : 0;
  const peek = !called && !walking ? Math.max(0, Math.sin(time * 5)) : 0;
  const lift = 0.55 * surprise + (walking ? 0.18 * Math.abs(step) : 0);
  body.position.y = -0.56 + lift + 0.09 * peek;
  body.rotation.z = walking ? 0.105 * step : 0;
  head.rotation.z = walking ? -0.09 * step : 0.23 * Math.sin(time * 4);
  head.rotation.x = play.settled
    ? 0.23 * Math.sin(time * 11)
    : called
      ? -0.22
      : -0.08 + 0.12 * Math.cos(time * 5);
  mouth.scale.y = 1 + 2.3 * surprise;
  for (const [i, hand] of hands.entries()) {
    const side = i ? 1 : -1;
    const stride = walking ? step * side : 0;
    feet[i].position.y = 0.2 + lift + Math.max(0, stride) * 0.16;
    feet[i].position.z = walking ? stride * 0.36 : 0.24;
    if (walking)
      hand.position.set(side * 0.69, 1.32 + 0.27 * stride, 0.43 - 0.3 * stride);
    else if (play.settled) hand.position.set(side * 0.19, 1.28, 0.62);
    else
      hand.position.set(
        side * (0.51 + 0.35 * surprise - 0.24 * peek),
        1.39 + 0.86 * surprise + 0.62 * peek,
        0.69,
      );
    eyes[i].scale.y = peek > 0.8 || play.settled ? 0.13 : 1 + surprise * 0.35;
  }
  if (surprise) rays(worker, surprise, true);
}

// Hold each tilted pose for a moment, look up, then rock through center.
// One hand taps the chin while the other rests across the torso.
export function ponder({ body, head, hands, eyes }, time, reduce) {
  const phase = time * 1.48;
  const tilt = reduce ? -0.58 : Math.tanh(2.1 * Math.sin(phase));
  const look = reduce ? 0 : Math.cos(2 * phase);
  const tap = reduce ? 0 : Math.abs(tilt) * Math.sin(phase * 7);
  body.rotation.z = 0.085 * tilt;
  body.position.y += 0.06 * (1 + look);
  head.rotation.z = 0.34 * tilt;
  head.rotation.y = -0.18 * tilt;
  head.rotation.x = -0.24 - 0.13 * look;
  hands[0].position.set(-0.18, 1.22, 0.68);
  hands[1].position.set(0.16 + 0.13 * tilt, 1.58 + 0.09 * tap, 0.77);
  if (!reduce && look < -0.84) eyes[tilt > 0 ? 1 : 0].scale.y *= 0.42;
}

// Keep a seated request distinct from the two-handed completion wave.
// Both full-size workers and minis use these poses in their own local space.
export function deskGesture(worker, pose, time, reduce) {
  if (pose === "thinking") return ponder(worker, time, reduce);
  const { head, hands } = worker;
  const t = reduce ? 0 : time;
  if (pose === "asking") {
    const stretch = Math.max(0, Math.sin(t * 2.8));
    head.rotation.z = 0.16;
    head.rotation.x = -0.12 - 0.08 * stretch;
    hands[1].position.set(1.04, 2.54 + 0.28 * stretch, 0.42);
    hands[0].position.set(-0.28, 1.22, 0.63);
  } else if (pose === "watching") {
    head.rotation.x = 0.09;
    head.rotation.y = 0;
    head.rotation.z = 0;
    hands[0].position.set(-0.32, 1.14, 0.69);
    hands[1].position.set(0.32, 1.14, 0.69);
  } else if (pose === "listening") {
    // Stay alert between events without mimicking keyboard input.
    head.rotation.y = 0.28 * Math.sin(1.7 * t);
    head.rotation.x = 0.08 * Math.sin(3.4 * t);
    hands[0].position.set(-0.19, 1.16, 0.63);
    hands[1].position.set(0.19, 1.16, 0.63);
  } else if (pose === "typing") {
    const strike = Math.sin(t * 13);
    head.rotation.x = 0.12 + 0.06 * Math.cos(t * 13);
    head.rotation.y = 0.1 * Math.sin(t * 3);
    hands.forEach((hand, index) => {
      const side = index ? 1 : -1;
      hand.position.set(
        side * 0.37 + 0.09 * Math.sin(t * 4),
        1.3 + side * 0.16 * strike,
        0.89 - side * 0.08 * strike,
      );
    });
  }
}

// The mouth shapes follow fast syllables. Slower accents drive the shoulders
// and hands, with enough clearance for the visor and desk.
export function speakPose(worker, time, reduce, handsFree = true) {
  if (reduce) return;
  const { head, body, mouth, hands } = worker;
  const accent = Math.sin(time * 8);
  const syllable = Math.abs(Math.sin(time * 31));
  mouth.scale.y = 0.55 + 3.25 * syllable;
  head.rotation.x += 0.18 * accent - 0.08;
  head.rotation.z = 0.18 * Math.sin(time * 5.2);
  body.position.y += 0.13 * Math.abs(accent);
  if (!handsFree) return;
  for (const [index, hand] of hands.entries()) {
    const side = index ? 1 : -1;
    const lift = Math.max(0, side * accent);
    hand.position.set(
      side * (0.62 + 0.29 * lift),
      1.28 + 0.57 * lift,
      0.72 + 0.17 * lift,
    );
  }
}
