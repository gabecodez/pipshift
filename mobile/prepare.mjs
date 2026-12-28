// The native projects are generated from the locked Capacitor templates.
// Run from npm so cap and the root project's web build share the same Node.
import { copyFile, mkdir, readFile, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";
import sharp from "sharp";

process.chdir(fileURLToPath(new URL(".", import.meta.url)));
const target = process.argv[2];
if (!["android", "ios", "web"].includes(target))
  throw new Error("Expected android, ios or web");
const { version } = JSON.parse(await readFile("package.json"));
await mkdir("www", { recursive: true });
for (const file of [
  "style.css",
  "logo.svg",
  "thought.svg",
  "thought-tail.svg",
  "pixelify-sans.woff2",
  "nunito.woff2",
  "pixelify-sans-LICENSE.txt",
  "nunito-LICENSE.txt",
  "three-LICENSE.txt",
]) {
  await copyFile("../docs/" + file, "www/" + file);
}
await copyFile("../LICENSE", "www/LICENSE.txt");
await copyFile("mobile.css", "www/mobile.css");
const html = (await readFile("../docs/office.html", "utf8"))
  .replace("initial-scale=1", "initial-scale=1,viewport-fit=cover")
  .replace("</head>", '<link rel="stylesheet" href="mobile.css" /></head>');
await writeFile("www/index.html", html);
await build({
  loader:{".svg":"dataurl",".wav":"base64"},
  entryPoints: ["app.js"],
  outfile: "www/club.js",
  bundle: true,
  minify: true,
  legalComments: "inline",
  define: { PIPSHIFT_MOBILE: "true" },
});
if (target === "web") process.exit(0);
function cap(...args) {
  execFileSync(
    process.execPath,
    ["node_modules/@capacitor/cli/bin/capacitor", ...args],
    { stdio: "inherit" },
  );
}
if (!existsSync(target))
  cap("add", target, ...(target === "ios" ? ["--packagemanager", "SPM"] : []));
else cap("sync", target);

// Render the same pixel logo at native resource sizes. The platform mask
// needs more breathing room on Android adaptive icons.
async function icon(file, size, scale) {
  const side = Math.round(scale * size);
  const image = await sharp("../docs/logo.svg")
    .resize(side, side, { kernel: "nearest" })
    .png()
    .toBuffer();
  await sharp({
    create: { width: size, height: size, channels: 3, background: "#fff8e8" },
  })
    .composite([{ input: image }])
    .removeAlpha()
    .png()
    .toFile(file);
}
async function patch(file, pattern, replacement) {
  const prev = await readFile(file, "utf8");
  if (!pattern.test(prev))
    throw new Error("Unexpected project template in " + file);
  await writeFile(file, prev.replace(pattern, replacement));
}

if (target === "android") {
  const res = "android/app/src/main/res";
  await patch(
    "android/app/build.gradle",
    /versionName "[^"]+"/,
    `versionName "${version}"`,
  );
  await patch(
    res + "/values/ic_launcher_background.xml",
    /#[a-fA-F0-9]{6}/,
    "#FFF8E8",
  );
  for (const [dpi, ratio] of Object.entries({
    mdpi: 1,
    hdpi: 1.5,
    xhdpi: 2,
    xxhdpi: 3,
    xxxhdpi: 4,
  })) {
    const path = res + "/mipmap-" + dpi + "/ic_launcher";
    await icon(path + ".png", 48 * ratio, 0.75);
    await copyFile(path + ".png", path + "_round.png");
    await icon(path + "_foreground.png", 108 * ratio, 0.55);
    for (const orientation of ["land", "port"])
      await icon(
        res + "/drawable-" + orientation + "-" + dpi + "/splash.png",
        480 * ratio,
        0.2,
      );
  }
  await icon(res + "/drawable/splash.png", 480, 0.2);
} else {
  const app = "ios/App/App";
  const assets = app + "/Assets.xcassets";
  await patch(
    app + ".xcodeproj/project.pbxproj",
    /MARKETING_VERSION = [^;]+;/g,
    `MARKETING_VERSION = ${version};`,
  );
  await icon(assets + "/AppIcon.appiconset/AppIcon-512@2x.png", 1024, 0.75);
  const splash = assets + "/Splash.imageset/splash-2732x2732";
  await icon(splash + ".png", 2732, 0.13);
  for (const suffix of ["-1", "-2"])
    await copyFile(splash + ".png", splash + suffix + ".png");
}
