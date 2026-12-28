// Browser smoke test with a synthetic loopback office. No user sessions or prompts.
import { chromium } from "playwright";
import { resolve } from "node:path";
import assert from "node:assert/strict";

const browser = await chromium.launch({
  args: ["--enable-unsafe-swiftshader"],
});
try {
  const page = await browser.newPage({
    viewport: { width: 1000, height: 780 },
  });
  const errors = [],
    calls = [];
  const base = "https://preview.invalid/";
  const local = "http://127.0.0.1:8765/";
  const roster = [
    {
      id: "one",
      name: "Local desk",
      managed: true,
      state: "idle",
      task: "Review",
      progress: null,
      history: [],
    },
    {
      id: "two",
      name: "Reader",
      detected: true,
      state: "working",
      task: "Build",
      progress: 33,
      terminal: { input: "npm test", output: "Tests passed" },
    },
  ];
  page.setDefaultTimeout(10000);
  page.on("pageerror", (err) => errors.push(err.message));
  await page.route("**/*", async (route) => {
    const req = route.request(),
      url = new URL(req.url());
    if (![base, local].includes(url.origin + "/")) return route.abort();
    if (url.pathname === "/agents")
      return route.fulfill({ json: { agents: roster } });
    if (req.method() === "POST") {
      calls.push([url.pathname, req.postDataJSON()]);
      return route.fulfill({ json: { tools: ["OpenCode"] } });
    }
    const file = resolve("docs", url.pathname.slice(1) || "office.html");
    if (!file.startsWith(resolve("docs") + "/")) return route.abort();
    await route.fulfill({ path: file });
  });
  const button = (name) =>
    page.locator("dialog").getByRole("button", { name, exact: true });
  const click = (name) => button(name).click();
  const close = () => click("Close");
  const check = async () =>
    assert.ok(
      await page
        .locator("dialog")
        .evaluate((el) => el.scrollWidth <= el.clientWidth + 1),
    );
  const save = async (name) => {
    if (process.env.PREVIEW_DIR)
      await page.screenshot({
        path: resolve(process.env.PREVIEW_DIR, name + ".png"),
      });
  };
  const command = async (line) => {
    const input = page.getByLabel("Console command");
    await input.fill(line);
    await input.press("Enter");
  };
  await page.goto(base);
  await page.waitForSelector(".setup-tour");
  await check();
  await save("welcome");
  await click("Next");
  await page.click('[data-design="arcade"]');
  await page.waitForSelector('[data-design="arcade"][aria-pressed=true]');
  await save("room");
  await click("Next");
  await click("Enter office");
  await page.reload();
  await page.waitForSelector(".tag", { state: "attached" });
  assert.equal(await page.locator("dialog").isVisible(), false);
  await page.click("#settings");
  await click("Replay setup guide");
  await click("Skip");
  await page.click("#agents");
  await page.locator(".row").filter({ hasText: "Orca" }).first().click();
  await page.waitForSelector(".chat-log");
  await click("Terminal");
  await command("ask Hello");
  await page
    .locator(".agent-console")
    .getByText(/Hello! I’m/)
    .waitFor();
  await command("status");
  await page.getByLabel("Console command").press("ArrowUp");
  assert.equal(await page.getByLabel("Console command").inputValue(), "status");
  await check();
  await save("console");
  await click("Chat");
  await page.locator(".chat-log .mine").getByText("Hello").waitFor();
  await check();
  await save("chat");
  await click("Details");
  await page.locator(".pet-agent").waitFor();
  await close();
  await page.setViewportSize({ width: 320, height: 640 });
  await page.goto(local);
  await page
    .locator(".tour-note")
    .getByText(/OpenCode/)
    .waitFor();
  await check();
  await click("Next");
  await check();
  await click("Next");
  await check();
  await click("Enter office");
  await page.click("#agents");
  await page.locator(".row").filter({ hasText: "Reader" }).click();
  await page.getByText(/Read-only session/).waitFor();
  await click("Terminal");
  await command("ask Hello");
  await page
    .locator(".agent-console")
    .getByText("Read-only session.")
    .waitFor();
  await page
    .locator(".agent-console")
    .getByText(/Tests passed/)
    .waitFor();
  await check();
  await close();
  await page.click("#agents");
  await page.locator(".row").filter({ hasText: "Local desk" }).click();
  await click("Terminal");
  await check();
  await click("Open system terminal ↗");
  await page.waitForFunction(
    () => !document.querySelector("dialog .row").disabled,
  );
  assert.deepEqual(calls, [
    ["/tools", {}],
    ["/terminal", { id: "one" }],
  ]);
  await page.evaluate(() => localStorage.clear());
  await page.goto(base + "#talk");
  await page.waitForSelector(".chat-log");
  await check();
  assert.deepEqual(errors, []);
  console.log(
    "Setup, replay, room selection, chat, agent console, read-only desks, native terminal routing and deep links passed.",
  );
} finally {
  await browser.close();
}
