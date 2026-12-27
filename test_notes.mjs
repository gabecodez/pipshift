import test from "node:test";
import assert from "node:assert/strict";
import { boardNotes, demoNote } from "./src/notes.mjs";

test("notes are optional and malformed notes cannot take an office offline", () => {
  const n = demoNote({ id: "mini", name: "Pi" }, "<b>plain text</b>");
  assert.deepEqual(boardNotes(undefined), []);
  assert.deepEqual(boardNotes({}), []);
  assert.deepEqual(
    boardNotes([
      null,
      {},
      n,
      { ...n, created: -1 },
      { ...n, created: 1e17 },
      { ...n, text: "  " },
      { ...n, text: "x".repeat(601) },
      { ...n, author: 4 },
    ]),
    [n],
  );
  assert.equal(n.agentId, "mini");
});
test("the board keeps its newest 30 entries, including Unicode", () => {
  const notes = Array.from({ length: 31 }, () =>
    demoNote({ id: 2, name: "Orca" }, "🌸".repeat(600)),
  );
  assert.deepEqual(boardNotes(notes), notes.slice(0, 30));
});
