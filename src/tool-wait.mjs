import { gymPath, kitchenPath } from "./navigation.mjs";
import { workoutSeconds } from "./gym.mjs";

// Use an absolute deadline so repeated polls and background tabs cannot
// extend a wait. Only time actually spent typing counts toward departure.
export function typeCall(actor, agent, typing, dt) {
  if (agent.compacting || agent.state !== "working" || !agent.toolWaitUntil || !agent.toolEvent) {
    delete actor.wait;
    return;
  }
  if (actor.wait?.id !== agent.toolEvent)
    actor.wait = { id: agent.toolEvent, typed: 0, taken: false, until: agent.toolWaitUntil };
  actor.wait.until = Math.min(actor.wait.until, agent.toolWaitUntil);
  if (typing) actor.wait.typed += dt;
}

export function planBreak(actor, agent, upgrades, traffic, now = Date.now()) {
  const wait = actor?.wait;
  if (!wait || agent.compacting || wait.taken || wait.typed < 2 || agent.state !== "working" ||
      wait.id !== agent.toolEvent || !agent.toolWaitUntil || actor.leg ||
      actor.visit || !actor.visible || !actor.position.equals(actor.home)) return;
  const remaining = (Math.min(wait.until, agent.toolWaitUntil) - now) / 1000;
  if (remaining < 8) return;
  const choices = [];
  if (upgrades.kitchen) choices.push(actor.lastSnack ? "water" : "snack");
  if (upgrades.gym) {
    if (actor.lastGym) choices.push("gym");
    else choices.unshift("gym");
  }
  for (const kind of choices) {
    const gym = kind === "gym", snack = kind === "snack";
    const path = gym ? gymPath(actor.home) : kitchenPath(actor.home, snack);
    const distance = path.slice(1).reduce((sum, p, i) => sum + p.distanceTo(path[i]), 0);
    // Budget the entire walk at chair speed, plus turns, a full activity,
    // and a three-second cushion for the office poll and settling back in.
    const walk = distance / 3.3 + path.length * 0.1 + 0.5;
    if (remaining < 2 * walk + (gym ? workoutSeconds : 4) + 3) continue;
    if (!traffic.canStart(actor, path)) continue;
    wait.taken = true;
    actor.lastGym = gym;
    if (!gym) actor.lastSnack = snack;
    return { path, gym, snack, call: wait.id, until: wait.until, returnMs: (walk + 3) * 1000 };
  }
}

export function stillWaiting(trip, agent, now = Date.now()) {
  return !agent.compacting && agent.state === "working" && agent.toolEvent === trip.call &&
    Math.min(trip.until, agent.toolWaitUntil) - now > trip.returnMs;
}
