import { readFileSync, existsSync } from "node:fs";
import assert from "node:assert/strict";
import test from "node:test";

const read = (file) => readFileSync("docs/" + file, "utf8");
const home = read("index.html");

test("all public site links and deep links resolve under the project subpath", () => {
  for (const page of ["index.html", "guide.html", "brand.html", "integrations.html", "manual.html", "architecture.html", "privacy.html", "terms.html"]) {
    const html = read(page);
    assert.match(html, /Made by @gabecodez/);
    for (const [, ref] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
      if (/^https?:/.test(ref)) continue;
      const url = new URL(ref, "https://example.org/pipshift/" + page);
      assert.ok(url.pathname.startsWith("/pipshift/"), ref);
      const file = url.pathname.slice("/pipshift/".length) || "index.html";
      assert.ok(existsSync("docs/" + file), ref);
      if (url.hash && file !== "office/") {
        assert.ok(read(file).includes('id="' + url.hash.slice(1) + '"'), ref);
      }
    }
  }
});

test("the public guide includes the current process names", () => {
  const guide = read("guide.html");
  const registry = JSON.parse(readFileSync("src/harnesses.json", "utf8"));
  for (const [, , , aliases] of Object.values(registry)) {
    for (const alias of aliases) assert.ok(guide.includes("<code>" + alias + "</code>"), alias);
  }
});

test("the header has two destinations beside the brand and each demo has its own section", () => {
  const nav = home.match(/<nav[\s\S]+?<\/nav>/)[0];
  assert.deepEqual([...nav.matchAll(/href="(.*?)"/g)].map((m) => m[1]), [
    "./", "guide.html", "https://github.com/gabecodez/pipshift",
  ]);
  for (const [id, marker] of Object.entries({
    meet: "office/#talk",
    wardrobe: "office/#wardrobe-",
    rooms: "data-room=",
    setup: "data-build=",
  })) {
    const section = home.split('<section id="' + id + '"')[1].split("</section>")[0];
    assert.ok(section.includes(marker));
  }
});

test("the install command follows the download button outside the navbar", () => {
  const pitch = home.split('<div class="pitch">')[1].split('<div class="scene">')[0];
  assert.match(pitch, /primary-download[\s\S]*class="install"[\s\S]*data-copy/);
  assert.ok(!home.split("</header>")[0].includes('class="install"'));
});

test("each guide includes all chapters, figure slots are resolved and downloads are present", () => {
  for (const book of ["manual", "integrations", "brand", "architecture"]) {
    const html = read(book + ".html");
    const source = readFileSync("website/books/" + book + ".md", "utf8");
    assert.deepEqual([...html.matchAll(/<h2 id="[^"]+">([^<]+)<\/h2>/g)].map(m => m[1]),
      [...source.matchAll(/^## (.+)$/gm)].map(m => m[1]));
    assert.doesNotMatch(html, /\{\{\w+\}\}/);
    const path = "downloads/pipshift-" + book + ".pdf";
    assert.ok(html.includes(path) && read("guide.html").includes(path));
    assert.equal(readFileSync("docs/" + path).subarray(0,5).toString(), "%PDF-");
  }
});

test("the showcases have neutral labels and a compact installer", () => {
  assert.doesNotMatch(home.split('<section id="meet"')[1], /\bPi\b|✦/);
  assert.doesNotMatch(home, /Terminal install/);
  assert.match(home, /<summary><code>git clone [^<]+serve --launch<\/code><\/summary>/);
  assert.match(read("launch.css"), /\.install details:not\(\[open\]\) code\s*{[^}]+text-overflow: ellipsis/);
  assert.doesNotMatch(read("platform.mjs"), /install summary/);
  assert.doesNotMatch(read("preview.js"), /\bPi\b/);
});

test("the single-desk poster and public metadata point to the custom site", () => {
  assert.match(home, /rel="canonical" href="https:\/\/pipshift\.tech\/"/);
  assert.match(home, /property="og:url" content="https:\/\/pipshift\.tech\/"/);
  assert.match(home, /<div class="scene">\s*<img\s+src="cubicle\.png"/);
  assert.ok(existsSync("docs/cubicle.png"));
});

test("the wardrobe keeps the heart interaction a surprise", () => {
  assert.doesNotMatch(home + read("preview.js"), /tap (the agent )?to pet|pet-status/i);
  assert.match(read("preview.js"), /pet\.classList\.add\("happy"\)/);
});

test("the demo uses a directory URL and versioned assets under the project root", () => {
  const demo = read("office/index.html");
  assert.match(demo, /<base href="\.\.\/" \/>/);
  assert.match(demo, /src="club\.js\?v=[a-f0-9]{12}"/);
  assert.match(demo, /href="style\.css\?v=[a-f0-9]{12}"/);
  assert.doesNotMatch(home + read("preview.js"), /office\.html/);
  assert.match(read("preview.js"), /office\/\?preview/);
});
