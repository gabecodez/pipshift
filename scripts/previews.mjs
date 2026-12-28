// Capture clean stills from the real office renderer without touching live data.
import { chromium } from "playwright";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import assert from "node:assert/strict";
import { designs } from "../src/interiors.mjs";

const base = "https://preview.invalid/";
const browser = await chromium.launch({ args: ["--enable-unsafe-swiftshader"] });
try {
  const page = await browser.newPage({viewport:{width:1120,height:860}});
  page.setDefaultTimeout(20000);
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.route("**/*", async route => {
    const url = new URL(route.request().url());
    if (url.origin + "/" !== base) return route.abort();
    const file = resolve("docs", url.pathname.slice(1) || "index.html");
    if (!file.startsWith(resolve("docs") + "/")) return route.abort();
    if (file.endsWith("index.html")) {
      // Keep the hero out of the viewport and render posters at an exact size.
      const html = await readFile(file, "utf8");
      const style = "<style>.hero,.strip,#harnesses,#meet{display:none}#rooms{display:block;width:1000px}.gallery{margin:0}</style>";
      return route.fulfill({contentType:"text/html",body:html.replace("</head>",style + "</head>")});
    }
    await route.fulfill({path:file}).catch(() => route.abort());
  });
  await page.goto(base);
  const spin = page.locator(".turntable.playing");
  await spin.waitFor();
  const shot = async target => target.screenshot({timeout:15000});
  const a = await shot(spin);
  await page.waitForTimeout(850);
  assert.ok(!a.equals(await shot(spin)), "Avatar should rotate");
  await page.click('[aria-label="Next outfit"]');
  await page.click(".toy .motion-toggle");
  assert.match(await page.locator(".dress").getAttribute("href"), /winter/);
  await page.locator("#rooms").scrollIntoViewIfNeeded();
  const room = page.locator(".room-stage.playing");
  await room.waitFor();
  const before = await shot(room);
  await page.waitForTimeout(1400);
  assert.ok(!before.equals(await shot(room)), "Room should be animated");
  await page.click(".gallery .motion-toggle");
  const frame = page.frames().find(f => f.url().endsWith("#rooms"));
  await frame.waitForFunction(() => document.body.classList.contains("still"));
  assert.equal(await frame.locator("header:visible, nav:visible, aside:visible, #labels:visible").count(), 0);
  const images = [];
  for (const id of Object.keys(designs)) {
    await page.click('[data-room="' + id + '"]');
    await page.waitForTimeout(450);
    const image = await shot(room);
    assert.ok(!images.some(old => old.equals(image)), "Expected distinct room " + id);
    images.push(image);
    if (process.argv.includes("--write")) {
      const { writeFile } = await import("node:fs/promises");
      await writeFile("docs/room-" + id + ".png", image);
    }
    console.log(id, image.length);
  }
  await page.emulateMedia({reducedMotion:"reduce"});
  await page.waitForFunction(() => !document.querySelector("iframe"));
  if (process.argv.includes("--write")) {
    await page.setViewportSize({ width: 1220, height: 880 });
    await page.setContent('<style>body{margin:0}iframe{border:0;display:block}</style><iframe width="1220" height="880" src="office.html?preview"></iframe>');
    const hero = page.frameLocator("iframe");
    await hero.locator(".preview .bubble.help").waitFor();
    await page.waitForTimeout(900);
    await page.screenshot({path:"docs/office.png"});
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
