import { readFileSync, existsSync } from "node:fs";
import assert from "node:assert/strict";
import test from "node:test";

const read = (file) => readFileSync("docs/" + file, "utf8");
const home = read("index.html");

test("all public site links and deep links resolve under the project subpath", () => {
  for (const page of ["index.html", "guide.html", "privacy.html", "terms.html"]) {
    const html = read(page);
    assert.match(html, /Made by @gabecodez/);
    for (const [, ref] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
      if (/^https?:/.test(ref)) continue;
      const url = new URL(ref, "https://example.org/pipshift/" + page);
      assert.ok(url.pathname.startsWith("/pipshift/"), ref);
      const file = url.pathname.slice("/pipshift/".length) || "index.html";
      assert.ok(existsSync("docs/" + file), ref);
      if (url.hash && file !== "office.html") {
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
    meet: "office.html#talk",
    wardrobe: "office.html#wardrobe-",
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
