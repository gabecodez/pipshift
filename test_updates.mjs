import test from "node:test";
import assert from "node:assert/strict";
import { newer, updateChecks, day } from "./src/updates.mjs";
import { freeAgents, expireBookings, briefing } from "./src/reception.mjs";

test("only strictly newer stable release numbers are accepted", () => {
  assert(newer("v1.10.0", "1.9.8"));
  assert(!newer("1.4.0", "1.4.0"));
  assert(!newer("v0.9.1", "1.0.0"));
  for (const bad of [
    "v0.8.0-rc.1",
    "1.5",
    "https://example.org",
    null,
    "v1.01.1",
  ])
    assert.throws(() => newer(bad, "0.1.0"));
});

test("startup and daily checks, reminder, skip, manual override and opt-out", async () => {
  let now = 0,
    requests = 0,
    tag = "v1.1.0";
  const checks = updateChecks(
    "1.0.0",
    () => {},
    async () => {
      requests++;
      return tag;
    },
    () => now,
  );
  await Promise.all([checks.check(), checks.check(), checks.check(true)]);
  assert.equal(requests, 1);
  assert.equal(checks.available, "1.1.0");
  checks.dismiss(false);
  now = day - 1;
  await checks.check();
  assert.equal(checks.available, "");
  now++;
  await checks.check();
  assert.equal(checks.available, "1.1.0");
  checks.dismiss(true);
  now += day;
  await checks.check();
  assert.equal(checks.available, "");
  await checks.check(true);
  assert.equal(checks.available, "1.1.0");
  checks.dismiss(true);
  tag = "v1.2.0";
  now += day;
  await checks.check();
  assert.equal(checks.available, "1.2.0");
  checks.setEnabled(false);
  now += day;
  const count = requests;
  await checks.check();
  assert.equal(requests, count);
  await checks.check(true);
  assert.equal(checks.available, "1.2.0");
});
test("offline automatic checks are quiet and manual failures explain how to retry", async () => {
  const checks = updateChecks(
    "0.1.0",
    () => assert.fail(),
    async () => {
      throw Error("offline");
    },
  );
  await checks.check();
  await assert.rejects(checks.check(true), /Try again/);
});
test("help requests, chats and minis stay out of the picker, demo bookings expire", () => {
  const workers = Array.from({ length: 6 }, (_, id) => ({
    id,
    state: "working",
  }));
  workers[1].talkingTo = 0;
  workers[2].question = "Ready?";
  workers[3].parentId = 0;
  assert.deepEqual(freeAgents(workers), workers.slice(4));
  assert.match(briefing(workers), /1 waiting for help/);
  for (const a of workers.slice(4))
    Object.assign(a, { meeting: "event", venue: "b", bookedUntil: 10 });
  expireBookings(workers, 9);
  assert.equal(freeAgents(workers).length, 0);
  expireBookings(workers, 10);
  assert.equal(freeAgents(workers).length, 2);
});
