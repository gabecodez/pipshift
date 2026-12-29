import assert from "node:assert/strict";
import test from "node:test";
import { environment, issueLink } from "./src/bug-report.mjs";

test("issue drafts include only the entered fields and coarse platform labels", () => {
  const device = environment("1.2.3", false, {
    userAgent: "Windows NT 10.0; Private device PipshiftDesktop/1",
  });
  assert.equal(device, "Pipshift 1.2.3 · Desktop · Windows");
  const text = "A #flash &labels=other?\n+ 100% 🐛";
  const url = new URL(issueLink("  Flash & crash  ", text, device));
  assert.equal(url.origin + url.pathname, "https://github.com/gabecodez/pipshift/issues/new");
  assert.deepEqual([...url.searchParams], [
    ["title", "[Bug] Flash & crash"],
    ["body", text + "\n\n### Environment\n" + device],
  ]);
  assert.equal(url.hash, "");
  assert.equal(issueLink(" ", text, device), null);
  assert.equal(issueLink("Flash", "\n", device), null);
});

test("identify browser and mobile builds without sending browser identifiers", () => {
  assert.equal(environment("1", false, {userAgent:"Linux private"}), "Pipshift 1 · Web · Linux");
  assert.equal(environment("1", true, {userAgent:"Linux Android"}), "Pipshift 1 · Mobile · Android");
  assert.equal(environment("1", true, {userAgent:"Macintosh",maxTouchPoints:5}), "Pipshift 1 · Mobile · iOS");
});
