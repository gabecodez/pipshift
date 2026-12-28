import { venueRow, disputePath } from "./navigation.mjs";
import { inProgress } from "./activity.mjs";
import { group, box, lit } from "./geometry.mjs";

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
        !inProgress(agent) ||
        !inProgress(owner) ||
        agent.outing ||
        agent.question ||
        agent.talkingTo != null ||
        owner.question ||
        host === guest ||
        time - event.start >= 21 ||
        (event.arrived != null && time - event.arrived >= (reduce ? 2 : 4))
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

// The speakers take turns throwing up both hands and stamping a foot.
// A little red pixel burst above the ear fades at the end of each retort.
export function protest(worker, age, reply, reduce) {
  const { body, head, hands, feet, eyes, mouth } = worker;
  const t = reduce ? 0 : age;
  const speaking = reduce || Math.floor(t * 1.5) % 2 === Number(reply);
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
}
