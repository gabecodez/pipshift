import { kitchenPath, playPath, roundupPath } from "./navigation.mjs";
import { offDuty } from "./downtime.mjs";
import { completions } from "./lifecycle.mjs";
import { reviewPlans } from "./review.mjs";

// All times are office seconds. Keep the routine on the manager's motion
// actor so a poll can replace the entire roster without restarting play.
function available(a, actor, busy) {
  const acknowledged = completions.turns.get(a.id)?.ack;
  return actor?.visible && !actor.perch && !busy.has(a.id) &&
    offDuty(a, a.state === "done" && !acknowledged);
}

function atDesk(actor) {
  return !actor.leg && !actor.visit && actor.position.equals(actor.home);
}

function start(manager, crew, slots, motion, busy, round, lastRow, kitchen) {
  const { actors, traffic } = motion;
  const path = roundupPath(manager.home);
  if (lastRow == null && !traffic.canStart(manager, path)) return;
  // Pick a different pair from the same cubicle on each excursion.
  const availableKids = [];
  for (const a of crew) {
    const actor = actors.get(a.id);
    if (!available(a, actor, busy) || !atDesk(actor)) continue;
    const { bay, slot } = slots.get(a.id);
    availableKids.push({ id: a.id, actor, slot, bay });
  }
  if (!availableKids.length) return;
  const pairs = Math.ceil(availableKids.length / 2);
  const start = (round % pairs) * 2;
  const pair = availableKids.slice(start, start + 2);
  const turn = Math.floor(round / pairs);
  if (turn % 2) pair.reverse();
  const kids = [];
  let excursion = false;
  const trips = kitchen
    ? ["explore", "snack", "neighbor", "water", "aisle", "desk"]
    : ["explore", "neighbor", "aisle", "explore", "desk"];
  for (const kid of pair) {
    const { actor, slot } = kid;
    const destination = kids.length
      ? "desk"
      : lastRow == null
        ? ["aisle", "neighbor", "desk"][turn % 3]
        : trips[round % trips.length];
    let treat = destination === "water" || destination === "snack" ? destination : null;
    let route = treat ? kitchenPath(actor.home, treat === "snack")
      : playPath(actor.home, slot, destination, lastRow);
    if (destination === "explore") {
      if (traffic.canStart(actor, route, actor.scale)) excursion = true;
      else route = playPath(actor.home, slot, "neighbor");
    }
    if (destination !== "desk" && !traffic.canStart(actor, route, actor.scale)) {
      treat = null;
      route = playPath(actor.home, slot, "desk");
    }
    if (!traffic.canStart(actor, route, actor.scale)) continue;
    kids.push({
      ...kid, treat,
      delay: kids.length * 0.36,
      request: { key: "wander", path: route, speed: treat ? 5.1 : 3.75, reserveReturn: !treat },
    });
  }
  if (kids.length)
    return {
      kids,
      fetchAfter: excursion ? 7.4 : turn % 3 === 1 ? 3.25 : 2.2,
      timeout: excursion ? 16 : 9,
      request: { key: "roundup", path, reserveReturn: true },
    };
}

// Plans only last one frame. Withdrawing a request tells
// OfficeTraffic to finish the current leg and return along the reserved route.
export function runRoundups(
  all,
  seating,
  motion,
  t,
  reduce,
  busy,
  preview = false,
  { kitchen = false, recall = false } = {},
) {
  const plans = new Map();
  const { managers, crews, slots } = seating;
  const { actors } = motion;
  for (const [seat, lead] of managers.entries()) {
    const parent = actors.get(lead.id);
    if (!parent) continue;
    const crew = crews.get(lead.id);
    if (reduce || !crew) {
      delete parent.play;
      delete parent.reports;
      delete parent.review;
      continue;
    }
    if (recall) {
      if (parent.play) parent.play.trip = null;
      delete parent.review;
      continue;
    }
    if (reviewPlans(lead, crew, motion, busy, t, plans)) {
      delete parent.play;
      continue;
    }
    const clock = (parent.play ??= {
      next: t + 1.1 + (seat % 7) * 2.3,
      round: 0,
    });
    if (
      !parent.visible || parent.visit?.key === "stand" ||
      (preview && (!available(lead, parent, busy) ||
        (parent.visit && parent.visit.key !== "roundup") || (parent.leg && !parent.visit)))
    ) {
      clock.trip = null;
      clock.next = Math.max(clock.next, t + 1.2);
      continue;
    }
    if (!clock.trip && t >= clock.next && (!preview || atDesk(parent))) {
      clock.trip = start(
        parent,
        crew,
        slots,
        motion,
        busy,
        clock.round,
        preview ? null : Math.max(1, seating.sections.length - 1),
        kitchen,
      );
      if (!clock.trip) {
        clock.next = t + 1.3;
        continue;
      }
      clock.trip.started = t;
      clock.round++;
      clock.next = t + (preview ? 40 : 21 + Math.random() * 13);
    }
    const trip = clock.trip;
    if (!trip) continue;
    const age = t - trip.started;
    // In a connected office idle minis return on their own. Only a fresh
    // hand-in brings the manager out. The homepage scripts a sample review.
    const visitor = trip.kids.find(k => k.treat);
    if (visitor && visitor.actor.visit === visitor.request && !visitor.actor.leg)
      visitor.arrival ??= t;
    const finished = visitor
      ? !kitchen || (visitor.arrival != null && t - visitor.arrival >= 4) || age > 26
      : age >= trip.fetchAfter;
    if (!preview && finished) {
      clock.trip = null;
      continue;
    }
    trip.kids = trip.kids.filter(({ id, actor, bay, slot }) => {
      const current = slots.get(id);
      return (
        current?.bay === bay &&
        current.slot === slot &&
        actors.get(id) === actor &&
        (!actor.leg || actor.visit) &&
        all[current.index].parentId === lead.id &&
        available(all[current.index], actor, busy)
      );
    });
    if (!trip.kids.length || (!visitor && age > trip.timeout)) {
      clock.trip = null;
      continue;
    }
    const calling = parent.visit === trip.request && !parent.leg;
    const call = calling && trip.called == null;
    if (call) trip.called = t;
    const sinceCall = calling ? t - trip.called : -1;
    if (sinceCall >= 1 && trip.kids.every(({ actor }) => atDesk(actor))) {
      trip.settled ??= t;
      if (t - trip.settled > 0.55) {
        clock.trip = null;
        continue;
      }
    }
    if (
      calling ||
      (preview && age > trip.fetchAfter && trip.kids.some(({ actor }) => actor.visit))
    ) {
      const focus = trip.kids.find(({ actor }) => actor.visit) ?? trip.kids[0];
      plans.set(lead.id, {
        request: trip.request,
        call,
        target: focus.actor.position,
        sinceCall,
      });
    }
    for (const kid of trip.kids) {
      if (age < kid.delay || (visitor && !kid.treat && age > 4)) continue;
      const release = sinceCall >= 0.55 + kid.delay;
      const reply = release && !kid.released && kid.actor.visit === kid.request;
      if (release) kid.released = true;
      plans.set(kid.id, {
        reply,
        treat: kid.treat,
        eating: kid.arrival == null ? null : t - kid.arrival,
        request: release ? null : kid.request,
        target: parent.position,
        sinceCall,
        settled: release && atDesk(kid.actor),
      });
    }
  }
  return plans;
}
