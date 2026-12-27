// Each finish gets its own material. Desk decorations, workers and props may
// share the very same colors, but they should never change with the building.
export const designs = {
  studio: {
    name: "Studio",
    wall: 0xffe6b7,
    panel: 0xef9587,
    seam: 0xd57b75,
    post: 0xd98178,
    trim: 0xc76d6b,
    cap: 0xffae98,
    sill: 0xffce91,
    blind: 0xffab81,
    frame: 0xfff6d9,
    wood: 0xc17858,
    top: 0xffce91,
    counter: 0xffbe87,
    base: 0x874b6d,
    edge: 0xdf7991,
    lip: 0xffb5ab,
    tile: 0xffedce,
    check: 0xa5e4d5,
    cabinet: 0x67cbb4,
    accent: 0xffa5a7,
  },
  tea: {
    name: "Tea room",
    wall: 0xe7eabb,
    panel: 0x98ad7b,
    seam: 0x7c9765,
    post: 0x8c5b46,
    trim: 0x724339,
    cap: 0x729473,
    sill: 0xa36b46,
    blind: 0x82503a,
    frame: 0x996446,
    wood: 0x794533,
    top: 0xe2a165,
    counter: 0xc58b52,
    base: 0x503d41,
    edge: 0x906448,
    lip: 0x87ac82,
    tile: 0xf4dca3,
    check: 0xb4ce89,
    cabinet: 0x94b570,
    accent: 0xffbe8a,
  },
  arcade: {
    name: "Arcade",
    wall: 0x474080,
    panel: 0x383363,
    seam: 0x524493,
    post: 0x282456,
    trim: 0x242048,
    cap: 0xaa77ff,
    sill: 0x32d7ec,
    blind: 0xf763b7,
    frame: 0x6655bb,
    wood: 0x463875,
    top: 0x9688e4,
    counter: 0x6451b4,
    base: 0x23204b,
    edge: 0x6451b4,
    lip: 0x57ecfa,
    tile: 0x7662bd,
    check: 0x53489c,
    cabinet: 0x55c5da,
    accent: 0xf677d6,
  },
  seaside: {
    name: "Seaside",
    wall: 0xbbeaf6,
    panel: 0x4baed3,
    seam: 0x3a8dc7,
    post: 0xf8faf4,
    trim: 0x37649b,
    cap: 0x61cce2,
    sill: 0xfff6d9,
    blind: 0xfffcf4,
    frame: 0xfffcf4,
    wood: 0x5685ae,
    top: 0xffe4b6,
    counter: 0x80cce0,
    base: 0x2f4779,
    edge: 0x4f95c4,
    lip: 0xf8fff8,
    tile: 0xfffcf4,
    check: 0x91c2ef,
    cabinet: 0x83c7fb,
    accent: 0xff8b70,
  },
};

const key = "pipshift.design";
export function savedDesign() {
  try {
    const id = localStorage.getItem(key);
    if (Object.hasOwn(designs, id)) return id;
  } catch {}
  return "studio";
}
export function saveDesign(id) {
  try {
    localStorage.setItem(key, id);
    return true;
  } catch {
    return false;
  }
}

// Make the extra pieces only when a style is first seen. Each section owns
// its pieces so hiding an unused row also hides its flooring and decorations.
export function interiors({ mat, group, box, cyl, batch }) {
  let current = "studio";
  const finishes = {};
  for (const [slot, color] of Object.entries(designs[current]))
    if (slot !== "name") finishes[slot] = mat(color).clone();

  const sections = [];
  function decorate(parent, build) {
    const cache = new Map();
    function show(id) {
      if (id !== "studio" && !cache.has(id)) {
        const pieces = group(parent);
        build(pieces, id);
        batch(pieces);
        cache.set(id, pieces);
      }
      for (const [name, pieces] of cache) pieces.visible = id === name;
    }
    sections.push(show);
    show(current);
  }
  function select(id) {
    if (!Object.hasOwn(designs, id) || id === current) return;
    current = id;
    for (const [slot, material] of Object.entries(finishes))
      material.color.set(designs[id][slot]);
    for (const show of sections) show(id);
  }

  // The new surfaces sit just above the boards and below the contact shadows.
  function floor(parent, center, depth, rows) {
    decorate(parent, (p, id) => {
      const tile = (color, x, z, w, d) =>
        box(p, color, x, 0.003, center + z, w, 0.005, d);
      if (id === "tea") {
        tile(0x62866a, 0, 0, 15.3, depth);
        for (let j = 0; j < rows * 3; j++)
          for (let i = 0; i < 4; i++)
            tile(
              (i + j) % 2 ? 0xd1d795 : 0xdedfa2,
              (i - 1.5) * 3.825,
              ((j + 0.5) * depth) / (rows * 3) - depth / 2,
              3.71,
              depth / (rows * 3) - 0.045,
            ).position.y += 0.002;
      } else if (id === "arcade") {
        for (let j = 0; j < rows * 6; j++)
          for (let i = 0; i < 16; i++)
            tile(
              (i + j) % 2 ? 0x403774 : 0x514784,
              ((i - 7.5) * 15.3) / 16,
              ((j + 0.5) * depth) / (rows * 6) - depth / 2,
              15.3 / 16,
              depth / (rows * 6),
            );
        for (const side of [-1, 1])
          tile(0xff68ca, side * 0.94, 0, 0.075, depth).position.y += 0.002;
      } else {
        for (let j = 0; j < rows * 9; j++)
          tile(
            j % 2 ? 0xe2f2ee : 0xcadde3,
            0,
            ((j + 0.5) * depth) / (rows * 9) - depth / 2,
            15.3,
            depth / (rows * 9) - 0.018,
          );
        // A striped runner down the central aisle.
        for (const [width, color] of [
          [2.14, 0x4f9ed0],
          [1.86, 0xfffbdf],
          [1.69, 0x66c7e0],
        ])
          tile(color, 0, 0, width, depth).position.y += (2.3 - width) * 0.006;
      }
    });
  }

  function windowTrim(parent, w) {
    decorate(parent, (p, id) => {
      if (id === "tea") {
        for (const t of [-1, 1]) {
          box(p, finishes.frame, (t * w) / 4, 0, 0.2, 0.07, 2.55, 0.1);
          box(p, finishes.frame, 0, t * 0.67, 0.2, w, 0.07, 0.1);
        }
        // Hanging paper lantern, with a tassel and dark end caps.
        const lamp = group(p, -w * 0.37, 0.66, 0.62);
        cyl(lamp, 0x54333a, 0, 0.39, 0, 0.024, 0.84);
        cyl(lamp, 0xfc6755, 0, 0, 0, 0.285, 0.64);
        for (const sign of [-1, 1]) {
          cyl(lamp, 0x583638, 0, sign * 0.36, 0, 0.21, 0.095);
          cyl(lamp, 0xffab66, 0, sign * 0.21, 0, 0.29, 0.044);
        }
        cyl(lamp, 0xe14738, 0, -0.49, 0, 0.06, 0.23);
      } else if (id === "arcade") {
        for (const sign of [-1, 1]) {
          box(p, 0x53f3ff, (sign * w) / 2, 0, 0.29, 0.07, 2.53, 0.07);
          box(p, 0xff70d6, 0, sign * 1.25, 0.43, w + 0.15, 0.085, 0.07);
        }
        for (let i = -2; i <= 2; i++) {
          const x = (i * w) / 5,
            y = i % 2 ? 0.41 : 0.78;
          box(p, 0x413968, x, (1 + y) / 2, 0.4, 0.033, 1 - y, 0.03);
          const c = i % 2 ? 0x31e3ff : 0xff68c7;
          box(p, c, x, y, 0.42, 0.12, 0.42, 0.09);
          box(p, c, x, y, 0.42, 0.35, 0.15, 0.1);
        }
      } else {
        // Scalloped seaside shop awning.
        for (let i = 0; i < 9; i++) {
          const x = ((i - 4) * (w + 0.26)) / 9,
            c = i % 2 ? 0x398cce : 0xfff9e9;
          box(p, c, x, 1.13, 0.56, (w + 0.26) / 9, 0.13, 0.93).rotation.x =
            0.48;
          box(p, c, x, 0.82, 0.94, (w + 0.26) / 9, 0.29, 0.12);
          box(p, c, x, 0.64, 0.94, (w + 0.26) / 9 - 0.12, 0.09, 0.12);
        }
      }
    });
  }

  function artwork(board) {
    decorate(board, (p, id) => {
      const rect = (c, x, y, w, h, z = 0.24) => box(p, c, x, y, z, w, h, 0.025);
      if (id === "tea") {
        rect(0xffdfb0, 0, 0, 2.78, 1.69);
        cyl(p, 0xf5624e, 0.58, 0.32, 0.28, 0.36, 0.04).rotation.x = Math.PI / 2;
        for (let i = 0; i < 8; i++)
          rect(
            i < 2 ? 0xfffaf0 : 0x668396,
            -0.22,
            0.34 - i * 0.15,
            0.31 + i * 0.28,
            0.16,
            0.32,
          );
        rect(0x478373, 0, -0.73, 2.77, 0.22, 0.36);
      } else if (id === "arcade") {
        rect(0x211743, 0, 0, 2.78, 1.69);
        for (const x of [-0.86, 0, 0.86]) {
          const pink = x === 0 ? 0x51f6ff : 0xff61b4;
          for (const [i, w] of [0.76, 0.76, 0.57, 0.38, 0.19].entries())
            rect(pink, x, 0.22 - i * 0.16, w, 0.17, 0.28);
          for (const s of [-1, 1])
            rect(pink, x + s * 0.19, 0.38, 0.24, 0.16, 0.28);
        }
      } else {
        rect(0xfff8de, 0, 0, 2.78, 1.69);
        for (const s of [-1, 1]) rect(0x387db0, s * 0.97, 0, 0.15, 1.67, 0.28);
        for (let i = 0; i < 16; i++) {
          const angle = (i * Math.PI) / 8;
          rect(
            i % 4 < 2 ? 0xff6047 : 0xffffff,
            0.54 * Math.sin(angle),
            0.54 * Math.cos(angle),
            0.28,
            0.34,
            0.32,
          ).rotation.z = -angle;
        }
      }
    });
  }
  return {
    finishes,
    floor,
    windowTrim,
    artwork,
    select,
    get current() {
      return current;
    },
  };
}
