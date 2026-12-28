// Exercise the local Create dialog without launching or messaging providers.
import assert from "node:assert/strict";
import { resolve } from "node:path";
import { chromium } from "playwright";

const browser = await chromium.launch({ args: ["--enable-unsafe-swiftshader"] });
try {
  const page = await browser.newPage({ viewport: { width: 1180, height: 915 } });
  const base = "http://127.0.0.1:8765/";
  const errors = [], requests = [], submitted = [];
  page.on("pageerror", (error) => errors.push(error));
  const modes = { Codex: "cli", OpenCode: "chat", Pi: "chat", Test: "acp", Orca: "app", Windsurf: "app" };
  const modelSources = { Codex: "list", OpenCode: "list", Pi: "list", Test: "acp", Orca: "list" };
  let release;
  const delayed = new Promise((done) => { release = done; });
  await page.route("**/*", async (route) => {
    const request = route.request(), url = new URL(request.url());
    if (url.origin + "/" !== base) return route.abort();
    const reply = (json) => route.fulfill({ json });
    if (url.pathname === "/agents") return reply({ agents: [] });
    if (url.pathname === "/tools")
      return reply({ tools: Object.keys(modes), modes, modelSources });
    if (url.pathname === "/providers")
      return reply({ providers: { codex: "Codex", pi: "Pi" } });
    if (url.pathname === "/models") {
      const data = request.postDataJSON();
      requests.push(data);
      if (data.harness === "Pi") await delayed;
      return reply({ models: [(data.provider || data.harness) + "/example"] });
    }
    if (["/create", "/handoff"].includes(url.pathname)) {
      submitted.push(request.postDataJSON());
      return reply({ notice: "Test accepted" });
    }
    return route.fulfill({ path: resolve("docs", url.pathname.slice(1) || "office.html") });
  });
  await page.addInitScript(() => localStorage.setItem("pipshift.onboarding.v1", "done"));
  await page.goto(base);
  await page.waitForFunction(() => document.querySelector("#empty")?.hidden === false);
  const harness = page.locator("select[name=harness]");
  const model = page.locator("select[name=model]");
  async function submit() {
    await page.click("form.composer button.primary");
    await page.waitForSelector("dialog[open]", { state: "hidden" });
  }
  const choose = (name) => page.locator(`.avatar-grid button[value="${name}"]`).click();
  await page.click("#create");
  await page.waitForSelector(".avatar-grid canvas");
  assert.equal(requests.length, 0);
  assert(await page.locator("form.composer").isHidden());
  assert(await page.locator(".avatar-grid button:disabled").count() > 0);
  assert(await page.locator("dialog").evaluate(d => d.offsetHeight === innerHeight));
  await page.fill(".agent-gallery input", "codex");
  assert.equal(await page.locator(".avatar-grid button:visible").count(), 1);
  await choose("Codex");
  await model.selectOption("Codex/example");
  await page.fill("form.composer textarea", "Test draft");
  await page.click(".all-agents");
  await choose("Codex");
  assert.equal(await page.locator("form.composer textarea").inputValue(), "Test draft");
  assert.equal(await model.inputValue(), "Codex/example");
  await harness.selectOption("Pi");
  assert.equal(await model.inputValue(), "");
  await harness.selectOption("Test");
  release();
  assert(!requests.some((r) => r.harness === "Test"));
  await page.getByText("Load models", { exact: true }).click();
  await model.selectOption("Test/example");
  assert.equal(await model.locator("option").count(), 2);
  await submit();
  assert.equal(submitted[0].model, "Test/example");
  await page.click("#create");
  await choose("Orca");
  await model.selectOption("codex/example");
  await page.selectOption("select[name=provider]", "pi");
  assert.equal(await model.inputValue(), "");
  await model.selectOption("pi/example");
  await submit();
  assert.equal(submitted[1].provider, "pi");
  assert.equal(submitted[1].model, "pi/example");
  await page.setViewportSize({ width: 350, height: 620 });
  await page.click("#create");
  await choose("Windsurf");
  assert(await model.isHidden());
  await harness.selectOption("Codex");
  await model.selectOption({ label: "Enter model ID…" });
  await page.fill("[name=modelId]", "custom/model-v1");
  assert(await page.locator("dialog").evaluate((el) => el.scrollWidth <= el.clientWidth));
  await submit();
  assert.equal(submitted[2].model, "custom/model-v1");
  await page.click("#create");
  await choose("Codex");
  await model.waitFor();
  await submit();
  assert(!("model" in submitted[3]));
  await page.click("#create");
  await choose("OpenCode");
  const build = page.getByRole("button", { name: "Build project" });
  assert.equal(await build.getAttribute("aria-pressed"), "false");
  await build.click();
  assert(await page.locator("form.composer textarea").evaluate(el => el.required));
  await harness.selectOption("Pi");
  assert(await build.isHidden());
  await harness.selectOption("OpenCode");
  assert.equal(await build.getAttribute("aria-pressed"), "false");
  await build.click();
  await model.selectOption("OpenCode/example");
  await page.fill("[name=project]", "Recipes");
  await page.fill("form.composer textarea", "Build a recipe website. Delegate search to a helper.");
  await submit();
  assert.equal(submitted[4].build, true);
  assert.equal(submitted[4].model, "OpenCode/example");
  assert.equal(submitted[4].project, "Recipes");
  await page.click("#activity");
  assert(await page.locator(".activity-cards").isVisible());
  assert(await page.locator("#activity-drawer").evaluate(el => el.getBoundingClientRect().left < 20));
  await page.keyboard.press("Escape");
  assert(await page.locator("#activity-drawer").isHidden());
  assert.deepEqual(errors, []);
  console.log("Create model selection, stale responses, app handoff, mobile sizing and defaults passed.");
} finally {
  await browser.close();
}
