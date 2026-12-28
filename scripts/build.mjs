import { createHash } from "node:crypto";
import { readFile, mkdir, writeFile } from "node:fs/promises";
import { build } from "esbuild";

// Pages and the loopback server both serve the checked-in bundle. Use the same
// build settings for publishing and for read-only verification in a checkout.
const check = process.argv.includes("--check");
const outfile = "docs/club.js";
const result = await build({
  loader:{".svg":"dataurl",".wav":"base64"},
  entryPoints: ["src/main.js"],
  define: { PIPSHIFT_MOBILE: "false" },
  bundle: true,
  minify: true,
  legalComments: "inline",
  outfile,
  write: !check,
});
if (check) {
  const checkedIn = await readFile(outfile).catch((error) => {
    if (error.code !== "ENOENT") throw error;
  });
  if (!checkedIn?.equals(result.outputFiles[0].contents)) {
    console.error("Missing or stale docs/club.js. Run npm run build.");
    process.exitCode = 1;
  } else {
    console.log("docs/club.js matches the source.");
  }
}

// Keep legacy desktop and loopback paths intact. GitHub Pages serves the
// canonical demo from a directory so local static servers work identically.
let office = await readFile("docs/office.html", "utf8");
for (const asset of ["style.css", "club.js"]) {
  const data = await readFile("docs/" + asset);
  const revision = createHash("sha256").update(data).digest("hex").slice(0, 12);
  const link = new RegExp('"' + asset.replace(".", "\\.") + '(?:[?]v=[a-f0-9]+)?"');
  if (!link.test(office)) throw Error("Missing office asset " + asset);
  office = office.replace(link, '"' + asset + '?v=' + revision + '"');
}
if (!check) await mkdir("docs/office", {recursive:true});
for (const [file, html] of [
  ["docs/office.html", office],
  ["docs/office/index.html", office.replace("<head>", '<head>\n    <base href="../" />')],
]) {
  if (check) {
    if (await readFile(file, "utf8") !== html) throw Error("Stale " + file);
  } else await writeFile(file, html);
}
