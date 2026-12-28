import { readFile } from "node:fs/promises";

const read = (path) => readFile(path, "utf8");
export const books = [
  {id: "manual", title: "Office manual", color: "mint", look: "kitty",
   line: "Set up a local office, talk to a worker and follow a team through a handoff."},
  {id: "integrations", title: "Integration handbook", color: "lavender", look: "studio",
   line: "Build an adapter, publish snapshots, handle replies and test a remote feed."},
  {id: "brand", title: "Brand & design", color: "rose", look: "royal",
   line: "Use the mark, colors, type, controls and motion that give Pipshift its character."},
  {id: "architecture", title: "Inside Pipshift", color: "gold", look: "winter",
   line: "Trace one agent from a session event to a moving avatar. A guide for students and new contributors."},
];

const token = JSON.parse(await read("docs/brand/tokens.json"));
const colors = Object.entries(token.color);
const swatch = ([name, hex], n) => {
  const x = n % 4 * 170, y = Math.floor(n / 4) * 81;
  return `<g transform="translate(${x} ${y})"><rect x="1" y="1" width="156" height="31" fill="${hex}" stroke="#392e55" stroke-width="2"/><text y="51">${name}</text><text y="68">${hex}</text></g>`;
};
const palette = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 680 243" font-size="15" font-family="monospace" fill="#392e55">
${colors.map(swatch).join("\n")}
</svg>`;

// The original mark stays intact. The pixel lettering is drawn as filled
// paths so that the lockup also works in software without the web fonts.
const letters = [
  ["11110","10001","10001","11110","10000","10000","10000"],
  ["1","0","1","1","1","1","1"],
  ["00000","00000","11110","10001","10001","10001","11110","10000","10000"],
  ["00000","00000","01111","10000","01110","00001","11110"],
  ["10000","10000","11110","10001","10001","10001","10001"],
  ["1","0","1","1","1","1","1"],
  ["0011","0100","1111","0100","0100","0100","0100"],
  ["0000","0100","1111","0100","0100","0100","0011"],
];
let x = 38, path = "";
for (const glyph of letters) {
  glyph.forEach((line, y) => {
    for (const run of line.matchAll(/1+/g))
      path += `M${x + run.index * 3} ${5 + y * 3}h${run[0].length * 3}v3H${x + run.index * 3}z`;
  });
  x += (1 + glyph[0].length) * 3;
}
const mark = (await read("docs/logo.svg")).split("\n").slice(1).join("\n").split("</svg>")[0];
const lockup = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${x} 34" shape-rendering="crispEdges">
<title>Pipshift</title>
${mark}<path fill="${token.color.ink}" d="${path}"/>
</svg>`;

const vars = [...colors, ...token.space.map(n => ["space-" + n, n + "px"]),
  ...Object.entries(token.type).map(([key,n]) => [key, n + "px"]),
  ["edge",token.edge + "px"],["lift",token.lift + "px"]];
export const assets = {
  "brand/lockup.svg": lockup,
  "brand/palette.svg": palette,
  "brand/tokens.css": ":root {\n" + vars.map(([name,value]) => `  --ps-${name}: ${value};`).join("\n") + "\n}",
};

export const kit = '<a href="downloads/pipshift-brand-kit.zip" download>Download brand kit (ZIP)</a>';
export function library() {
  return `<div class="books" id="library">${books.map((b,i) => `
    <div style="--paper:var(--ps-${b.color})">
      <img src="pi-${b.look}.png" width="72" height="72" alt="">
      <a href="${b.id}.html">0${i+1} / ${b.title}</a>
      <p>${b.line}</p>
      <a href="downloads/pipshift-${b.id}.pdf" download aria-label="Download ${b.title} PDF">Download PDF ↓</a>
    </div>`).join("")}</div>
    <p>${kit} · <a href="#explore-the-office">Jump to the reference</a></p>`;
}

const rows = (items) => items.map(([title, text]) => `<div><strong>${title}</strong><span>${text}</span></div>`).join("");
const figures = {
  office: '<img class="office-art" src="office.png" alt="An isometric office with desks, a kitchen and robots fielding questions.">',
  states: rows([["Active","Awake at desk"],["Thinking","Hand at chin"],["Working","Facing screen"],["Help","Question"],["Idle","Blue Zs"],["Done","Waving"]]),
  hierarchy: '<div class="tree"><span>Manager · Codex</span><div><span>Baby Pi</span><span>Baby Pi</span></div></div>',
  flow: rows([["01 / Harness","Session events"],["02 / Bridge","Office snapshot"],["03 / Client","Interactive room"]]),
  looks: ["kitty","winter","studio","royal"].map((key, i) => `<div><img src="pi-${key}.png" alt=""><span>${["Overalls","Hoodie","Cardigan","Sailor"][i]}</span></div>`).join(""),
  rooms: ["studio","tea","arcade","seaside"].map((key, i) => `<div><img src="room-${key}.png" alt=""><span>${["Studio","Tea room","Arcade","Seaside"][i]}</span></div>`).join(""),
  lockup: '<img src="brand/lockup.svg" alt="Pipshift horizontal mark and wordmark">',
  palette: colors.map(([n,h]) => `<div><span style="background:${h}"></span><strong>${n}</strong><code>${h}</code></div>`).join(""),
  type: '<div>A harness for your harnesses.</div><p>Follow a session and review its latest result.</p><code>python3 bridge.py roster</code>',
  spacing: token.space.map(n=>`<div><span style="height:${n}px"></span>${n}</div>`).join(""),
  buttons: '<span>Open office</span><span>View docs</span><span>Sending…</span>',
  layouts: rows([["Wide","Pitch / Office"],["Narrow","Pitch then office"],["Reference","Topics / Article"]]),
  dialogue: '<span>Tests passed.</span><span>Checking links…</span><span>Which branch?</span>',
};
export async function bookSource(id) {
  return (await read("website/books/" + id + ".md")).replace(/\{\{(\w+)\}\}/g, (_,name) => {
    if (!Object.hasOwn(figures,name)) throw new Error("Unknown specimen " + name);
    return `<div class="plate ${name}">${figures[name]}</div>`;
  });
}
