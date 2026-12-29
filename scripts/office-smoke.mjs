// Exercise the real WebGL office against a synthetic release and roster.
import { chromium } from "playwright";
import assert from "node:assert/strict";
import { resolve } from "node:path";
const browser = await chromium.launch({
  args: ["--enable-unsafe-swiftshader"],
});
try {
  const page = await browser.newPage({
    viewport: { width: 1260, height: 820 },
  });
  page.setDefaultTimeout(15000);
  const errors = [];
  page.on("pageerror", (e) => {
    errors.push(e);
    console.log(e.message);
  });
  let latest = "v0.0.1",
    requests = 0;
  const team = ["Orca", "OpenCode", "Pi", "Claude Code"].map((name, i) => ({
    id: "desk-" + i,
    name,
    task: "Review",
    state: "working",
    progress: 20,
  }));
  const upgrades = {};
  const base = "http://127.0.0.1:8765/";
  await page.route("**/*", async (route) => {
    const req = route.request(),
      url = new URL(req.url());
    if (url.hostname === "api.github.com") {
      ++requests;
      assert(!req.headers().authorization && !req.headers().referer);
      return route.fulfill({
        json: { tag_name: latest, html_url: "https://example.invalid/" },
        headers: { "Access-Control-Allow-Origin": "*" },
      });
    }
    if (url.origin + "/" !== base) return route.abort();
    if (url.pathname === "/agents")
      return route.fulfill({ json: { agents: team, notes: [], upgrades } });
    if (url.pathname === "/actions") {
      const data = req.postDataJSON();
      if (data.action === "upgrades") {
        Object.assign(upgrades, data.upgrades);
        return route.fulfill({ json: { upgrades } });
      }
      assert.equal(data.venue, "a");
      for (const a of team)
        Object.assign(a, {
          venue: data.venue,
          meeting: "review",
          host: data.id,
        });
      return route.fulfill({ json: { action: "meet" } });
    }
    const path = resolve("docs", url.pathname.slice(1) || "office.html");
    if (!path.startsWith(resolve("docs") + "/")) return route.abort();
    return route.fulfill({ path });
  });
  await page.addInitScript(() =>
    localStorage.setItem("pipshift.onboarding.v1", "done"),
  );
  const shot = async (n) => {
    if (process.env.PREVIEW_DIR)
      await page.screenshot({
        path: resolve(process.env.PREVIEW_DIR, n + ".png"),
      });
  };
  const click = (name) =>
    page.locator("dialog").getByRole("button", { name }).click();
  const addRooms = async () => {
    await page.waitForSelector("#reception");
    await page.click("#design");
    assert.equal(await page.locator(".upgrades input:checked").count(), 4);
    await shot("office-upgrades");
    await page.check(".upgrades input[name=extraRooms]");
    await page.waitForSelector(".upgrades:enabled");
    await page.click("#close");
    await page.waitForSelector("#reception");
  };
  const only = process.env.OFFICE_TEST;
  if (!only || only === "report") {
    await page.goto(base + "?demo");
    await page.click("#settings");
    await click("Report a bug");
    const review = page.getByRole("button", { name: "Review on GitHub" });
    assert(await review.isDisabled());
    await page.getByLabel("Short summary").fill("Office flashes");
    const details = page.getByLabel("What went wrong?");
    await details.fill("🐛".repeat(200));
    assert(await review.isDisabled());
    await details.fill("Resize & zoom #1");
    // Intercept the draft locally. Never send a test report to GitHub.
    await page.evaluate(() => window.open = (...args) => window.draft = args);
    await review.click();
    const [href, target, options] = await page.evaluate(() => window.draft);
    const draft = new URL(href);
    assert.equal(draft.origin + draft.pathname, "https://github.com/gabecodez/pipshift/issues/new");
    assert.equal(draft.searchParams.get("title"), "[Bug] Office flashes");
    assert(draft.searchParams.get("body").startsWith("Resize & zoom #1\n\n### Environment\nPipshift "));
    assert.equal(target, "_blank");
    assert.equal(options, "noopener,noreferrer");
    await click("Back to settings");
    await page.click("#close");
  }
  if (only === "ack") {
    team[0].state = "done";
    team[0].output = "A long report with test results. ".repeat(100);
    await page.setViewportSize({ width: 320, height: 480 });
    await page.addInitScript(() =>
      Object.defineProperty(navigator, "userAgent", {
        value: navigator.userAgent + " PipshiftDesktop/1",
      }),
    );
    await page.goto(base);
    await page.waitForSelector(".tag", { state: "attached" });
    assert.equal(await page.getAttribute("#sound", "title"), "Mute sounds");
    await page.click("#settings");
    await page.uncheck("#audio");
    await page.reload();
    await page.waitForSelector(".tag", { state: "attached" });
    assert.equal(await page.getAttribute("#sound", "title"), "Enable sounds");
    await page
      .locator(".tag")
      .first()
      .evaluate((el) => el.click());
    const ack = page.getByRole("button", { name: "Acknowledge" });
    await page.waitForSelector("dialog.placed");
    await page.waitForTimeout(400);
    const fits = async () =>
      assert(
        await ack.evaluate((el) => {
          const r = el.getBoundingClientRect(),
            frame = el.closest("section").getBoundingClientRect();
          return (
            r.left >= Math.max(4, frame.left + 3) &&
            r.right <= Math.min(innerWidth - 4, frame.right - 3) &&
            r.top >= Math.max(0, frame.top) &&
            r.bottom <= Math.min(innerHeight - 7, frame.bottom - 5) &&
            el.scrollHeight <= el.clientHeight + 1 &&
            el.scrollWidth <= el.clientWidth + 1
          );
        }),
      );
    await shot("acknowledge");
    await fits();
    await click("Details");
    await shot("ack-detail");
    await fits();
    await ack.click();
    assert(!(await page.isVisible("dialog")));
  }
  if (!only || only === "monitor") {
    await page.addInitScript(() => {
      window.loops = [];
      const start = AudioBufferSourceNode.prototype.start;
      AudioBufferSourceNode.prototype.start = function (...args) {
        if (this.loop && this.buffer.duration === 8) {
          const event = {
            duration: this.buffer.duration,
            rate: this.playbackRate.value,
            ended: false,
          };
          this.onended = () => (event.ended = true);
          window.loops.push(event);
        }
        return start.apply(this, args);
      };
    });
    await page.goto(base + "?demo");
    assert.equal(await page.getAttribute("#sound", "title"), "Enable sounds");
    await page.click("#sound");
    await page.waitForFunction(() => window.loops.length > 0);
    await page.waitForTimeout(1800);
    await shot("starter-office");
    // The computer in the front right bay is occupied by Claude Code.
    await page.mouse.click(355, 417);
    await page.waitForSelector(".desk-files");
    assert.equal(await page.locator("dialog h2").textContent(), "Claude Code");
    assert(await page.isHidden(".bubble-tails"));
    await shot("monitor");
    await page.click("#close");
    await page.click("#plus");
    await page.click("#plus");
    await shot("wall-logos");
    assert.deepEqual(await page.evaluate(() => window.loops), [
      { duration: 8, rate: Math.fround(2 ** (-2 / 12)), ended: false },
    ]);
    await page.click("#sound");
    await page.waitForFunction(() => window.loops[0].ended);
  }
  if (!only || only === "demo") {
    await page.goto(base + "?demo");
    await page.waitForTimeout(900);
    await shot("starter-office");
    await page
      .locator(".tag")
      .first()
      .evaluate((el) => el.click());
    await page.waitForSelector("dialog.dialogue.placed");
    await page.waitForTimeout(350);
    await shot("robot-talk");
    assert(await page.isHidden(".bubble-tails"));
    assert(await page.isHidden(".bubble.help"));
    await page.click("#close");
    await page.waitForSelector(".bubble-tails path");
    assert(await page.isVisible(".bubble.help"));
    await page.click("#agents");
    const siblings = page.locator(".row").filter({ hasText: "Baby Orca" });
    assert.equal(await siblings.count(), 2);
    assert.deepEqual(await siblings.locator(".agent-task").allTextContents(), [
      "Check the mobile layout",
      "Review colors",
    ]);
    await page.click("#close");
    await addRooms();
    await page.reload();
    await page.waitForSelector("#reception");
    await shot("office07");
    await page.click("#reception");
    await page.getByText(/1 waiting for help/).waitFor();
    await shot("lobby07");
    await page.click("#close");
    latest = "v9.0.0";
    await page.click("#settings");
    await click("Check for updates");
    await click("Remind me later");
    await page.reload();
    await page.waitForTimeout(700);
    assert(await page.isHidden("#releaseNotice"));
    latest = "v9.0.1";
    await page.reload();
    await page.waitForSelector("#releaseNotice a");
    assert.equal(
      await page.getAttribute("#releaseNotice a", "href"),
      "https://github.com/gabecodez/pipshift/releases/latest",
    );
    await shot("updates07");
    await page.getByText("Skip this version").click();
    await page.reload();
    await page.waitForTimeout(700);
    assert(await page.isHidden("#releaseNotice"));
    await page.click("#settings");
    await page.getByLabel("Check for updates automatically").uncheck();
  }
  if (!only || only === "booking" || only === "projects") {
    const before = requests;
    await page.goto(base);
    await page.getByText("Local office").waitFor();
    if (!only) assert.equal(requests, before);
    await addRooms();
    if (only === "projects") {
      await page.click("#settings");
      await page.getByLabel("Reduce motion").check();
      await page.click("#close");
    }
    if (only !== "projects") {
      await page.click("#reception");
      await click("Meetings");
      await click(/Conference A/);
      await page.getByLabel("Pi", { exact: true }).check();
      await page.getByLabel("Claude Code", { exact: true }).check();
      await click("Start meeting");
      await page.waitForSelector("dialog", { state: "hidden" });
      await page.click("#settings");
      await page.getByLabel("Reduce motion").check();
      await page.click("#close");
      await page.waitForTimeout(750);
      await shot("meeting07");
      await page.click("#reception");
      await click("Meetings");
      await click(/Conference A/);
      await page.getByText(/Meeting in progress/).waitFor();
      await page.setViewportSize({ width: 375, height: 720 });
      assert(
        await page
          .locator("dialog")
          .evaluate((el) => el.scrollWidth <= el.clientWidth + 1),
      );
      await page.click("#close");
    }
  }
  if (!only || only === "projects") {
    await page.setViewportSize({ width: 1330, height: 840 });
    team.push(
      ...["Codex", "Goose"].map((name, i) => ({
        ...team[0],
        name,
        id: "desk-" + (i + 4),
      })),
    );
    const names = ["Website", "API", "Desktop"];
    for (const [i, a] of team.entries()) {
      delete a.venue;
      delete a.meeting;
      delete a.host;
      a.project = names[i % 3];
      a.task = [
        "Build the header",
        "Run route tests",
        "Review packaging",
        "Check mobile layout",
        "Check error responses",
        "Test startup",
      ][i];
    }
    await page.waitForFunction(
      () => document.querySelector("#agents strong").textContent === "6",
    );
    await page.waitForTimeout(800);
    await shot("project-office");
    await page.click("#design");
    for (const key of ["extraRooms"]) {
      await page
        .locator('.upgrades input[name="' + key + '"]')
        .evaluate((input) => input.click());
      await page.waitForSelector(".upgrades:enabled");
    }
    await page.click("#close");
    await page.waitForTimeout(400);
    await shot("project-walls");
    assert.equal(await page.locator(".desk-status").count(), 0);
    assert.equal(await page.locator("#labels .tag").count(), 6);
    for (const a of team)
      assert(!(await page.locator("#labels").textContent()).includes(a.task));
    await page.setViewportSize({ width: 375, height: 720 });
    await page.waitForTimeout(400);
    await shot("phone-walls");
    await page.click("#agents");
    const faces = page.locator(".agent-finder .row canvas");
    assert.equal(await faces.count(), team.length);
    await faces.last().click();
    await page.waitForFunction(() => {
      const tag = document.querySelectorAll("#labels .tag")[5];
      return Math.abs(parseFloat(tag.style.left) - innerWidth / 2) < 2;
    });
    await shot("phone-follow");
    await page.click("#turnLeft");
    await page.waitForTimeout(600);
    await page.keyboard.press("ArrowRight");
    await page.waitForTimeout(600);
    const followedX = await page.locator("#labels .tag").nth(5).evaluate(el => parseFloat(el.style.left));
    assert(Math.abs(followedX - 187.5) < 3);
    await page.click("#cinema");
    assert.equal(await page.getAttribute("#cinema", "aria-pressed"), "true");
    await page.keyboard.press("Escape");
    assert.equal(await page.getAttribute("#cinema", "aria-pressed"), "false");
    await page.click("#fit");
    await page.setViewportSize({ width: 1330, height: 840 });
    await addRooms();
    team[0].state = "idle";
    team[0].outing = { kind: "gym", id: "set-1" };
    team[1].state = "thinking";
    await page.waitForFunction(() =>
      document.querySelector(
        '.tag[aria-label*="OpenCode, thinking"],.tag[aria-label*="OpenCode · thinking"]',
      ),
    );
    await page.waitForTimeout(500);
    await shot("gym-break");
    delete team[0].outing;
    team[0].state = "working";
    team[1].state = "working";
    await page.click("#agents");
    assert.deepEqual(
      await page.locator(".project-heading span").allTextContents(),
      names,
    );
    assert.deepEqual(
      await page.locator(".agent-task").allTextContents(),
      [0, 3, 1, 4, 2, 5].map((i) => team[i].task),
    );
    await shot("agent-directory");
    await page.locator(".project-heading").last().click();
    await page.waitForTimeout(650);
    await shot("project-focus");
    await page.click("#fit");
    await page.click("#reception");
    await click("Meetings");
    await click(/Conference C/);
    assert.deepEqual(
      await page
        .locator(".invite input:checked")
        .evaluateAll((els) => els.map((e) => e.value)),
      ["desk-2", "desk-5"],
    );
  }
  assert.deepEqual(errors, []);
  console.log(
    "Office booking, secretary, release prompts, settings and mobile layout passed.",
  );
} finally {
  await browser.close();
}
