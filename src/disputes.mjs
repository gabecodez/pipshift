import { venueRow, disputePath } from "./navigation.mjs";
import { inProgress } from "./activity.mjs";
import { group, box, lit, paper, gold } from "./geometry.mjs";

export function differentProjects(a, b) {
  return (a.projectId || a.project || "") !== (b.projectId || b.project || "");
}

// The bridge owns reservations. A local animation may briefly detour the
// challenger, but must never change the roster, meeting or prompt.
export class Disputes {
  events = new Map();
  update(agents, upgrades, time, reduce) {
    const active = new Set(),
      trips = new Map();
    for (const [guest, agent] of agents.entries()) {
      const d = agent.dispute;
      if (!d?.id) continue;
      active.add(d.id);
      if (!this.events.has(d.id)) this.events.set(d.id, { start: time });
      const event = this.events.get(d.id);
      const host = agents.findIndex((a) => a.id === d.host);
      const owner = agents[host];
      if (
        !owner ||
        !owner.meeting ||
        owner.venue !== d.venue ||
        !upgrades.conference ||
        venueRow(d.venue) < 0 ||
        (!upgrades.extraRooms && d.venue !== "a") ||
        (!inProgress(agent) && agent.state !== "idle") ||
        (!inProgress(owner) && owner.state !== "idle") ||
        agent.outing ||
        agent.question ||
        agent.talkingTo != null ||
        owner.question ||
        host === guest ||
        time - event.start >= 21 ||
        (event.arrived != null && time - event.arrived >= (reduce ? 2 : 10))
      ) {
        event.finished = true;
      }
      if (!event.finished)
        trips.set(guest, {
          event,
          host,
          key: "contest-" + d.id,
          venue: d.venue,
        });
    }
    for (const id of this.events.keys())
      if (!active.has(id)) this.events.delete(id);
    return trips;
  }
}
export function challengeVisit(trip, home) {
  return { key: trip.key, path: disputePath(home, trip.venue), speed: 7 };
}

// Eight alternating throws. Reuse one paper ball and a spray of pixel
// stars per speaker. All coordinates are relative to the thrower.
const turnSeconds = 1.25;
function stationery(parent) {
  const toss = group(parent);
  const ball = group(toss);
  box(ball, paper, 0, 0, 0, 0.42, 0.39, 0.39);
  box(ball, 0xded4f0, 0, 0, 0, 0.46, 0.32, 0.43).rotation.z = 0.86;
  box(ball, 0xfffaf3, 0.04, 0.09, 0, 0.36, 0.28, 0.42).rotation.x = 0.74;
  const sparks = group(toss);
  for (let i = 0; i < 6; i++) {
    const star = group(sparks);
    box(star, gold, 0, 0, 0, 0.12, 0.4, 0.12);
    box(star, gold, 0, 0, 0, 0.36, 0.12, 0.12);
  }
  toss.traverse((o) => (o.castShadow = false));
  return toss;
}

function throwPaper(worker, target, phase) {
  const toss = (worker.toss ??= stationery(worker.p));
  const [ball, sparks] = toss.children;
  const hand = worker.hands[1];
  const u = Math.max(0, Math.min(1, (phase - 0.25) / 0.72));
  hand.position.set(0.78 - 0.53 * u, 2.23 - 0.9 * u, 0.34 + 0.72 * u);
  const hit = worker.p.worldToLocal(target.clone());
  hit.y = 1.85;
  toss.visible = true;
  ball.visible = u < 1;
  sparks.visible = !ball.visible;
  if (ball.visible) {
    hand.getWorldPosition(ball.position);
    worker.p.worldToLocal(ball.position);
    ball.position.lerp(hit, u);
    ball.position.y += 7.8 * u * (1 - u);
    ball.rotation.set(10 * u, 6 * u, 0.5);
  } else {
    const fade = Math.min(1, (phase - 0.97) / 0.28);
    sparks.position.copy(hit);
    sparks.children.forEach((star, i) => {
      const angle = (i * Math.PI) / 3;
      const radius = 0.65 + 0.88 * fade;
      star.position.set(Math.cos(angle) * radius, Math.sin(angle) * radius, 0);
      star.scale.setScalar(1.3 * (1 - fade));
      star.rotation.y = 0.64 - worker.p.rotation.y;
    });
  }
}

// The speakers take turns throwing up both hands and stamping a foot.
// A little red pixel burst above the ear fades at the end of each retort.
export function protest(worker, age, reply, reduce, target) {
  const { body, head, hands, feet, eyes, mouth } = worker;
  const t = reduce ? 0 : age;
  const speaking = reduce || Math.floor(t / turnSeconds) % 2 === Number(reply);
  const beat = reduce ? 0.65 : Math.abs(Math.sin(t * 10));
  if (!worker.burst) {
    const mark = (worker.burst = group(worker.p));
    const red = lit(0xff474f);
    for (const k of [-1, 1])
      for (const j of [-1, 1]) {
        box(mark, red, k * 0.17, j * 0.12, 0, 0.21, 0.09, 0.08);
        box(mark, red, k * 0.12, j * 0.17, 0, 0.09, 0.21, 0.08);
      }
    mark.traverse((o) => (o.castShadow = false));
  }
  worker.burst.visible = speaking;
  worker.burst.rotation.y = 0.64 - worker.p.rotation.y;
  worker.burst.position.set(0.58, 2.7 + 0.18 * beat, 0);
  worker.burst.scale.setScalar(1.15 + 0.45 * beat);
  body.position.y += speaking ? 0.18 * beat : 0;
  head.rotation.z = (reply ? 1 : -1) * 0.14;
  head.rotation.y = 0.26 * Math.sin(t * 14);
  head.rotation.x = speaking ? 0.28 * beat : -0.16;
  mouth.scale.y = speaking ? 1 + 3 * beat : 0.6;
  for (const [i, hand] of hands.entries()) {
    eyes[i].scale.y = 0.38;
    hand.position.set(
      (i ? 1 : -1) * (speaking ? 0.8 : 0.59),
      speaking ? 1.46 + 0.58 * beat : 1.17,
      0.79,
    );
    if (speaking && i === 1) feet[i].position.y += 0.23 * beat;
  }
  if (worker.toss) worker.toss.visible = false;
  if (reduce) return;
  const phase = t % turnSeconds;
  if (speaking) throwPaper(worker, target, phase);
  else if (phase >= 0.97) {
    const bounce = Math.sin(((phase - 0.97) / 0.28) * Math.PI);
    head.rotation.x -= 0.48 * bounce;
    body.position.y += 0.26 * bounce;
    eyes.forEach((eye) => (eye.scale.y = 0.09));
  }
}
