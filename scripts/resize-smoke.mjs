// Hold the office between animation frames while the browser resizes.
// Inspect the composited image, since WebGL discards its drawing buffer.
import assert from "node:assert/strict";
import { resolve } from "node:path";
import { chromium } from "playwright";

const browser = await chromium.launch({ args: ["--enable-unsafe-swiftshader"] });
try {
  const page = await browser.newPage({ viewport: { width: 1000, height: 720 } });
  const errors = [];
  page.on("pageerror", error => errors.push(error));
  const origin = "https://resize.invalid";
  await page.route("**/*", route => {
    const url = new URL(route.request().url());
    const path = resolve("docs", url.pathname.slice(1));
    if (url.origin !== origin || !path.startsWith(resolve("docs") + "/")) return route.abort();
    return route.fulfill({ path });
  });
  await page.addInitScript(() => {
    localStorage.setItem("pipshift.onboarding.v1", "done");
    const queue = [];
    window.requestAnimationFrame = fn => queue.push(fn);
    window.advance = ms => queue.splice(0).forEach(fn => fn(ms));
  });
  await page.goto(origin + "/office.html");
  await page.addStyleTag({content: "body > :not(#world) { visibility: hidden !important }"});
  const frame = ms => page.evaluate(t => window.advance(t), ms);
  async function check(label) {
    const png = await page.screenshot();
    const fraction = await page.evaluate(async data => {
      const image = new Image();
      image.src = "data:image/png;base64," + data;
      await image.decode();
      const ctx = document.createElement("canvas").getContext("2d");
      ctx.drawImage(image, 0, 0, 100, 100);
      const pixels = ctx.getImageData(0, 0, 100, 100).data;
      let colored = 0;
      for (let i = 0; i < pixels.length; i += 4)
        if (pixels[i + 1] < 245) colored++;
      return colored / 10000;
    }, png.toString("base64"));
    console.log(label, fraction);
    assert(fraction > 0.05, label + " lost the office");
  }
  await frame(100);
  await check("first frame");
  let t = 100;
  for (const [width, height] of [[860, 720], [580, 460], [1200, 760]]) {
    await page.setViewportSize({width, height});
    await check("between frames at " + width);
    await frame(t += 100);
    await check("redrawn at " + width);
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
