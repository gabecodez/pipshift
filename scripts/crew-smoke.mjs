// Synthetic loopback office. Run with node scripts/crew-smoke.mjs.
// Only the in-memory test bundle exposes the simulation clock and motion state.
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { build } from "esbuild";
import { chromium } from "playwright";

const hooks = {
  "main.js": `
    window.updateOffice = async (count, reduced) => {
      reduce = reduced;
      await poll(live);
      return window.inspectMotion(agents, count, () => {
        elapsed += 0.1;
        paintFrame(0.1);
      });
    };
  `,
  "world.js": `
    window.inspectMotion = (roster, count, step) => {
      // Skip rasterization between samples, but run every pose and route.
      const render = gl.render;
      gl.render = () => {};
      try {
        for (let i = 1; i < count; i++) step();
      } finally {
        gl.render = render;
      }
      step();
      return {
        desks: layout(roster).desks,
        waiting: [...arrivals.keys()],
        leaving: departures.filter(d => d.active).map(d => d.sessionId),
        talking: document.querySelectorAll('[data-chat="yes"]').length,
        workers: [...movement.actors].map(([id, a]) => ({
          id, scale: a.scale, laptop: !!a.laptopTyping, visible: a.visible, walking: !!a.leg, visit: a.visit?.key,
          home: a.position.equals(a.home), onDesk: !!a.perch, bay: a.perch?.bay, slot: a.perch?.slot,
        })),
      };
    };
  `,
};
const bundle = await build({
  entryPoints: ["src/main.js"], bundle: true, write: false,
  loader: { ".svg": "dataurl", ".wav": "base64" },
  define: { PIPSHIFT_MOBILE: "false" },
  plugins: [{
    name: "crew-test",
    setup(builder) {
      builder.onLoad({ filter: /[/\\]src[/\\](main|world)\.js$/ }, async ({path}) => ({
        contents: await readFile(path, "utf8") + hooks[path.split(/[/\\]/).pop()],
      }));
    },
  }],
});

const manager = { id: "a", name: "Pi", task: "Review", state: "working", progress: null };
const team = [
  manager,
  { ...manager, id: "b", name: "OpenCode" },
  { ...manager, id: "left", parentId: "a" },
  { ...manager, id: "right", parentId: "b" },
];
let agents = team;
const browser = await chromium.launch({ args: ["--enable-unsafe-swiftshader"] });
try {
  const page = await browser.newPage({viewport:{width: 720, height: 520}});
  const errors = [];
  page.on("pageerror", e => errors.push(e));
  await page.addInitScript(() => {
    localStorage.setItem("pipshift.onboarding.v1", "done");
    // The test supplies every poll and frame after startup.
    window.requestAnimationFrame = () => 0;
    window.setInterval = () => 0;
  });
  const base = "http://127.0.0.1:8765/";
  await page.route("**/*", route => {
    const url = new URL(route.request().url());
    if (url.origin + "/" !== base) return route.abort();
    if (url.pathname === "/agents") return route.fulfill({json:{agents}});
    if (url.pathname === "/club.js")
      return route.fulfill({body: Buffer.from(bundle.outputFiles[0].contents), contentType:"text/javascript"});
    const path = resolve("docs", url.pathname.slice(1) || "office.html");
    return path.startsWith(resolve("docs") + "/") ? route.fulfill({path}) : route.abort();
  });
  await page.goto(base);
  await page.waitForFunction(() => document.querySelector("#agents strong").textContent === "4",
    null, { polling: 100 });
  async function run(rows, frames, reduce = false) {
    agents = rows;
    return page.evaluate(([n, reduced]) => window.updateOffice(n, reduced), [frames, reduce]);
  }
  async function settle(rows, frames, reduce = false) {
    const state = await run(rows, frames, reduce);
    assert.deepEqual(state.waiting, []);
    assert.deepEqual(state.leaving, []);
    assert.equal(state.talking, 0);
    assert.equal(state.workers.length, rows.length);
    // A typing mini may be mid-tumble on the sampled frame. Its original
    // floor spot must still be reserved throughout the fall and recovery.
    for (const w of state.workers)
      assert(w.visible && w.home && !w.walking && !w.visit, JSON.stringify(w));
  }
  await settle(team, 1); // A refresh must not replay entrances.
  for (const [from, to, visitor, adults] of [
    ["a", "b", "a", 2], ["left", "a", "left", 1],
    ["b", "left", "left", 1], ["right", "left", "right", 0],
  ]) {
    const rows = team.map(a => a.id === from ? {...a, talkingTo: to} : a);
    const state = await run(rows, 55);
    assert.equal(state.talking, adults);
    const guest = state.workers.find(w => w.id === visitor);
    assert(guest.visit && !guest.home && !guest.walking && !guest.onDesk);
    await settle(team, 65);
  }
  // A real click calls back a peer visit without clearing the invitation.
  const chat = team.map(a => a.id === "a" ? { ...a, talkingTo: "b" } : a);
  assert((await run(chat, 50)).workers.some(a => a.visit));
  await page.locator("#whistle").click();
  await settle(chat, 48);
  assert((await run(chat, 100)).workers.some(a => a.visit));
  await settle(team, 65);
  const idle = team.map(a => a.parentId != null ? { ...a, state: "idle" } : a);
  const wandering = await run(idle, 50);
  assert(wandering.workers.some(a => a.visit === "wander"));
  await page.setViewportSize({width:375, height:720});
  const whistle = page.getByRole("button", {name:/Whistle/});
  await whistle.click();
  await settle(idle, 72);
  await page.setViewportSize({width:720, height:520});
  await settle(team, 110);
  const breakTime = team.map(a => a.id === "b" ?
    { ...a, state:"idle", outing:{id:"coffee",kind:"snack"} } : a);
  assert((await run(breakTime, 55)).workers.some(a => a.visit === "break"));
  await whistle.click();
  await settle(breakTime, 1, true);
  await settle(team, 100);
  const parents = Array.from({ length: 6 }, (_, i) => ({
    ...manager, id: "manager" + i, project: i < 4 ? "Website" : "Mobile",
  }));
  const crew = parents.flatMap(p => Array.from({ length: 3 }, (_, i) => ({
    ...p, id: p.id + "-" + i, parentId: p.id,
  })));
  await settle([...parents, ...crew], 1500);
  await settle([...parents, ...crew.filter((_, i) => i % 3 !== 1)], 900);
  await settle([...parents, ...crew.reverse()], 1200);
  await settle([manager], 1800);
  const siblings = Array.from({ length: 12 }, (_, i) => ({
    ...manager, id: "helper-" + i, parentId: manager.id,
  }));
  for (const size of [2, 3, 6, 4, 1, 5, 8, 12, 3]) {
    const family = [manager, ...siblings.slice(0, size)];
    await settle(family, 650);
    const state = await run(family, 1);
    assert.equal(state.desks, 1);
    assert.equal(state.workers.length, size + 1);
    assert(state.workers.filter(w => w.id !== "a").every(w => w.scale === 0.52));
    assert.equal(state.workers.filter(w => w.laptop).length, Math.max(0, size - 2));
    const up = state.workers.filter(w => w.onDesk);
    assert(up.length > 0 && up.length <= 2 && up.every(w => w.bay === 0));
    assert.equal(new Set(up.map(w => w.slot)).size, up.length);
  }
  await settle([manager], 750);
  await run(team, 15);
  await settle([manager], 350);
  const reduced = await run(team, 1, true);
  assert(reduced.workers.every(w => w.visible && w.home && !w.walking));
  await settle(team, 1, true); // Arrival bookkeeping clears on the next frame.
  assert.deepEqual(errors, []);
  console.log("Refresh, visits, 24 workers, crowded desks, reorder, hatch interruption and reduced motion passed.");
} finally {
  await browser.close();
}
