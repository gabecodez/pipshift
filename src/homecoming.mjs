import { MathUtils, Vector3 } from "three";
import { group, box, ink, paper, gold } from "./geometry.mjs";
import { visitPath } from "./navigation.mjs";

// Every returning mini keeps its own traffic claim. Only the one at the
// front of the queue can reserve the last stretch to the manager's chair.
export function queueReturns(departures) {
  const first = new Map();
  for (const d of departures) {
    if (!d.active || d.parentId == null) continue;
    const last = first.get(d.parentId);
    if (!last || (!last.approach && d.approach))
      first.set(d.parentId, d);
  }
  return first;
}

// Preserve a crossing even if a new poll reorders siblings. A finished
// sibling gets the next turn so it can release its old desk slot.
export function hatchQueue(roster, arrivals, actors, departures, reduce) {
  const returning = queueReturns(departures);
  const popping = new Map();
  if (!reduce) {
    for (const a of roster) {
      if (a.parentId == null || !arrivals.has(a.id)) continue;
      if (actors.get(a.id)?.pop) returning.delete(a.parentId);
      else if (returning.has(a.parentId) || popping.has(a.parentId)) continue;
      popping.set(a.parentId, a.id);
    }
  }
  return { returning, popping };
}

// Always face the hatch into the clear aisle, independent of camera yaw.
export const hatchYaw = -Math.PI;

// Use normal chair dismounts and reserve the way back. The hatch faces
// away from the chair, with a landing strip before the main cross aisle.
export function hatchVisit(manager) {
  const home = manager.home;
  return { key: "stand", path: [home, home.clone().add(new Vector3(0, 0, 1.91))],
    reserveReturn: true };
}

function chairRoute(a, manager, traffic) {
  if (!manager?.visible || manager.leg || manager.visit?.key !== "stand") return;
  const home = manager.home;
  const end = manager.position.clone().add(new Vector3(0, 0, 1.8));
  const path = [a.home, new Vector3(a.home.x, 0, end.z), end];
  if (a.home.distanceTo(end) < 4.5 && traffic.canStart(a, path, a.scale))
    return path;
  const route = visitPath(a.home, home);
  route[route.length - 1] = end;
  if (traffic.canStart(a, route, a.scale)) return route;
}

export function approachChair(d, manager, traffic) {
  const a = d.actor;
  if (d.approach || a.leg || a.visit || a.perch) return;
  const route = chairRoute(a, manager, traffic);
  if (!route) return;
  d.approach = { key: "homecoming", path: route, speed: 3.8 };
}

// Reserve the same path in reverse, including the overflow aisle. The
// normal return leg starts only after the hatch animation lands the mini.
export function beginPop(actor, manager, traffic) {
  const path = chairRoute(actor, manager, traffic);
  if (!path || !traffic.start(actor, [...path].reverse(), actor.scale)) return false;
  actor.position.copy(path.at(-1));
  actor.visible = true;
  actor.leg = "return";
  actor.visit = { key: "hatch", path };
  actor.pop = { elapsed: 0 };
  return true;
}

function makeDoor(body) {
  const frame = group(body, 0, 1.18, -0.52);
  frame.rotation.y = Math.PI;
  box(frame, paper, 0, 0, 0, 0.93, 0.88, 0.11);
  box(frame, ink, 0, 0, 0.06, 0.81, 0.78, 0.05);
  const hinge = group(frame, -0.4, 0, 0.1);
  box(hinge, 0x53cbb8, 0.4, 0, 0, 0.79, 0.76, 0.06);
  box(hinge, paper, 0.4, 0.16, 0.04, 0.38, 0.16, 0.03);
  box(hinge, gold, 0.66, -0.09, 0.06, 0.13, 0.13, 0.1);
  box(frame, gold, 0, -0.39, 0.16, 0.86, 0.09, 0.28);
  return { frame, hinge };
}

// Use the live torso transform so a swivel, bob or change of pooled robot
// cannot leave a floating doorway. The rig and its meshes are reused.
const duration = 2.11;
// A short-lived helper can close before it has even landed. Rewind
// from its current size and position without teleporting to the floor.
export function reversePop(departure, actor, traffic) {
  departure.elapsed = duration - actor.pop.elapsed;
  departure.approach = actor.visit;
  actor.leg = null;
  traffic.park(actor, actor.position, actor.scale);
  delete actor.pop;
}

export function enterDoor(d, manager, dt, pop = null) {
  const { frame, hinge } = manager.hatch ??= makeDoor(manager.body);
  const clock = pop ?? d;
  clock.elapsed += dt;
  const t = pop ? Math.max(0, duration - clock.elapsed) : clock.elapsed;
  const smooth = MathUtils.smoothstep;
  const open = smooth(t, 0.15, 0.56) - smooth(t, 1.53, 1.92);
  frame.visible = true;
  frame.scale.setScalar(smooth(t, 0, 0.18) - smooth(t, 1.92, duration));
  hinge.rotation.y = -open * 1.94;
  manager.hands.forEach((hand, i) =>
    hand.position.set((i ? 1 : -1) * (0.82 + open * 0.18), 1.37 + 0.32 * open, 0.36));
  manager.head.rotation.x = 0.27 * open;
  const hop = smooth(t, 0.53, 1.31);
  const inside = smooth(t, 1.12, 1.56);
  const size = d.actor.scale * (1 - 0.46 * hop) * (1 - inside);
  const target = frame.localToWorld(new Vector3(0, 0, 0.59 * (1 - inside)));
  d.p.parent.worldToLocal(target);
  target.y -= size * 1.14;
  d.p.scale.setScalar(size);
  d.p.position.lerpVectors(d.actor.position, target, hop);
  d.p.position.y += 0.52 * Math.sin(Math.PI * hop);
  d.p.rotation.y = manager.p.rotation.y + (pop ? Math.PI : 0);
  d.body.rotation.z = 0.14 * Math.sin(t * 15) * open;
  d.feet.forEach((shoe, i) => shoe.position.z = (i ? 1 : -1) * 0.26 * Math.sin(21 * t));
  return clock.elapsed >= duration;
}
