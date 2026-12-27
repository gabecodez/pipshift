import test from "node:test";
import assert from "node:assert/strict";
import { updateMessage, showMessage } from "./src/bubbles.mjs";

test("a task, activity, or empty text does not create a bubble", () => {
  for (const state of ["thinking", "working", "idle", "done"]) {
    const message = updateMessage(
      null,
      { state, task: "Build", output: "  ", detected: true },
      0,
    );
    assert.equal(showMessage(message, 1, false), false);
  }
});

test("polling and progress changes do not replay a message", () => {
  const a = { state: "working", output: "Ready!" };
  const start = updateMessage(null, a, 1);
  const repeated = updateMessage(start, { ...a, progress: 50 }, 3.5);
  assert.equal(showMessage(repeated, 4.9, false), true);
  assert.equal(showMessage(repeated, 5, false), false);
  const newLine = updateMessage(repeated, { ...a, output: "Updated!" }, 6);
  assert.equal(newLine.type, "speech");
  assert.equal(showMessage(newLine, 6, false), true);
});

test("new summaries and speech are distinct from each other and from status", () => {
  const a = {
    state: "thinking",
    summary: "Checking options",
    output: "Drafted",
  };
  const thought = updateMessage(null, a, 0);
  assert.equal(thought.type, "thinking");
  assert.equal(thought.text, a.summary);
  const reply = updateMessage(thought, { ...a, output: "Done checking" }, 2);
  assert.equal(reply.type, "speech");
  assert.equal(reply.text, "Done checking");
  assert.equal(
    showMessage(updateMessage(reply, { state: "idle" }, 3), 3, false),
    false,
  );
});

test("breaks are silent and unanswered requests remain actionable", () => {
  const line = updateMessage(null, { output: "Hello" }, 0);
  assert.equal(showMessage(line, 1, true), false);
  const ask = updateMessage(
    line,
    { question: "Which color?", output: "Hello" },
    1,
  );
  assert.equal(showMessage(ask, 50, true), true);
  assert.equal(
    showMessage(updateMessage(ask, { output: "Hello" }, 51), 51, false),
    false,
  );
});
