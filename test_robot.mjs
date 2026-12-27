import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { Group } from "three";
import { createRobot } from "./src/robot.mjs";
import { outfit } from "./src/outfits.mjs";

const palettes = JSON.parse(
  readFileSync(new URL("./src/harnesses.json", import.meta.url), "utf8"),
);

test("a reused robot keeps its seat and reuses wardrobe pieces across harnesses", () => {
  const room = new Group();
  const robot = createRobot(room, 3, 5, palettes);
  robot.p.position.set(6, 0, 7);
  assert.deepEqual(robot.home.toArray(), [3, 0, 5]);
  const dressed = outfit({ outfit: "Hoodie", hat: "Beanie" });
  robot.dress({ name: "Pi" }, dressed);
  const hat = robot.head.children.at(-1);
  const hoodie = robot.body.children.at(-1);
  assert(hat.visible && hoodie.visible);
  robot.dress({ name: "Codex" }, outfit({}));
  assert(!hat.visible && !hoodie.visible);
  const count = robot.p.getObjectsByProperty("isMesh", true).length;
  robot.dress({ name: "Pi" }, dressed);
  assert(hat.visible && hoodie.visible);
  assert.equal(robot.p.getObjectsByProperty("isMesh", true).length, count);
});
