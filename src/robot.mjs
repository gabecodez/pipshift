import { remaining } from "./inspection.mjs";
import * as T from "three";
import { look, fabrics } from "./outfits.mjs";
import {
  mat,
  mesh,
  group,
  box,
  orb,
  cyl,
  soft,
  shadow,
  ink,
  paper,
  rose,
  gold,
} from "./geometry.mjs";

// Clothes follow the torso, headgear follows every nod. Reuse each mesh when
// the same seat is assigned to another worker or a user tries on a new look.
function wardrobe(body, head, styles) {
  const fabric = mat(paper).clone(),
    pieces = new Map();
  let last, logo;
  function piece(name) {
    const g = group(
      [
        "Beanie",
        "Kitty ears",
        "Crown",
        "Ribbon",
        "Headphones",
        "Glasses",
      ].includes(name)
        ? head
        : body,
    );
    if (["Hoodie", "Overalls", "Sailor", "Cardigan"].includes(name)) {
      soft(
        g,
        name === "Overalls" ? paper : fabric,
        0,
        1.205,
        0,
        1.12,
        0.84,
        0.99,
        0.13,
      );
      box(g, paper, 0, 0.89, 0, 1.12, 0.085, 0.97);
      for (const k of [-1, 1])
        soft(g, fabric, k * 0.52, 1.32, 0, 0.22, 0.39, 0.7);
    }
    if (name === "Hoodie") {
      soft(g, fabric, 0, 1.55, -0.43, 1.25, 0.57, 0.4, 0.15);
      soft(g, paper, 0, 1.04, 0.51, 0.64, 0.21, 0.055, 0.03);
      for (const k of [-1, 1])
        box(g, paper, k * 0.14, 1.4, 0.52, 0.055, 0.3, 0.04);
    } else if (name === "Overalls") {
      box(g, fabric, 0, 1, 0, 1.13, 0.4, 1.02);
      box(g, fabric, 0, 1.24, 0.5, 0.73, 0.29, 0.05);
      for (const k of [-1, 1]) {
        box(g, fabric, k * 0.28, 1.44, 0, 0.16, 0.42, 1.05);
        box(g, gold, k * 0.28, 1.35, 0.55, 0.105, 0.105, 0.06);
      }
      box(g, paper, 0, 1.1, 0.54, 0.31, 0.12, 0.055);
    } else if (name === "Cardigan") {
      box(g, paper, 0, 1.29, 0.51, 0.25, 0.66, 0.04);
      for (const y of [1.03, 1.22, 1.41])
        box(g, ink, 0, y, 0.55, 0.09, 0.09, 0.06);
      for (const k of [-1, 1])
        box(g, paper, k * 0.32, 1.1, 0.51, 0.22, 0.085, 0.06);
    } else if (name === "Sailor") {
      for (const k of [-1, 1])
        box(g, paper, k * 0.19, 1.43, 0.51, 0.54, 0.16, 0.08).rotation.z =
          k * 0.67;
      box(g, rose, 0, 1.22, 0.59, 0.19, 0.31, 0.1);
      box(g, paper, 0, 1.01, 0.5, 1.01, 0.063, 0.035);
    } else if (name === "Beanie") {
      soft(g, fabric, 0, 0.81, 0, 1.67, 0.57, 1.36, 0.2);
      soft(g, paper, 0, 0.61, 0, 1.76, 0.21, 1.43, 0.07);
      orb(g, fabric, 0, 1.22, 0, 0.24, 0.24);
    } else if (name === "Kitty ears") {
      for (const k of [-1, 1]) {
        for (let j = 0; j < 4; j++)
          box(
            g,
            fabric,
            k * (0.56 + j * 0.045),
            0.68 + j * 0.14,
            0,
            0.6 - j * 0.135,
            0.16,
            0.34,
          );
        box(g, 0xffbece, k * 0.58, 0.78, 0.18, 0.24, 0.18, 0.04);
      }
    } else if (name === "Crown") {
      cyl(g, gold, 0, 0.78, 0, 0.68, 0.32);
      for (let j = 0; j < 6; j++) {
        const a = (j * Math.PI) / 3;
        box(
          g,
          gold,
          0.55 * Math.sin(a),
          1,
          0.55 * Math.cos(a),
          0.22,
          0.3,
          0.22,
        );
      }
      box(g, 0xf64679, 0, 0.81, 0.68, 0.23, 0.23, 0.08).rotation.z =
        Math.PI / 4;
    } else if (name === "Ribbon") {
      for (const k of [-1, 1])
        soft(
          g,
          fabric,
          0.42 + 0.25 * k,
          0.7,
          0.49,
          0.42,
          0.4,
          0.26,
          0.08,
        ).rotation.z = k * 0.3;
      orb(g, gold, 0.42, 0.7, 0.68, 0.15, 0.15);
    } else if (name === "Headphones") {
      box(g, ink, 0, 0.76, 0, 1.96, 0.14, 0.24);
      for (const k of [-1, 1]) {
        box(g, ink, k * 0.91, 0.41, 0, 0.14, 0.76, 0.24);
        soft(g, fabric, k, 0, 0, 0.36, 0.8, 0.86, 0.14);
        box(g, paper, k * 1.19, 0, 0, 0.04, 0.36, 0.38);
      }
    } else if (name === "Glasses") {
      for (const k of [-1, 1]) {
        for (const j of [-1, 1]) {
          box(g, gold, k * 0.34, j * 0.227, 0.81, 0.58, 0.068, 0.08);
          box(g, gold, k * 0.34 + j * 0.262, 0, 0.81, 0.068, 0.48, 0.08);
        }
      }
      box(g, gold, 0, 0.06, 0.81, 0.17, 0.08, 0.08);
    } else if (name === "Bow tie") {
      for (const k of [-1, 1])
        box(g, gold, k * 0.16, 1.43, 0.59, 0.26, 0.22, 0.12).rotation.z =
          k * 0.32;
      box(g, 0xdb444f, 0, 1.43, 0.65, 0.15, 0.15, 0.12);
    } else if (name === "Scarf") {
      soft(g, 0xed4f61, 0, 1.52, 0, 1.34, 0.23, 1.22, 0.1);
      box(g, 0xed4f61, 0.29, 1.23, 0.6, 0.26, 0.56, 0.12);
      box(g, paper, 0.29, 1.06, 0.67, 0.26, 0.09, 0.05);
    }
    g.traverse((o) => (o.castShadow = false));
    return g;
  }
  return (data, style) => {
    if (data === last && style === logo) return;
    last = data;
    logo = style;
    fabric.color.set(fabrics[data.color]);
    for (const model of pieces.values()) model.visible = false;
    for (const name of [data.hat, data.outfit, data.accessory]) {
      if (name === "Original" || name === "None") continue;
      if (!pieces.has(name)) pieces.set(name, piece(name));
      pieces.get(name).visible = true;
    }
    for (const key in styles)
      styles[key].visible =
        key === style && ["None", "Ribbon"].includes(data.hat);
  };
}

// A single rig serves a desk, a mini, a departing agent or a wardrobe preview.
// Animation moves p freely. Keep home as the original seat position.
export function createRobot(parent, x, z, palettes) {
  const p = group(parent, x, 0, z),
    body = group(p),
    head = group(body, 0, 2.06, 0);
  // The housing is 80% of the original character head dimensions.
  head.scale.setScalar(0.8);
  const shell = mat(0xffffff).clone(),
    light = new T.MeshBasicMaterial({ color: 0xffffff });
  const eyes = [],
    hands = [],
    feet = [],
    styles = {};
  shadow(p, 0, 0, 0.78, 0.68);
  soft(body, shell, 0, 1.23, 0, 1.02, 0.87, 0.86, 0.2);
  box(body, ink, 0, 1.25, 0.435, 0.48, 0.29, 0.05);
  box(body, light, 0, 1.26, 0.467, 0.28, 0.065, 0.02);
  soft(head, shell, 0, 0, 0, 1.61, 1.31, 1.31, 0.23);
  const vents = group(head);
  for (let j = -1; j <= 1; j++)
    box(vents, ink, 0.18 * j, 0, -0.655, 0.085, 0.32, 0.039);
  const battery = group(head, 0, 0, -0.67);
  battery.visible = false;
  box(battery, ink, 0, 0, 0, 1.1, 0.52, 0.065);
  box(battery, ink, -0.57, 0, 0, 0.1, 0.24, 0.06);
  const fill = new T.MeshBasicMaterial();
  const cells = Array.from({ length: 5 }, (_, i) =>
    box(battery, fill, 0.38 - i * 0.19, 0, -0.045, 0.14, 0.32, 0.04),
  );
  soft(head, 0x26223c, 0, -0.06, 0.62, 1.42, 0.93, 0.23, 0.15);
  const mouth = group(head, 0, -0.25, 0.755);
  box(mouth, light, 0, 0, 0, 0.2, 0.055, 0.02);
  for (const k of [-1, 1]) {
    box(head, shell, 0.83 * k, 0, 0, 0.21, 0.56, 0.62);
    box(head, light, 0.95 * k, 0, 0, 0.055, 0.28, 0.34);
    const eye = group(head, k * 0.33, 0.022, 0.758);
    box(eye, light, 0, 0, 0, 0.155, 0.3, 0.04);
    box(head, 0xff8491, k * 0.49, -0.18, 0.748, 0.145, 0.058, 0.02);
    eyes.push(eye);
    hands.push(soft(body, shell, k * 0.47, 1.23, 0.49, 0.38, 0.38, 0.38, 0.1));
    feet.push(soft(p, shell, k * 0.267, 0.69, 0.31, 0.43, 0.39, 0.51, 0.12));
  }
  for (const style of new Set(Object.values(palettes).map((s) => s[2]))) {
    const g = (styles[style] = group(head, 0, 0.65, 0));
    if (style === "fin") {
      mesh(
        g,
        new T.ConeGeometry(0.35, 0.63, 4),
        shell,
        0,
        0.2,
        0,
        0.72,
        1,
        1,
      ).rotation.x = -0.3;
      for (const k of [-1, 1])
        orb(g, paper, k * 0.53, -0.165, 0.495, 0.21, 0.105, 0.16);
    } else if (style === "ears") {
      for (const k of [-1, 1])
        box(g, shell, k * 0.48, 0.12, 0, 0.27, 0.42, 0.34).rotation.z =
          -0.32 * k;
    } else if (style === "square") {
      box(g, ink, 0, 0.18, 0, 0.65, 0.51, 0.24);
      box(g, paper, 0, 0.18, 0.13, 0.34, 0.26, 0.03);
    } else if (style === "pi") {
      box(g, ink, 0, 0.39, 0, 0.89, 0.17, 0.18);
      for (const k of [-1, 1])
        box(g, ink, k * 0.205, 0.16, 0, 0.14, 0.41, 0.18);
    } else if (style === "terminal") {
      for (const k of [-1, 1])
        box(g, paper, -0.12, 0.22 + k * 0.09, 0, 0.32, 0.105, 0.13).rotation.z =
          -k * 0.65;
      box(g, paper, 0.25, 0.07, 0, 0.31, 0.1, 0.14);
    } else if (style === "goggles") {
      for (const k of [-1, 1])
        soft(g, ink, k * 0.29, 0.16, 0, 0.51, 0.42, 0.29, 0.1);
    } else if (style === "star") {
      box(g, light, 0, 0.22, 0, 0.21, 0.68, 0.18);
      box(g, light, 0, 0.22, 0, 0.63, 0.19, 0.18);
    } else {
      for (let j = 0; j < 5; j++)
        box(g, shell, 0, 0.22, 0, 0.72, 0.12, 0.16).rotation.z = j * 0.628;
    }
  }
  const cup = group(body, 0.32, 1.55, 0.64),
    cookie = group(body, 0.32, 1.55, 0.64);
  cyl(cup, 0x77caff, 0, 0, 0, 0.17, 0.38);
  cyl(cookie, 0xeaa951, 0, 0, 0, 0.23, 0.11).rotation.x = Math.PI / 2;
  for (const x of [-0.09, 0.09])
    box(cookie, ink, x, x, 0.06, 0.058, 0.058, 0.025);
  cup.visible = cookie.visible = false;
  const apply = wardrobe(body, head, styles);
  let last, style;
  function dress(agent, data = look(agent)) {
    const left = remaining(agent.context);
    battery.visible = left !== null;
    vents.visible = !battery.visible;
    if (battery.visible) {
      const fraction = left / agent.context.limit;
      fill.color.set(
        fraction <= 0.2 ? 0xff536d : fraction <= 0.4 ? 0xffcf53 : 0x77ffbd,
      );
      cells.forEach((cell, i) => (cell.visible = i < Math.ceil(fraction * 5)));
    }
    const name = agent.harness || agent.name;
    if (name === last) return apply(data, style);
    last = name;
    const [base, glow, logo] = Object.hasOwn(palettes, name)
      ? palettes[name]
      : ["#8dded7", "#fef0bc", "terminal"];
    shell.color.set(base);
    light.color.set(glow);
    style = logo;
    apply(data, style);
  }
  return {
    battery,
    cup,
    cookie,
    p,
    body,
    head,
    eyes,
    hands,
    feet,
    mouth,
    dress,
    home: p.position.clone(),
  };
}
