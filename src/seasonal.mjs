import {
  group,
  box,
  orb,
  cyl,
  batch,
  lit,
  ink,
  paper,
  gold,
  rose,
} from "./geometry.mjs";
import { holidays } from "./holidays.mjs";

// Original still pixel portraits. One box per horizontal run, batched by
// colour, like the charts in the meeting rooms.
const king = [
  "......kkkkkkk.......",
  ".....kkkkkkkkkk.....",
  "....kkksbbbbskkk....",
  "....kkblllllbskk....",
  "....kbllllllbbsk....",
  "....kbbbbbbbbbsks...",
  "...sbskkkbbkkkssb...",
  "...bbbwkkblwkkbsb...",
  "...sbblbbblbbbbss...",
  "....sbblbblbsbbs....",
  ".....bbbsbbssbs.....",
  ".....bbskkkkksb.....",
  ".....sbbrrrrbbs.....",
  "......sbbllbbs......",
  ".....kwsssssswk.....",
  "...kkkwwsbbwwwkkk...",
  ".kkgkkkwwggwwkkkgkk.",
  "kkkggkkkwrrwkkkggkkk",
  "kkkkggkkwrrwkkggkkkk",
  "kkkkkggkkrrkkggkwwwk",
  "kkkkkkggkrrkggkkkkkk",
];
const luther = [
  "......kkkkkkk.......",
  "...kkkgggggggkkk....",
  "..kkggkkkkkkkggkk...",
  ".kkgkkkkkkkkkkkkkk..",
  "..kkkkkkkkkkkkkkk...",
  "....kbllllllbbkk....",
  "....blllllllbbsks...",
  "....skkbllskksbkb...",
  "....bwkblbwkkbbss...",
  "....bblbllbblbbbs...",
  "....llbsbbblllbb....",
  "....blbbbsbblbbb....",
  "....bbsrrrsbbbbs....",
  ".....bblbllbbbs.....",
  "....kkbbllbbbskk....",
  "...kkksbbbbsskkkk...",
  "..kkgkwwssswwwkgkk..",
  ".kkkgkkwwwwwwkkgkkk.",
  "kkkkggkkwwwwkkggkkkk",
  "kkkkkggkkwwkkggkkkkk",
  "kkkkkkggkkkkggkkkkkk",
];

function portrait(p, isKing) {
  const colors = {
    k: 0x26233c,
    g: 0x48425d,
    w: paper,
    r: 0x953e44,
    s: isKing ? 0x613738 : 0x995436,
    b: isKing ? 0xa55a39 : 0xefaa74,
    l: isKing ? 0xdc8950 : 0xffdc9f,
  };
  box(p, ink, 0, 0, 0, 2.48, 2.65, 0.18);
  box(p, gold, 0, 0, 0.1, 2.34, 2.51, 0.08);
  box(p, isKing ? 0x98dacc : 0x679c9d, 0, 0, 0.16, 2.16, 2.31, 0.05);
  (isKing ? king : luther).forEach((line, row) => {
    for (let i = 0; i < line.length; ) {
      let end = i + 1;
      while (line[end] === line[i]) end++;
      if (line[i] !== ".")
        box(
          p,
          colors[line[i]],
          ((i + end) / 2 - 10) * 0.105,
          (10 - row) * 0.105 - 0.05,
          0.2,
          (end - i) * 0.105,
          0.105,
          0.04,
        );
      i = end;
    }
  });
}

function flag(p) {
  box(p, ink, 0, 0, 0, 2.97, 1.66, 0.11);
  for (let i = 0; i < 13; i++)
    box(
      p,
      i % 2 ? paper : 0xbf3548,
      0,
      (6 - i) * 0.115,
      0.08,
      2.84,
      0.115,
      0.04,
    );
  box(p, 0x30356b, -0.85, 0.345, 0.12, 1.14, 0.805, 0.05);
  for (let row = 0; row < 9; row++)
    for (let col = 0; col < 6 - (row % 2); col++)
      box(
        p,
        paper,
        -1.32 + (col + (row % 2) / 2) * 0.188,
        0.68 - row * 0.084,
        0.15,
        0.055,
        0.055,
        0.025,
      );
}

function hanukkiah(p) {
  const flames = [];
  box(p, 0x354378, 0, 0, 0, 2.78, 2.36, 0.08);
  box(p, gold, 0, -0.91, 0.35, 1.14, 0.14, 0.38);
  box(p, gold, 0, -0.23, 0.35, 0.12, 1.3, 0.12);
  for (let i = -4; i <= 4; i++) {
    const x = i * 0.294,
      y = i ? 0.16 : 0.43;
    if (i) {
      const drop = Math.abs(i) * 0.155;
      box(p, gold, x / 2, y - drop, 0.35, Math.abs(x), 0.08, 0.08);
      box(p, gold, x, y - drop / 2, 0.35, 0.08, drop + 0.08, 0.08);
    }
    cyl(p, gold, x, y, 0.35, 0.115, 0.1);
    cyl(p, paper, x, y + 0.19, 0.35, 0.064, 0.36);
    const flame = orb(p, lit(0xffc337), x, y + 0.51, 0.35, 0.088, 0.155);
    flame.userData.personal = true;
    flames.push(flame);
  }
  return (n) =>
    flames.forEach((flame, i) => {
      flame.visible = i === 4 || (i < 4 ? 8 - i : 9 - i) <= n;
    });
}

function easter(p) {
  box(p, 0x834332, 0, 0.34, 0.1, 0.25, 1.84, 0.15);
  box(p, 0x834332, 0, 0.65, 0.1, 1.23, 0.25, 0.15);
  [rose, 0x92cef4, gold, 0x9add9d, 0xbc89ff].forEach((color, i) => {
    const egg = group(p, (i - 2) * 0.51, -0.66, 0.38);
    egg.rotation.z = (i % 2 ? 1 : -1) * 0.22;
    orb(egg, color, 0, 0, 0, 0.237, 0.325);
    cyl(egg, paper, 0, 0, 0, 0.243, 0.105);
  });
}

function shamrock(p) {
  box(p, 0x207353, 0, -0.21, 0.18, 0.14, 1.24, 0.11).rotation.z = 0.21;
  for (const turn of [-1.38, 0, 1.38]) {
    const leaf = group(p, 0, 0.28, 0.2);
    leaf.rotation.z = turn;
    for (const side of [-1, 1])
      orb(
        leaf,
        side < 0 ? 0x26864f : 0x43bc67,
        side * 0.17,
        0.49,
        0,
        0.28,
        0.48,
      ).rotation.z = -side * 0.46;
  }
  orb(p, ink, 0, -0.73, 0.42, 0.55, 0.32);
  cyl(p, ink, 0, -0.52, 0.42, 0.58, 0.14);
  for (let i = 0; i < 9; i++)
    cyl(
      p,
      gold,
      ((i % 3) - 1) * 0.29,
      -0.4 + 0.069 * Math.floor(i / 3),
      0.47 + Math.sin(i) * 0.11,
      0.16,
      0.075,
    );
}

function christmas(p) {
  const tree = group(p, -6.58, 0, 6.3);
  cyl(tree, 0xa85845, 0, 0.35, 0, 0.39, 0.7);
  for (let tier = 0; tier < 3; tier++) {
    const y = 0.58 + tier * 0.83,
      radius = 1.02 - tier * 0.19;
    for (let i = 0; i < 5; i++)
      cyl(
        tree,
        [0x216256, 0x208763, 0x32ad70][tier],
        0,
        y + i * 0.24,
        0,
        radius * (1 - i * 0.18),
        0.27,
      );
    for (let j = 0; j < 8; j++) {
      const angle = (j * Math.PI) / 4 + tier * 0.36;
      orb(
        tree,
        [gold, rose, paper, 0x63b5ff][j % 4],
        radius * Math.cos(angle),
        y + 0.07,
        radius * Math.sin(angle),
        0.123,
        0.123,
      );
    }
  }
  const star = group(tree, 0, 3.57, 0);
  star.rotation.y = 0.64;
  for (const side of [0, 1])
    box(star, gold, 0, 0, 0, side ? 0.8 : 0.23, side ? 0.23 : 0.85, 0.18);
  box(star, gold, 0, 0, 0, 0.48, 0.48, 0.19);
  for (const side of [-1, 1]) {
    const parcel = group(tree, 0.54 * side, 0.25, 0.86);
    box(parcel, side < 0 ? rose : 0x699be4, 0, 0, 0, 0.69, 0.5, 0.58);
    box(parcel, gold, 0, 0, 0, 0.11, 0.53, 0.6);
    box(parcel, gold, 0, 0, 0, 0.7, 0.53, 0.1);
  }
  const garland = group(p);
  garland.userData.wallSide = "west";
  const bulbs = [0xf74761, gold, 0x37c28c, 0x8bc7ff].map(lit);
  for (let i = 0; i < 28; i++) {
    const y = 4.45 - 0.27 * Math.sin(((i % 9) * Math.PI) / 9);
    box(garland, 0x225b4b, -7.07, y, -4.9 + i * 0.61, 0.14, 0.14, 0.65);
    orb(garland, bulbs[i % 4], -7.01, y - 0.17, -4.9 + i * 0.61, 0.1, 0.16);
  }
}

const art = {
  king: (p) => portrait(p, true),
  luther: (p) => portrait(p, false),
  flag,
  shamrock,
  easter,
  hanukkah: hanukkiah,
};

// Shelves and the corner plant are independent so December holidays can
// overlap. Only build a display the first time its date is reached.
export function seasonal(scene, shelves, plant, finish) {
  const cache = new Map();
  let last, tree;
  return (date) => {
    const key =
      date.getFullYear() * 10000 +
      date.getMonth() * 100 +
      date.getDate() * 2 +
      Number(date.getHours() >= 18);
    if (last === key) return false;
    last = key;
    const { christmas: winter, wall, lights } = holidays(date);
    if (winter && !tree) {
      tree = group(scene);
      christmas(tree);
      batch(tree);
    }
    if (tree) tree.visible = winter;
    plant.visible = !winter;
    shelves.visible = !wall;
    if (wall && !cache.has(wall)) {
      const display = group(scene, 6.07, 2.89, -5.43);
      if (["shamrock", "hanukkah", "easter"].includes(wall))
        box(display, finish.wood, 0, -1.09, 0.35, 2.72, 0.15, 0.82);
      const update = art[wall](display);
      display.userData.wallSide = "north";
      batch(display);
      cache.set(wall, { display, update });
    }
    for (const [id, { display, update }] of cache) {
      display.visible = id === wall;
      if (display.visible) update?.(lights);
    }
    return true;
  };
}
