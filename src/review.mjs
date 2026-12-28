import { roundupPath } from "./navigation.mjs";
import { box, group, ink, paper, rose } from "./geometry.mjs";

// A hand-in is a cue to look at a report, never evidence of approval.
// Keep the queue on the manager actor so polls cannot restart a review.
function free(agent, actor, busy) {
  return actor?.visible && !actor.perch && !busy.has(agent.id) &&
    !agent.compacting && !agent.question && !agent.outing && !agent.dispute && !agent.meeting &&
    agent.talkingTo == null && !agent.closed &&
    ["active", "idle", "done"].includes(agent.state);
}

export function reviewPlans(lead, crew, motion, busy, time, plans) {
  const parent = motion.actors.get(lead.id);
  const reports = parent.reports ??= new Map();
  for (const id of reports.keys())
    if (!crew.some((a) => a.id === id)) reports.delete(id);
  for (const child of crew) {
    const old = reports.get(child.id);
    const done = child.state === "done";
    const output = child.output?.trim();
    const key = done ? child.completionId ?? output ?? child.task : null;
    const fresh = old && ((done && key !== old.key) || (output && output !== old.output));
    if (fresh && parent.review?.id === child.id) delete parent.review;
    if (!old || old.output !== output || key !== old.key)
      reports.set(child.id, { key, output, until: fresh ? time + 24 : 0 });
    if (["working", "thinking", "help"].includes(child.state) || child.talkingTo != null)
      reports.get(child.id).until = 0;
  }
  const ready = free(lead, parent, busy) && lead.state !== "done" &&
    (!parent.visit || parent.visit.key === "review") &&
    (!parent.leg || parent.leg === "visit");
  const available = (a) => free(a, motion.actors.get(a.id), busy);
  let check = parent.review;
  let child = crew.find((a) => a.id === check?.id);
  if (check && (!ready || !child || !available(child) || time - check.start > 11)) {
    delete parent.review;
    return false;
  }
  if (!ready) return false;
  if (!check) {
    child = crew.find((a) => reports.get(a.id).until > time && available(a));
    if (!child) return false;
    const path = roundupPath(parent.home);
    if (!motion.traffic.canStart(parent, path)) return false;
    reports.get(child.id).until = 0;
    check = parent.review = { id: child.id, start: time, request: { key: "review", path } };
  }
  const kid = motion.actors.get(child.id);
  const calling = parent.visit === check.request && !parent.leg;
  const call = calling && check.called == null;
  if (call) check.called = time;
  const sinceCall = calling ? time - check.called : -1;
  if (sinceCall > 0.65 && !kid.leg && !kid.visit) check.reading ??= time;
  const reading = check.reading == null ? -1 : time - check.reading;
  if (reading >= 3.6) {
    delete parent.review;
    return false;
  }
  const shared = { sinceCall, reading };
  plans.set(lead.id, { ...shared, request: check.request, call, target: kid.position });
  plans.set(child.id, { ...shared, settled: true, target: parent.position });
  return true;
}

// The mini presents a sheet, then the manager holds it up and scans it.
export function readReport(worker, age, mini) {
  const { body, hands, head } = worker;
  if (!worker.report) {
    const sheet = worker.report = group(body);
    box(sheet, ink, 0, 0, 0, 1.02, 1.16, 0.07);
    box(sheet, paper, 0, 0, 0.06, 0.92, 1.06, 0.06);
    for (const [i, width] of [0.44, 0.72, 0.54].entries())
      box(sheet, i ? ink : rose, width / 2 - 0.36, 0.28 - i * 0.24, 0.11, width, 0.09, 0.04);
    sheet.traverse((object) => object.castShadow = false);
  }
  const presenting = age < 1.55;
  const holding = mini === presenting;
  worker.report.visible = holding;
  head.rotation.x = mini ? -0.28 : 0.25 + 0.08 * Math.sin(age * 7);
  if (!holding) return;
  const lift = 1.2 + (mini ? 0.42 : 0) + 0.08 * Math.sin(age * 6);
  worker.report.position.set(0, lift, 1.05);
  worker.report.rotation.x = -0.35;
  hands.forEach((hand, i) => hand.position.set(i ? 0.56 : -0.56, lift, 1));
}
