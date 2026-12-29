import { DeskRecall } from "./recall.mjs";
import { chairDistance } from "./chair.mjs";
import { Vector3 } from "three";

// World units. Each row has a chair approach, two meeting ranks and a
// cross aisle. The center of the office stays clear between rows.
export const pitch = 8.65;
export const columns = [-3.67, 3.67];
export const chairX = 1.05,
  chairZ = 0.62;
export const rowZ = (row) => -3.35 + row * pitch;
const aisle = (row) => rowZ(row) + 4.96;
export const floorEnd = aisle(1) + 2.03;
const point = (x, z) => new Vector3(x, 0, z);
const rowOf = (pos) => Math.floor((pos.z - rowZ(0) + 1.7) / pitch);
// Two clear landing sites at the desk, two in front and two along
// the outside wall. Keep the chair approach and the central aisle open.
export const miniScale = 0.52;
const floorCapacity = 20;
export function miniHome([x, z], slot) {
  if (slot < 4)
    return point(x + (slot % 2 ? -0.76 : -1.95), z + (slot < 2 ? 2.14 : 3.36));
  if (slot < 6)
    return point(x + (x < 0 ? -3.10 : 2.78), z + (slot === 4 ? 2.12 : 3.33));
  // Larger families get open floor between their desk and the next row.
  const n = slot - 6;
  const row = Math.floor(n / floorCapacity) + 1;
  return point(x - 1.86 + (n % 4) * 1.24,
    z + row * pitch - 1.59 + Math.floor((n % floorCapacity) / 4) * 1.24);
}

// A wandering mini uses the cross aisle. Its sibling takes a shorter path
// away from the other bay, leaving room for the manager to step out.
export function playPath(home, slot, destination, lastRow = 1) {
  if (destination === "explore") {
    // Use the same opening in each project wall as a full-sized worker.
    // Finish just beyond the next intersection, clear of the chair approach.
    const row = rowOf(home);
    const next = row >= lastRow ? row - 1 : row + 1;
    const x = home.x < 0 ? 3.3 : -4.25;
    return [...cross(home, next, x), point(x, aisle(next) + 0.48)];
  }
  if (destination !== "desk") {
    const z = aisle(rowOf(home));
    const path = [home, point(home.x, z)];
    if (destination === "neighbor") {
      const x = home.x < 0 ? 3.25 : -4.2;
      return [...path, point(x, z), point(x, z + 0.6)];
    }
    // Turn into the open floor before stopping so the next row's CRT
    // doesn't hide the little jump when the manager calls.
    const x = home.x < 0 ? 0.95 : -0.95;
    return [...path, point(x, z), point(x, z - 1.1)];
  }
  const z = home.z + 1.44;
  return [home, point(home.x, z), point(home.x + (slot ? 0.28 : -0.4), z)];
}

export function roundupPath(home) {
  return [home, point(home.x, home.z + 2.12)];
}

export const entranceX = 10.05;
export const entranceZ = floorEnd;
export function exitPath(home, doorZ = entranceZ) {
  // Even an overflow row connects to the same front door via the center aisle.
  return [...cross(home, 1, entranceX), point(entranceX, doorZ)];
}
export function disputePath(home, venue) {
  const row = venueRow(venue);
  const x = tableCenter(venue).x - 3.45;
  // Leave the through aisle open to the gym during a booking dispute.
  return [...cross(home, row, x), point(x, aisle(row) - 2.2)];
}

// Give each speaker a dedicated approach so a late arrival can always
// reach the table, even with all the other speakers already in place.
export const rowVenue = (index) =>
  index < 26 ? String.fromCharCode(97 + index) : "r" + (index + 1);
export const venueRow = (key) =>
  /^[a-z]$/.test(key)
    ? key.charCodeAt(0) - 97
    : /^r[0-9]+$/.test(key)
      ? Number(key.slice(1)) - 1
      : -1;
export function conferencePath(home, venue, index, size) {
  const row = venueRow(venue);
  const slot = [0, 3, 1, 2][index];
  const center = tableCenter(venue).x;
  const x = size === 3 && index === 2 ? center : center + (slot - 1.5) * 2.3;
  const z = aisle(row) - (index < 2 ? 4.45 : row === 0 ? 2.36 : 2.26);
  if (row === 0 && index >= 2) {
    // Enter through the opening on the same side of the glass as the seat.
    const entry = center + (index === 2 ? -3.45 : 3.45);
    return [...cross(home, row, entry), point(entry, z), point(x, z)];
  }
  return [...cross(home, row, x), point(x, z)];
}
export function tableCenter(venue) {
  const row = venueRow(venue);
  // The first room opens directly off the cubicles. Later rows leave
  // space for the reception corridor and its entrance.
  return point(row === 0 ? 12.35 : 17.15, aisle(row) - 4.45);
}
function cross(home, row, x) {
  const from = rowOf(home);
  const path = [home, point(home.x, aisle(from))];
  if (from !== row) path.push(point(0, aisle(from)), point(0, aisle(row)));
  path.push(point(x, aisle(row)));
  return path;
}
// Small scheduled groups use one conversation circle even if their
// desks are many rows apart. A pair leaves the eastbound aisle open.
export function hallPath(home, group, i, lastRow) {
  if (group.length > 4) return meetingPath(home, lastRow);
  const middle = aisle(lastRow);
  if (group.length === 2) {
    const z = middle + (i === group[0] ? -1.12 : 1.12);
    return [...cross(home, lastRow, -2.62), point(-2.62, z), point(-5.38, z)];
  }
  // Reserve the near rank for anyone already sitting beside the circle.
  const near = [lastRow * 2, lastRow * 2 + 1];
  if (rowOf(home) === lastRow) return meetingPath(home, lastRow);
  const slots = [
    -1,
    1,
    ...near.flatMap((seat, k) => (group.includes(seat) ? [] : [k ? 2 : -2])),
  ];
  const slot = slots[group.filter((j) => !near.includes(j)).indexOf(i)];
  const z = middle + (Math.abs(slot) === 1 ? 0.98 : -1.16);
  return [
    home,
    point(home.x, aisle(rowOf(home))),
    point(0, aisle(rowOf(home))),
    point(0, z),
    point(Math.sign(slot) * 2.23, z),
  ];
}
export const gymX = 20.25,
  gymZ = -1.15;
export function gymPath(home) {
  // Take the separate corridor along the south face of conference A.
  const z = aisle(0) + 0.35;
  return [...cross(home, 0, 6.48), point(6.48, z), point(gymX, z), point(gymX, gymZ)];
}
// The center aisle continues through the opening in the back wall.
// Turn toward the cooler only after clearing the hallway.
export const coolerOffset = 1.1;
export const kitchenX = -2.42,
  kitchenZ = -10.95;
export function kitchenPath(home, snack) {
  const z = kitchenZ - 0.34;
  const path = [
    home,
    point(home.x, aisle(rowOf(home))),
    point(0, aisle(rowOf(home))),
    point(0, z),
  ];
  if (!snack) path.push(point(kitchenX + coolerOffset, z));
  return path;
}
// Pass in front of the island and stools before turning up to the cabinet.
export const arcadeWest = 19.75, arcadeEast = 25.85;
export const arcadeX = (arcadeWest + arcadeEast) / 2, arcadeZ = -15.48;
// The approach, seat animation and furniture share a single outward normal.
export const sofas = [
  { x: 12.65, z: -17.44, dx: 0, dz: 1 },
  { x: 18.32, z: -15.28, dx: -1, dz: 0 },
];
export function loungePath(home, couch = null) {
  const seat = sofas[couch];
  const x = seat ? seat.x + seat.dx * 2.03 : arcadeX;
  const z = seat ? seat.z + seat.dz * 2.03 : arcadeZ;
  return [
    ...kitchenPath(home, true),
    point(3.5, kitchenZ - 0.34),
    point(3.5, -11.07),
    point(x, -11.07),
    point(x, z),
  ];
}
export function visitPath(home, host, distance = 2.18) {
  return [...cross(home, rowOf(host), host.x), point(host.x, host.z + distance)];
}
// Meet in the open space in front of a pair of rows. The nearer
// coworkers step out of their own chairs. The others take the central
// passage to the far rank so neither row has to cross the other.
export function meetingPath(home, lastRow = Infinity) {
  const row = rowOf(home);
  const x = Math.sign(home.x) * 2.23;
  if (row % 2 === 1 || row === lastRow) {
    const z = rowZ(row) + 3.8;
    return [home, point(home.x, z), point(x, z)];
  }
  const z = rowZ(row + 1) + 5.94;
  return [
    home,
    point(home.x, aisle(row)),
    point(0, aisle(row)),
    point(0, z),
    point(x, z),
  ];
}

// Exact minimum distance between two axis-aligned segments, including
// corners, parallel walks and stationary agents (zero-length segments).
function gap(a, b, c, d) {
  return Math.max(
    0,
    Math.min(a, b) - Math.max(c, d),
    Math.min(c, d) - Math.max(a, b),
  );
}
export function conflicts(path, other, clearance) {
  for (let i = 0; i < Math.max(1, path.length - 1); i++) {
    const a = path[i],
      b = path[i + 1] ?? a;
    for (let j = 0; j < Math.max(1, other.length - 1); j++) {
      const c = other[j],
        d = other[j + 1] ?? c;
      const x = gap(a.x, b.x, c.x, d.x),
        z = gap(a.z, b.z, c.z, d.z);
      if (x * x + z * z < clearance * clearance) return true;
    }
  }
  return false;
}

// Claim the remaining walk before setting off. Waiting robots stay in
// their bays (or outside), so opposite flows cannot meet nose to nose.
// Releasing passed segments lets others follow or cross behind them.
export class Traffic {
  claims = new Map();
  park(who, position, scale = 1) {
    this.claims.set(who, { path: [position], radius: 1.03 * scale });
  }
  canStart(who, path, scale = 1) {
    const radius = 1.03 * scale;
    for (const [id, other] of this.claims) {
      if (who === id) continue;
      // A mini can vault a seated sibling. Neither the landing nor the
      // path of another moving robot may be shared.
      if (who.family != null && who.family === id.family && !id.leg &&
          !id.visit && other.path.length === 1 &&
          !conflicts([path.at(-1)], other.path, radius + other.radius)) continue;
      // Short play trips keep a clear way back when the manager calls.
      if (conflicts(
          path,
          id.visit?.reserveReturn ? id.visit.path : other.path,
          radius + other.radius,
        ) ||
          // An absent visitor still needs their chair for the return leg.
          (id.visit && conflicts(path, [id.home], radius + other.radius)))
        return false;
    }
    return true;
  }
  start(who, path, scale = 1) {
    if (!this.canStart(who, path, scale)) return false;
    this.claims.set(who, { path: [...path], radius: 1.03 * scale });
    return true;
  }
  advance(who, position, step) {
    const { path } = this.claims.get(who);
    if (path.length === 1) return null;
    const dir = path[1].clone().sub(position);
    const distance = dir.length();
    if (distance <= step) {
      position.copy(path[1]);
      path.shift();
    } else position.addScaledVector(dir, step / distance);
    path[0] = position;
    if (who.family != null) {
      who.hop = 0;
      for (const other of this.claims.keys()) {
        if (other === who || other.family !== who.family || other.leg) continue;
        const distance = position.distanceTo(other.position);
        const lift = Math.min(1, Math.max(0, (1.12 - distance) / 0.54));
        who.hop = Math.max(who.hop, 1.65 * lift * (2 - lift));
      }
    }
    return Math.atan2(dir.x, dir.z);
  }
  moving(who) {
    return this.claims.get(who)?.path.length > 1;
  }
  remove(who) {
    this.claims.delete(who);
  }
}

// Only managers consume cubicles. The slot is a floor position within a family.
export function layout(agents) {
  const managers = agents.filter((a) => a.parentId == null);
  const slots = new Map();
  const crews = new Map();
  for (const [index, a] of agents.entries()) {
    if (a.parentId == null) continue;
    if (!crews.has(a.parentId)) crews.set(a.parentId, []);
    crews.get(a.parentId).push(a);
    slots.set(a.id, { index });
  }
  const groups = new Map(),
    bays = [],
    sections = [];
  for (const [i, agent] of managers.entries()) {
    const name = agent.project || "",
      id = agent.projectId || "";
    const key = JSON.stringify([id, name]);
    if (!groups.has(key))
      groups.set(key, { key, name, id, members: [], people: [] });
    const team = groups.get(key);
    team.members.push(i);
    team.people.push(agent, ...(crews.get(agent.id) || []));
  }
  // Never reorder the roster. Labels, speech, arrivals and chats reference logical indices.
  let desks = 0;
  const counts = new Map();
  for (const group of groups.values()) {
    desks += desks % 2;
    group.start = desks / 2;
    const number = (counts.get(group.name || "General") || 0) + 1;
    counts.set(group.name || "General", number);
    group.label =
      (group.name || "General") + (number > 1 ? " · " + number : "");
    for (const i of group.members) bays[i] = desks++;
    for (const seat of group.members) {
      // Keep the same floor spots when a poll merely reorders the siblings.
      const crew = [...(crews.get(managers[seat].id) ?? [])];
      crew.sort((a, b) => String(a.id).localeCompare(String(b.id)));
      crew.forEach((a, slot) => Object.assign(slots.get(a.id), { bay: bays[seat], slot }));
    }
    group.end = Math.ceil(desks / 2);
    while (sections.length < group.end) sections.push(group);
  }
  return { managers, slots, desks, crews, bays, sections, groups };
}

// Preserve the logical desk numbers used by the bridge. Only the scene
// needs to know about the extra strips of bare floor for very large crews.
export function floorPlan(seating, occupied = new Map()) {
  const { sections, managers, crews, slots, bays, groups } = seating;
  const padding = new Map();
  managers.forEach((manager, i) => {
    const count = Math.max(occupied.get(manager.id) ?? 0, crews.get(manager.id)?.length ?? 0);
    if (count <= 6) return;
    const row = Math.floor(bays[i] / 2);
    padding.set(row, Math.max(padding.get(row) || 0, Math.ceil((count - 6) / floorCapacity)));
  });
  const open = new Set();
  if (!padding.size) return open;
  const starts = [];
  const expanded = [];
  for (const [i, section] of sections.entries()) {
    starts.push(expanded.length);
    expanded.push(section);
    for (let j = 0; j < (padding.get(i) ?? 0); j++) {
      open.add(expanded.length);
      expanded.push(section);
    }
  }
  starts.push(expanded.length);
  for (const group of groups.values()) {
    group.start = starts[group.start];
    group.end = starts[group.end];
  }
  const physical = bay => starts[Math.floor(bay / 2)] * 2 + bay % 2;
  seating.bays = bays.map(physical);
  for (const spot of slots.values()) spot.bay = physical(spot.bay);
  seating.sections = expanded;
  return open;
}

export function relocate(home, dest) {
  return [...cross(home, rowOf(dest), dest.x), dest];
}

// Motion belongs to a session, independent of the renderer's reusable meshes.
// Complete a reserved leg before changing direction, even on disconnect.
export class OfficeTraffic {
  traffic = new Traffic();
  recall = new DeskRecall();
  actors = new Map();

  add(id, home, scale, enter) {
    const actor = { home, scale, position: home.clone(), visible: false };
    this.actors.set(id, actor);
    if (!enter && this.traffic.start(actor, [home], scale))
      actor.visible = true;
    return actor;
  }
  resume(id, actor) {
    delete actor.exiting;
    delete actor.rest;
    actor.visit = {
      key: "farewell",
      path: [actor.home, actor.position.clone()],
    };
    this.actors.set(id, actor);
  }
  // Detach a session while retaining its current route and traffic claim.
  // Babies use this directly so their next destination is never exitPath.
  detach(id) {
    const a = this.actors.get(id);
    this.actors.delete(id);
    return a?.visible ? a : null;
  }
  depart(id, linger = false) {
    const a = this.detach(id);
    if (!a) return null;
    a.exiting = true;
    a.linger = linger && !a.staged;
    return a;
  }
  // A visit has two legs. A kitchen stop or conversation may be cancelled
  // while still queued, without sending the agent on an unnecessary walk.
  update(a, home, visit, dt, reduce = false) {
    const traffic = this.traffic;
    a.angle = null;
    if (reduce) {
      if (a.exiting) {
        traffic.remove(a);
        a.visible = false;
        return;
      }
      a.leg = null;
      a.visit = visit;
      a.home = home;
      a.visible = true;
      a.position.copy(visit ? visit.path.at(-1) : home);
      traffic.park(a, a.position, a.scale);
      return;
    }
    // Turn around at the current position if the way back is clear.
    // Hatch crossings and desk transfers always complete their own routes.
    if (a.leg === "visit" && a.visit.key !== visit?.key &&
        (a.visit.key === "break" || a.visit.key === "wander" ||
          (this.recall.active && a.visit.key !== "stand" && !a.exiting))) {
      const claim = traffic.claims.get(a);
      const reached = a.visit.path.length - claim.path.length;
      const back = [a.position, ...a.visit.path.slice(0, reached + 1).reverse()];
      if (traffic.canStart(a, back, a.scale)) {
        claim.path = back;
        a.leg = "return";
      }
    }
    if (!a.leg) {
      let path, leg;
      if (!a.visible) {
        a.home = home;
        // Restoring a mini when its spot is temporarily occupied must
        // never route it through the office door. Live joins use beginPop.
        if (a.scale < 1) {
          if (traffic.start(a, [home], a.scale)) {
            a.visible = true;
            a.position.copy(home);
          }
          return;
        }
        path = exitPath(home, this.door?.z).reverse();
        leg = "in";
      } else if (a.visit) {
        if (!a.exiting && a.home.equals(home) && a.visit.key === visit?.key)
          return;
        path = [...a.visit.path].reverse();
        leg = "return";
      } else if (a.exiting) {
        // Stop beside the chair, outside the shared cross aisle. Release
        // all other claims so that other sessions can still pass.
        if (a.linger) {
          path = roundupPath(a.home);
          leg = "linger";
        } else {
          if (a.rest > 0) {
            a.rest -= dt;
            return;
          }
          path = exitPath(a.home, this.door?.z);
          if (a.rest != null) path[0] = a.position.clone();
          leg = "out";
        }
      } else if (!a.home.equals(home)) {
        path = relocate(a.home, home);
        leg = "move";
      } else if (visit) {
        path = visit.path;
        leg = "visit";
      } else return;
      if (
        leg === "in" &&
        this.door &&
        traffic.canStart(a, path, a.scale) &&
        !this.door.request()
      )
        return;
      const wasStaged = a.staged;
      if (!traffic.start(a, path, a.scale)) {
        // A roster reorder can swap two occupied chairs. Step into the
        // unused end of the aisle to free a chair and break the cycle.
        if (leg !== "move" || a.staged) return;
        a.wait = (a.wait ?? 0) + dt;
        if (a.wait < 1.5) return;
        const z = aisle(rowOf(a.home));
        const bay = a.scale === 1 ? point(-5.96, z) : point(6.5, z - 1.36);
        path = relocate(a.home, bay);
        if (!traffic.start(a, path, a.scale)) return;
        home = bay;
        a.staged = true;
      } else if (leg === "move") a.staged = false;
      a.wait = 0;
      a.leg = leg;
      a.visible = true;
      a.position.copy(path[0]);
      if (leg === "visit") a.visit = visit;
      if (leg === "move") {
        a.from = wasStaged ? null : a.home;
        a.home = home;
      }
    }
    // Keep the route reserved while the seated robot swivels to face the aisle.
    if (a.seatYaw && chairDistance(a) === 0) {
      const angle = Math.abs(a.seatYaw);
      a.seatYaw =
        angle <= 9 * dt ? 0 : a.seatYaw - Math.sign(a.seatYaw) * 9 * dt;
      return;
    }
    if (
      this.door &&
      (a.leg === "in" || a.leg === "out") &&
      Math.hypot(a.position.x - entranceX, a.position.z - (this.door.z ?? entranceZ)) < 4 &&
      !this.door.request()
    )
      return;
    // Slow down for the turn and hop at either end of a desk transfer.
    const speed =
      chairDistance(a) < 1.85
        ? 3.3
        : a.exiting || a.leg === "in"
          ? 8.1
          : a.leg === "visit"
            ? (a.visit.speed ?? 5.35)
            : 5.35;
    a.angle = traffic.advance(a, a.position, dt * speed);
    if (!traffic.moving(a)) {
      if (a.leg === "linger") {
        a.linger = false;
        a.rest = 10;
      }
      if (a.leg === "out") {
        traffic.remove(a);
        a.visible = false;
      }
      if (a.leg === "return") a.visit = null;
      a.from = null;
      a.leg = null;
    }
  }
}
