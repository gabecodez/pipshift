import test from "node:test";
import assert from "node:assert/strict";
import { Vector3 } from "three";
import {
  layout,
  miniHome,
  miniScale,
  OfficeTraffic,
  columns,
  rowZ,
  chairX,
  chairZ,
  meetingPath,
} from "./src/navigation.mjs";
import { runRoundups } from "./src/roundup.mjs";

function office(counts) {
  const managers = counts.map((_, id) => ({ id, state: "idle" }));
  const minis = counts.flatMap((n, parentId) =>
    Array.from({ length: n }, (_, i) => ({
      id: parentId + "." + i,
      parentId,
      state: "idle",
    })),
  );
  const rows = [...managers, ...minis];
  const motion = new OfficeTraffic();
  const seat = (i) => [columns[i % 2], rowZ(Math.floor(i / 2))];
  function home(i) {
    const [x, z] = seat(i);
    return new Vector3(x + chairX, 0, z + chairZ);
  }
  for (const m of managers) motion.add(m.id, home(m.id), 1);
  for (const [id, { bay, slot }] of layout(rows).slots)
    motion.add(id, miniHome(seat(bay), slot), miniScale).family = bay;
  const gone = [];
  function depart(id) {
    gone.push(motion.depart(id));
    rows.splice(
      rows.findIndex((a) => a.id === id),
      1,
    );
  }

  let t = 0;
  function run(
    seconds,
    {
      reduce = false,
      busy = new Set(),
      observe = () => {},
      preview = true,
    } = {},
  ) {
    for (let f = 0; f < seconds * 20; f++) {
      t += 0.05;
      const seating = layout(rows);
      const plans = runRoundups(
        rows,
        seating,
        motion,
        t,
        reduce,
        busy,
        preview,
      );
      for (const a of gone)
        if (a.visible) motion.update(a, a.home, null, 0.05, reduce);
      for (const a of [...rows].reverse()) {
        const actor = motion.actors.get(a.id);
        const spot = seating.slots.get(a.id);
        const dest = spot ? miniHome(seat(spot.bay), spot.slot) : home(a.id);
        const request = a.meeting
          ? { key: "group", path: meetingPath(dest) }
          : plans.get(a.id)?.request;
        motion.update(actor, dest, request, 0.05, reduce);
      }
      const actors = [...motion.traffic.claims.keys()];
      for (const [i, a] of actors.entries())
        for (const b of actors.slice(i + 1))
          assert(
            Math.hypot(a.position.distanceTo(b.position), (a.hop || 0) - (b.hop || 0)) >=
              (a.scale + b.scale) * 1.03 - 1e-6,
            "actors overlap at " + t,
          );
      observe(plans);
    }
  }
  function checkHome() {
    for (const a of motion.actors.values())
      assert(a.visible && !a.visit && !a.leg && a.position.equals(a.home));
  }
  return { rows, managers, minis, run, depart, motion, checkHome };
}

test("minis explore, react to their manager, and settle before the chair is reclaimed", () => {
  const o = office([2]);
  const before = JSON.stringify(o.rows);
  const events = new Set();
  o.run(10, {
    observe(plans) {
      const parent = plans.get(0);
      const mini = plans.get("0.0");
      if (mini?.request && mini.request.path.at(-1).x > 0) events.add("aisle");
      if (plans.has("0.1")) events.add("sibling");
      if (parent?.sinceCall >= 0) events.add("beckon");
      if (o.motion.actors.get("0.0").leg === "return") events.add("scurry");
      if (mini?.settled && parent) events.add("settle");
    },
  });
  assert.deepEqual(
    [...events],
    ["aisle", "sibling", "beckon", "scurry", "settle"],
  );
  o.checkHome();
  assert.equal(JSON.stringify(o.rows), before);
});

test("one manager call and one staggered reply per returning baby", () => {
  const o = office([2]);
  const cues = [];
  const observe = (plans) => {
    for (const [id, plan] of plans) {
      if (plan.call || plan.reply) cues.push([id, plan.sinceCall]);
    }
  };
  o.run(10, { observe });
  assert.deepEqual(cues.map(([id]) => id), [0, "0.0", "0.1"]);
  assert.equal(cues[0][1], 0);
  assert(cues[1][1] >= 0.55 && cues[2][1] - cues[1][1] > 0.3);
  o.run(40, { observe, reduce: true });
  assert.equal(cues.length, 3);
});

test("siblings around one crowded desk take turns without collisions", () => {
  const o = office([5, 2, 2, 2, 2, 2]);
  const active = new Set();
  o.run(145, {
    observe(plans) {
      for (const [id, p] of plans) if (p.sinceCall >= 0) active.add(id);
    },
  });
  for (const row of o.rows) assert(active.has(row.id), String(row.id));
  o.checkHome();
});

test("work, questions, completed work, petting and reduced motion take priority", () => {
  for (const update of [
    { state: "working" },
    { state: "thinking" },
    { state: "active" },
    { state: "done" },
    { question: "Help?" },
    { talkingTo: 0 },
  ]) {
    const o = office([1]);
    Object.assign(o.minis[0], update);
    o.run(8, { observe: (plans) => assert.equal(plans.size, 0) });
  }
  const o = office([1]);
  o.run(5, {
    busy: new Set([0]),
    observe: (plans) => assert.equal(plans.size, 0),
  });
  o.run(4);
  assert(o.motion.actors.get("0.0").visit);
  o.run(5, { reduce: true, observe: (plans) => assert.equal(plans.size, 0) });
  o.checkHome();
});

test("a meeting or a completion releases the route even in mid-waddle", () => {
  const o = office([1, 1, 0, 0]);
  o.run(2);
  assert(o.motion.actors.get("0.0").leg);
  o.minis[0].state = "done";
  for (const manager of o.managers) manager.meeting = "group";
  o.run(12);
  assert(!o.motion.actors.get("0.0").visit);
  for (const manager of o.managers) {
    const a = o.motion.actors.get(manager.id);
    assert(a.position.equals(meetingPath(a.home).at(-1)));
    delete manager.meeting;
  }
  o.minis[1].state = "working";
  // The completed sibling can hand in its report once the meeting ends.
  o.run(17);
  o.checkHome();
});

test("a mini leaving halfway through play clears its claims and frees its sibling", () => {
  const o = office([2]);
  o.run(2.5);
  o.depart("0.0");
  o.run(14);
  assert.equal(o.motion.traffic.claims.size, 2);
  o.checkHome();
});

test("a solo mini varies trips between the aisle, a neighboring cubicle and its own desk", () => {
  const o = office([1]);
  const destinations = new Set();
  o.run(95, {
    observe(plans) {
      const path = plans.get("0.0")?.request?.path;
      if (!path) return;
      const end = path.at(-1);
      destinations.add(end.x > 3 ? "neighbor" : end.x > 0 ? "aisle" : "desk");
    },
  });
  assert.deepEqual([...destinations], ["aisle", "neighbor", "desk"]);
  o.checkHome();
});

test("in a live office a mini crosses a row, looks around, then scurries home", () => {
  const o = office([1, 0, 0, 0]);
  let visited = 0,
    recalled = false;
  o.run(17, {
    preview: false,
    observe(plans) {
      const kid = o.motion.actors.get("0.0");
      if (kid.visit && !kid.leg && kid.position.z > rowZ(1) + 4) visited++;
      if (plans.get(0)?.sinceCall >= 0) recalled = true;
    },
  });
  assert(visited >= 20);
  assert(!recalled, "ordinary wandering should not summon the manager");
  o.checkHome();
  assert.equal(o.motion.traffic.claims.size, 5);
});

test("a new report recalls a wandering mini once and the manager reads it", () => {
  const o = office([1]);
  o.run(3, { preview: false });
  o.minis[0].output = "I checked the tests.";
  const cues = [];
  let presented = false, read = false;
  o.run(18, {
    preview: false,
    observe(plans) {
      const lead = plans.get(0), mini = plans.get("0.0");
      if (lead?.call) cues.push(lead.request.key);
      if (mini?.reading >= 0 && mini.reading < 1.55) presented = true;
      if (lead?.reading > 2.25) read = true;
    },
  });
  assert.deepEqual(cues, ["review"]);
  assert(presented && read);
});

test("skip restored output and give tools priority over queued hand-ins", () => {
  const o = office([2]);
  const [lead] = o.managers;
  o.minis[0].output = "old";
  const noReview = { preview: false, observe: (p) => assert(!p.get(0)?.request) };
  o.run(1, noReview);
  lead.state = "working";
  o.minis[0].state = o.minis[1].state = "done";
  o.run(3, noReview);
  lead.state = "active";
  const reports = new Set();
  o.run(13, {preview: false, observe(plans) {
    for (const [id, plan] of plans)
      if (id !== 0 && plan.reading >= 0) reports.add(id);
  }});
  assert.deepEqual([...reports], ["0.0", "0.1"]);
  o.minis[0].completionId = "new";
  o.run(1.5, {preview: false});
  lead.state = "thinking";
  o.run(2, noReview);
  o.checkHome();
});
