// Browser smoke test with a synthetic loopback office. No user sessions or prompts.
import { readFileSync } from "node:fs";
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
  let offline = false;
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
    if (url.pathname === "/agents" && offline)
      return route.fulfill({ status: 401, json: {} });
    if (url.pathname === "/files")
      return route.fulfill({
        json: req.postDataJSON().name
          ? { text: "<script>plain text</script>" }
          : { files: [{ name: "result.md" }] },
      });
    if (url.pathname === "/agents")
      return route.fulfill({ json: { agents: roster } });
    if (req.method() === "POST") {
      calls.push([url.pathname, req.postDataJSON()]);
      if (url.pathname === "/providers")
        return route.fulfill({ json: { providers: { codex: "Codex" } } });
      if (url.pathname === "/handoff")
        return route.fulfill({ json: { notice: "Agent opened in Orca" } });
      return route.fulfill({
        json: {
          tools: ["OpenCode", "Codex", "Grok", "Orca", "Windsurf"],
          modes: {
            OpenCode: "chat",
            Codex: "cli",
            Grok: "acp",
            Orca: "app",
            Windsurf: "app",
          },
        },
      });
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
  assert(
    await page
      .locator(".setup-tour")
      .evaluate(
        (el) =>
          el.offsetWidth === innerWidth && el.offsetHeight === innerHeight,
      ),
  );
  await page.locator(".guide-line").getByText("Pippy", { exact: true }).waitFor();
  assert(await button("Skip").isVisible());
  await save("welcome");
  await click("Next");
  await page.click('[data-design="arcade"]');
  await page.waitForSelector('[data-design="arcade"][aria-pressed=true]');
  assert(await button("Skip").isVisible());
  await save("room");
  await click("Next");
  assert(await button("Skip").isVisible());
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
  await page
    .locator(".chat-form input[type=file]")
    .setInputFiles({
      name: "review.txt",
      mimeType: "text/plain",
      buffer: Buffer.from("Check headings"),
    });
  await page.waitForFunction(() =>
    document
      .querySelector(".chat-form textarea")
      .value.includes("Check headings"),
  );
  await click("Files");
  await click("task.md");
  await save("work");
  await click("Health");
  await page.getByText(/tokens left/).waitFor();
  await save("health");
  await click("Chat");
  assert.match(
    await page.locator(".chat-form textarea").inputValue(),
    /Check headings/,
  );
  await click("Details");
  await page.locator(".pet-agent").waitFor();
  await close();
  await page.click("#create");
  const catalog = JSON.parse(readFileSync("src/harnesses.json", "utf8"));
  const picker = page.locator('select[name="harness"]');
  assert.deepEqual(
    await picker
      .locator("option")
      .evaluateAll((rows) => rows.map((o) => o.value)),
    Object.keys(catalog),
  );
  await page.locator('.avatar-grid button[value="Codex"]').click();
  assert(
    await picker.evaluate((el) => el.style.backgroundImage.includes("svg")),
  );
  await save("picker");
  await click("Start demo harness");
  await page.click("#agents");
  await page.locator(".row").filter({ hasText: "Codex" }).first().waitFor();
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
  await click("Chat · Reader");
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
  await click("Chat · Local desk");
  await click("Files");
  await click("result.md");
  await page.getByText("<script>plain text</script>").waitFor();
  await check();
  await click("Health");
  offline = true;
  await click("Check connection");
  await page.getByText(/Check your token/).waitFor();
  await check();
  offline = false;
  await click("Check connection");
  await page.getByText(/The bridge can see/).waitFor();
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
  await close();
  await page.click("#create");
  await page.locator('.avatar-grid button[value="Windsurf"]').click();
  await button("Open in Windsurf ↗").waitFor();
  await check();
  await picker.selectOption("Orca");
  await page.locator("select[name=provider]").selectOption("codex");
  assert.equal(
    await page.locator(".composer .context-choice:visible").count(),
    0,
  );
  await check();
  await click("Start in Orca ↗");
  await page.waitForSelector("dialog", { state: "hidden" });
  assert.deepEqual(calls.at(-1), [
    "/handoff",
    { harness: "Orca", provider: "codex", prompt: "" },
  ]);
  await page.click("#create");
  await page.locator('.avatar-grid button[value="Grok"]').click();
  await page
    .locator(".composer small")
    .filter({ hasText: "ACP chat" })
    .waitFor();
  await check();
  await picker.selectOption("Codex");
  assert(
    await picker.evaluate((el) => el.style.backgroundImage.includes("svg")),
  );
  await save("picker");
  await page.locator(".composer textarea").fill("hello");
  await page.locator('input[name="project"]').fill("API");
  await click("Start harness");
  await page.waitForSelector("dialog", { state: "hidden" });
  assert.equal(calls.at(-1)[0], "/create");
  assert.equal(calls.at(-1)[1].harness, "Codex");
  assert.equal(calls.at(-1)[1].project, "API");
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
