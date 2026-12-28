// Visual breaks never change the harness state. An acknowledged result can
// take a turn while it waits at its desk for another prompt.
export function offDuty(agent, pending) {
  return (agent.state === "idle" || (agent.state === "done" && !pending)) &&
    !agent.closed && !agent.question && !agent.compacting && !agent.meeting &&
    !agent.dispute && agent.talkingTo == null && !agent.outing;
}

// Give each desk a turn in the shared aisle. Explicit clicks skip the wait.
// The gym, agent-directed trips and time-limited tool waits use their own clocks.
export function kitchenSchedule() {
  let next = 6, cursor = 0, turn = 0;
  const activities = ["water", "Mint couch", "snack", "Arcade", "Peach couch"];
  return (count, t, available, request) => {
    if (!request && t < next) return;
    for (let j = 0; j < count; ++j) {
      const i = (j + cursor) % count;
      if (!available(i)) continue;
      cursor = i + 1;
      next = t + 21;
      return { i, activity: request || activities[turn++ % activities.length] };
    }
  };
}

// Count only quiet time, keeping the clock on the actor across roster polls.
// A nap lasts six seconds out of 80, staggered across the office.
export function deskBreak(actor, quiet, dt, slot, reduce) {
  if (!quiet || reduce) {
    // A real event wakes the worker. Never resume halfway through a nod.
    const phase = actor.quietTime % 80;
    if (phase >= 40 && phase < 53) actor.quietTime += 53 - phase;
    return;
  }
  actor.quietTime = (actor.quietTime ?? (slot * 13 % 37)) + dt;
  const phase = actor.quietTime % 80;
  if (phase >= 40 && phase < 47) return "doze";
  if (phase >= 47 && phase < 53) return "nap";
  return phase % 16 < 4 ? "stretch" : "look";
}

export function relax(worker, activity, time) {
  if (!activity || activity === "nap") return;
  const { head, hands, feet } = worker;
  if (activity === "doze") {
    // Two nods with a brief recovery, then settle into the sleeping pose.
    const age = time % 80 - 40;
    const progress = age / 7;
    const nod = Math.sin(Math.PI * Math.min(age / 2.5, 2)) ** 2;
    const droop = progress * progress + (1 - progress) * nod * 0.8;
    head.rotation.x = 0.34 * droop;
    head.rotation.z = -0.14 * nod;
    for (const eye of worker.eyes) eye.scale.y = 1 - 0.91 * droop;
    return;
  }
  head.rotation.y = Math.sin(time * 1.2) * 0.34;
  if (activity === "stretch") {
    const reach = Math.sin(Math.PI * (time % 16) / 4);
    head.rotation.x = -0.18 * reach;
    hands.forEach((hand, i) =>
      hand.position.set((i ? 1 : -1) * (0.47 + 0.54 * reach),
        1.3 + 1.23 * reach, 0.5 - 0.22 * reach));
  } else {
    feet.forEach((foot, i) => {
      foot.position.y += 0.09 * (1 + Math.sin(4 * time + i * Math.PI));
    });
  }
}

// Layer a quick startle over incoming work without taking over the hands.
// A spontaneous wake has time for a longer stretch and a sleepy blink.
export function wakeUp(worker, actor, activity, dt, reduce) {
  if (reduce || activity === "nap" || activity === "doze") {
    actor.waking = null;
    actor.drowsy = reduce ? null : {
      lid: worker.eyes[0].scale.y, tilt: worker.head.rotation.x,
    };
    return;
  }
  if (actor.drowsy) {
    actor.waking = { ...actor.drowsy, age: 0 };
    actor.drowsy = null;
  }
  const wake = actor.waking;
  if (!wake) return;
  if (!activity) wake.quick = true;
  wake.age += dt;
  const duration = wake.quick ? 0.42 : 1.65;
  if (wake.age >= duration) {
    actor.waking = null;
    return;
  }
  const { head, body, eyes, hands, mouth } = worker;
  const t = wake.age;
  const open = Math.min(1, t / 0.16);
  const pop = Math.sin(Math.PI * Math.min(1, t / 0.42));
  const stretch = wake.quick ? 0 : Math.sin(Math.PI * t / duration) ** 2;
  const blink = Math.max(0, 1 - Math.abs(t - 0.78) / 0.15);
  for (const eye of eyes)
    eye.scale.y = wake.lid * (1 - open) + open * (1 + 0.35 * pop - 0.87 * blink);
  head.rotation.x += wake.tilt * (1 - open) - 0.22 * pop - 0.12 * stretch;
  head.rotation.z += 0.13 * stretch * Math.sin(t * 6);
  body.position.y += 0.19 * pop;
  if (wake.quick) return;
  mouth.scale.y = 1 + pop * 2 + stretch;
  for (const [i, hand] of hands.entries()) {
    hand.position.x += (i ? 1 : -1) * (0.3 * pop + 0.56 * stretch);
    hand.position.y += 0.38 * pop + 1.16 * stretch;
  }
}
