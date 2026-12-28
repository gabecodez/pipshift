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

export function approachChair(d, manager, traffic) {
  const a = d.actor;
  if (d.approach || a.leg || a.visit || a.perch || !manager?.visible ||
      manager.leg || manager.visit || !manager.position.equals(manager.home))
    return;
  const home = manager.home;
  const end = home.clone().add(new Vector3(0.58, 0, 1.85));
  const path = [a.home, new Vector3(a.home.x, 0, end.z), end];
  const close = Math.abs(a.home.z - end.z) < 1 && a.home.distanceTo(end) < 4.5;
  // A sibling can be standing between the mini and the chair. Use the
  // shared aisle in that case, just as for helpers on overflow desks.
  const route = close && traffic.canStart(a, path, a.scale)
    ? path : visitPath(a.home, home);
  if (!traffic.canStart(a, route, a.scale)) return;
  d.approach = { key: "homecoming", path: route, speed: 3.8 };
}

function makeDoor(body) {
  const frame = group(body, 0, 1.18, 0.65);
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
export function enterDoor(d, manager, dt) {
  const { frame, hinge } = manager.hatch ??= makeDoor(manager.body);
  const t = d.elapsed += dt;
  const smooth = MathUtils.smoothstep;
  const open = smooth(t, 0.15, 0.56) - smooth(t, 1.53, 1.92);
  frame.visible = true;
  frame.scale.setScalar(smooth(t, 0, 0.18) - smooth(t, 1.92, 2.11));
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
  d.p.rotation.y = manager.p.rotation.y + Math.PI;
  d.body.rotation.z = 0.14 * Math.sin(t * 15) * open;
  d.feet.forEach((shoe, i) => shoe.position.z = (i ? 1 : -1) * 0.26 * Math.sin(21 * t));
  return t >= 2.11;
}
