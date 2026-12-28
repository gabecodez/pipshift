import test from "node:test";
import assert from "node:assert/strict";
import { updateMessage, showMessage, visibleLength } from "./src/bubbles.mjs";

test("a task, activity, or empty text does not create a bubble", () => {
  for (const state of ["working", "idle", "done"]) {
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
  assert.equal(reply.type, "thinking");
  assert.equal(reply.text, "Checking options");
  const silent = updateMessage(
    null,
    { state: "thinking", task: "Private task" },
    1,
  );
  assert.equal(silent.text, "...");
  assert.ok(showMessage(silent, 999, false));
  assert.ok(!showMessage(silent, 9, true));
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

test("speech types faster than thought, pauses at punctuation and respects reduced motion", () => {
  const line = "A,B.";
  const say = updateMessage(null, { output: line }, 1);
  const think = updateMessage(null, { summary: line }, 1);
  assert.equal(visibleLength(say, 1.05), 2);
  assert.equal(visibleLength(think, 1.05), 1);
  assert.equal(visibleLength(say, 1.14), 2);
  assert.equal(visibleLength(say, 1.18), 3);
  assert.equal(visibleLength(think, 1, true), line.length);
});

test("polling preserves help text timing and streaming continues after visible letters", () => {
  const question = { question: "Ready yet?" };
  const help = updateMessage(null, question, 0);
  const repeat = updateMessage(help, question, 0.2);
  assert.equal(visibleLength(repeat, 0.2), 5);
  const first = updateMessage(null, { output: "Hello" }, 0);
  const stream = updateMessage(first, { output: "Hello world!" }, 0.1);
  assert(visibleLength(stream, 0.1) >= visibleLength(first, 0.1));
  assert(visibleLength(stream, 0.1) < stream.text.length);
});

test("emoji and combining accents stay intact and long previews leave time to read", () => {
  const msg = updateMessage(null, { summary: "👩🏽‍💻é" + "x".repeat(4000) }, 1);
  assert.equal(msg.text.slice(0, visibleLength(msg, 1)), "👩🏽‍💻");
  assert.equal(msg.text.slice(0, visibleLength(msg, 1.06)), "👩🏽‍💻é");
  assert.equal(visibleLength(msg, msg.until - 2.5), msg.text.length);
  assert(msg.until < 8);
});

test("completed studio replies type once and remain available for inspection", () => {
  const a = { managed: true, state: "done", output: "My reply" };
  const first = updateMessage(null, a, 1);
  assert.equal(first.type, "speech");
  assert.equal(visibleLength(first, 1), 1);
  assert.equal(showMessage(updateMessage(first, a, 7), 7, false), false);
});

test("direct replies show once, yield to questions and leave task output intact", () => {
  const a = {
    id: "a",
    output: "Task progress",
    state: "working",
    conversation: [{ messageId: "1", answer: "Hello" }],
  };
  const reply = updateMessage(null, a, 1);
  assert.equal(reply.text, "Hello");
  assert.equal(updateMessage(reply, a, 2).until, reply.until);
  assert.equal(updateMessage(reply, a, 12).text, undefined);
  assert.equal(
    updateMessage(reply, { ...a, output: "New work" }, 2).text,
    "New work",
  );
  assert.equal(
    updateMessage(reply, { ...a, question: "Help?" }, 2).text,
    "Help?",
  );
});
