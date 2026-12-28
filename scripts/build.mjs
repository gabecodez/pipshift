import { readFile } from "node:fs/promises";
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
