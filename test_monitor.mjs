import { test } from "node:test";
import assert from "node:assert/strict";
import { monitorRows, monitorText, deskScreens } from "./src/monitor.mjs";
import { layout } from "./src/navigation.mjs";

test("CRT keeps input, recent output and exit status within five rows", () => {
  const screen = {
    input: "npm run build --workspace office-app",
    output: "first\nlast result\nbuild failed",
    exitCode: 1,
  };
  const rows = monitorRows(screen);
  assert.equal(rows.length, 5);
  assert(rows.every(([line]) => line.length <= 16));
  assert.equal(rows.at(-2)[0], "build failed");
  assert.equal(rows.at(-1)[0], "exit 1");
  assert.notEqual(rows.at(-1)[1], monitorRows({ exitCode: 0 })[0][1]);
  assert.equal(
    monitorText(screen),
    "$ " + screen.input + "\n" + screen.output + "\nexit 1",
  );
});
test("partial events work independently and never borrow text from chat", () => {
  assert.equal(monitorText({ input: "npm test" }), "$ npm test");
  assert.equal(monitorText({ output: "done" }), "done");
  assert.equal(monitorText(undefined), "");
  const agents = [
    { id: 1, task: "hidden", output: "message", summary: "thinking" },
  ];
  assert.equal(deskScreens(agents, agents, new Map(), 0).size, 0);
});
test("minis share only their own desk's feed and old screens clear on replacement", () => {
  const roster = [
    { id: 1, terminal: { input: "npm test" } },
    { id: 2 },
    { id: 3, parentId: 1, terminal: { output: "OK" } },
  ];
  const { managers, slots } = layout(roster);
  const view = (t) => deskScreens(roster, managers, slots, t);
  assert.equal(view(0).get(0).input, "npm test");
  assert.equal(view(4).get(0).output, "OK");
  assert(!view(4).has(1));
  delete roster[0].terminal;
  delete roster[2].terminal;
  assert.equal(view(8).size, 0);
});
