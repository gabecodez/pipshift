import harnesses from "./harnesses.json";
import codex from "../docs/marks/codex.svg";
import orca from "../docs/marks/orca.svg";
import pi from "../docs/marks/pi.svg";
import claude from "../docs/marks/claude.svg";
import opencode from "../docs/marks/opencode.svg";
import antigravity from "../docs/marks/antigravity.svg";
import gemini from "../docs/marks/gemini.svg";
import grok from "../docs/marks/grok-build.svg";
import cursor from "../docs/marks/cursor.svg";
import openclaw from "../docs/marks/openclaw.svg";
import copilot from "../docs/marks/copilot.svg";

const marks = new Map(
  Object.entries({
    codex,
    orca,
    pi,
    claude,
    claudecode: claude,
    opencode,
    opencode2: opencode,
    antigravity,
    gemini,
    geminicli: gemini,
    grok,
    grokbuild: grok,
    cursor,
    openclaw,
    copilot,
    githubcopilot: copilot,
  }),
);
function source(name) {
  const key = String(name)
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
  if (marks.has(key)) return marks.get(key);
  // Give third-party profiles a tiny two-color monogram matching their avatar.
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 16;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#352d52";
  ctx.fillRect(1, 0, 14, 16);
  ctx.fillRect(0, 1, 16, 14);
  ctx.fillStyle = harnesses[name]?.[0] || "#ffb79f";
  ctx.fillRect(2, 2, 12, 12);
  ctx.fillStyle = "#352d52";
  ctx.font = "bold 12px monospace";
  ctx.fillText((key[0] || "?").toUpperCase(), 4, 12);
  const url = canvas.toDataURL();
  marks.set(key, url);
  return url;
}
export function harnessIcon(name) {
  const img = document.createElement("img");
  img.className = "harness-mark";
  img.width = img.height = 24;
  img.alt = "";
  img.src = source(name);
  return img;
}

// Native selection keeps keyboard and mobile behavior. Browsers that support
// rich option content also draw the marks inside the popup.
export function markPicker(select, names) {
  select.classList.add("marked-picker");
  for (const [index, option] of Array.from(select.options).entries()) {
    const name = names?.[index] || option.value;
    option.prepend(harnessIcon(name));
  }
  const paint = () => {
    const img = select.selectedOptions[0]?.querySelector("img");
    select.style.backgroundImage = img
      ? 'url("' + img.src.replaceAll('"', "%22") + '")'
      : "none";
  };
  if (!select.dataset.marked) select.addEventListener("change", paint);
  select.dataset.marked = "true";
  paint();
}
