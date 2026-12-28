import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { exercise } from "./src/gym.mjs";
import { speakPose } from "./src/play-poses.mjs";
import { Group, Vector3 } from "three";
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

test("rear battery tracks reported context independently of progress and resets when unknown", () => {
  const bot = createRobot(new Group(), 0, 0, palettes);
  for (const [used, cells] of [
    [0, 5],
    [80, 1],
    [100, 0],
    [125, 0],
    [10, 5],
  ]) {
    bot.dress({ name: "Codex", progress: 100, context: { used, limit: 100 } });
    assert(bot.battery.visible);
    assert.equal(
      bot.battery.children.slice(2).filter((x) => x.visible).length,
      cells,
    );
  }
  bot.dress({ name: "Codex", progress: 0 });
  assert(!bot.battery.visible);
});

test("turning to speak mid-press keeps both grips attached across gym visitors", () => {
  const room = new Group();
  const weights = [new Group(), new Group()];
  room.add(...weights);
  for (const x of [2, 8]) {
    const bot = createRobot(room, x, 3, palettes);
    bot.p.position.set(x, 0, 3);
    for (const t of [0, 0.36, 0.7, 8, 10.5]) {
      exercise(bot, weights, t, false);
      bot.p.rotation.y = 0.644;
      speakPose(bot, t, false, false);
      for (const [i, weight] of weights.entries()) {
        assert.deepEqual(
          weight.getWorldPosition(new Vector3()),
          bot.hands[i].getWorldPosition(new Vector3()),
        );
      }
    }
  }
});
