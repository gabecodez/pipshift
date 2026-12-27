import * as T from "three";
const canvas = document.querySelector("#world");
const gl = new T.WebGLRenderer({ canvas, alpha: true, antialias: false });
gl.shadowMap.enabled = true;
gl.shadowMap.type = T.PCFShadowMap;
gl.outputColorSpace = T.SRGBColorSpace;
const scene = new T.Scene(),
  camera = new T.OrthographicCamera(-10, 10, 8, -8, 0.1, 100);
scene.add(new T.HemisphereLight(0xfff6ff, 0xffd8ee, 1.95));
const sun = new T.DirectionalLight(0xfff0cf, 2);
sun.position.set(4, 14, 6);
sun.castShadow = true;
Object.assign(sun.shadow.camera, {
  left: -13,
  right: 13,
  top: 13,
  bottom: -13,
  near: 0.5,
  far: 42,
});
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.normalBias = 0.018;
sun.shadow.bias = -0.00025;
scene.add(sun);
const mats = new Map(),
  cube = new T.BoxGeometry(),
  round = new T.CylinderGeometry(1, 1, 1, 12),
  ball = new T.SphereGeometry(1, 10, 7);
function mat(c) {
  if (typeof c === "object") return c;
  if (!mats.has(c))
    mats.set(
      c,
      new T.MeshStandardMaterial({ color: c, roughness: 1, flatShading: true }),
    );
  return mats.get(c);
}
function put(parent, o, x, y, z) {
  parent.add(o);
  o.position.set(x, y, z);
  return o;
}
function group(p, x = 0, y = 0, z = 0) {
  return put(p, new T.Group(), x, y, z);
}
function mesh(p, geo, c, x, y, z, w, h, d) {
  const a = put(p, new T.Mesh(geo, mat(c)), x, y, z);
  a.scale.set(w, h, d);
  a.receiveShadow = true;
  a.castShadow = true;
  return a;
}
const box = (p, c, x, y, z, w, h, d) => mesh(p, cube, c, x, y, z, w, h, d);
const cyl = (p, c, x, y, z, r, h) => mesh(p, round, c, x, y, z, r, h, r);
const orb = (p, c, x, y, z, w, h, d = w) => mesh(p, ball, c, x, y, z, w, h, d);
const lit = (color) => new T.MeshBasicMaterial({ color });
const ink = 0x452e4c,
  wood = 0xc17858,
  light = 0xffce91,
  paper = 0xfff6d9,
  rose = 0xf88e97,
  mint = 0x67cbb4,
  blue = 0x6ebce8,
  gold = 0xffc64d,
  leaf = 0x509854,
  soil = 0x724256;
let seed = 23;
function rand() {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
}
function shadow(p, x, z, r, d = r) {
  for (let i = 1; i <= 3; i++) {
    const o = cyl(
      p,
      new T.MeshBasicMaterial({
        color: 0x6f344a,
        transparent: true,
        opacity: 0.085,
        depthWrite: false,
      }),
      x,
      0.009 + i * 0.002,
      z,
      r * (0.55 + i * 0.18),
      0.004,
    );
    o.scale.z *= d / r;
    o.castShadow = false;
  }
}
function plant(p, x, y, z, s = 1, color = paper) {
  const a = group(p, x, y, z);
  a.scale.setScalar(s);
  cyl(a, color, 0, 0.23, 0, 0.29, 0.46);
  cyl(a, color, 0, 0.46, 0, 0.34, 0.13);
  cyl(a, soil, 0, 0.53, 0, 0.28, 0.02);
  for (let i = 0; i < 11; i++) {
    const b = group(a, 0, 0.5, 0);
    b.rotation.y = i * 2.4;
    const h = 0.42 + rand() * 0.46;
    orb(
      b,
      [leaf, 0x93ce58, 0x359870, 0xb6de64][i % 4],
      0.19,
      h * 0.7,
      0,
      0.13,
      h * 0.69,
      0.17,
    ).rotation.z = -0.25 - i * 0.075;
  }
}
const room = group(scene);
box(room, 0x874b6d, 0, -0.56, 0, 15.25, 0.28, 11.65);
box(room, 0xdf7991, 0, -0.34, 0, 15.48, 0.38, 11.88);
box(room, 0xffb5ab, 0, -0.14, 0, 15.55, 0.19, 11.94);
box(room, wood, 0, -0.05, 0, 15.3, 0.08, 11.7);
for (let i = 0; i < 18; i++) {
  let x = -7.65;
  while (x < 7.649) {
    const w = Math.min(7.65 - x, 2.5 + rand() * 2.6);
    box(
      room,
      [0xf7c28f, 0xffcc98, 0xf4bc88, 0xfbc490][Math.floor(rand() * 4)],
      x + w / 2,
      -0.04,
      -5.525 + i * 0.65,
      w - 0.018,
      0.08,
      0.63,
    );
    x += w;
  }
}
function wall(x, z, w, turn) {
  const p = group(room, x, 0, z);
  p.rotation.y = turn;
  box(p, 0xffe6b7, 0, 2.2, 0, w, 4.4, 0.28);
  box(p, 0xef9587, 0, 0.66, 0.15, w, 1.32, 0.1);
  for (let i = -w / 2; i < w / 2; i += 0.49)
    box(p, 0xd57b75, i, 0.65, 0.21, 0.023, 1.26, 0.03);
  for (const y of [0.12, 1.32, 4.36])
    box(p, y === 1.32 ? light : 0xc76d6b, 0, y, 0, w + 0.1, 0.19, 0.51);
  box(p, 0xffae98, 0, 4.49, 0, w + 0.14, 0.1, 0.53);
  for (const s of [-1, 1])
    box(p, 0xd98178, s * (w / 2 - 0.1), 2.2, 0, 0.24, 4.4, 0.43);
  return p;
}
const back = wall(0, -5.68, 15.3, 0),
  left = wall(-7.49, 0, 11.65, Math.PI / 2);
function windowPane(p, x, w) {
  const a = group(p, x, 2.84, 0.18);
  box(a, wood, 0, 0, 0, w + 0.28, 2.68, 0.12);
  box(a, lit(0x82dafa), 0, 0, 0.07, w, 2.48, 0.06);
  for (let i = 0; i < 6; i++)
    box(
      a,
      lit([0xa1e6ff, 0xbeedff, 0xd4f4ff][i % 3]),
      0,
      -0.35 - i * 0.16,
      0.11,
      w,
      0.17,
      0.01,
    );
  for (let i = 0; i < 3; i++) {
    const b = group(a, (i - 1) * w * 0.29, rand() * 1.12 - 0.5, 0.14);
    for (let j = -2; j <= 2; j++)
      box(
        b,
        lit(0xfffdf3),
        j * 0.17,
        0.05 * (2 - Math.abs(j)),
        0,
        0.19,
        0.17 + 0.1 * (2 - Math.abs(j)),
        0.02,
      );
  }
  for (const t of [-1, 0, 1])
    box(a, paper, (t * w) / 2, 0, 0.2, 0.12, 2.6, 0.14);
  for (const t of [-1, 1]) box(a, paper, 0, t * 1.25, 0.2, w + 0.2, 0.13, 0.15);
  box(a, paper, 0, 0.18, 0.19, w, 0.075, 0.12);
  box(a, light, 0, -1.34, 0.22, w + 0.43, 0.14, 0.56);
  for (let i = 0; i < 3; i++)
    box(a, 0xffab81, 0, 1.27 - i * 0.135, 0.31, w + 0.24, 0.093, 0.2);
  plant(a, w * 0.33, -1.25, 0.38, 0.52, rose);
}
windowPane(left, -2.1, 4.13);
windowPane(left, 2.61, 3.6);
windowPane(back, -4.35, 4.1);
function books(p, x, y, z, n) {
  for (let i = 0; i < n; i++) {
    const h = 0.47 + rand() * 0.35,
      c = [mint, rose, gold, paper, blue][i % 5];
    box(p, c, x + i * 0.18, y + h / 2, z, 0.16, h, 0.4);
    box(p, paper, x + i * 0.18, y + h * 0.78, z + 0.21, 0.125, 0.05, 0.02);
  }
}
for (const y of [1.62, 2.8]) {
  box(back, wood, 5.37, y, 0.49, 3.27, 0.14, 0.7);
  books(back, y === 2.8 ? 4.1 : 5.55, y + 0.08, 0.52, 6);
  plant(
    back,
    y === 2.8 ? 6.3 : 4.62,
    y + 0.07,
    0.52,
    0.83,
    y === 2.8 ? paper : gold,
  );
}
const board = group(back, 1.82, 2.69, 0.22);
box(board, wood, 0, 0, 0, 2.95, 1.88, 0.16);
box(board, 0xe7a46c, 0, 0, 0.09, 2.76, 1.68, 0.05);
for (let i = 0; i < 6; i++) {
  const a = group(
    board,
    ((i % 3) - 1) * 0.82,
    0.35 - Math.floor(i / 3) * 0.71,
    0.14,
  );
  a.rotation.z = rand() * 0.38 - 0.19;
  box(a, [paper, gold, mint, rose, paper, blue][i], 0, 0, 0, 0.59, 0.54, 0.02);
  for (let j = 0; j < 3; j++)
    box(
      a,
      0xac7972,
      -0.05,
      -0.12 + j * 0.09,
      0.02,
      0.24 + rand() * 0.15,
      0.024,
      0.02,
    );
  orb(a, 0xc34f58, 0, 0.24, 0.03, 0.055, 0.055);
}
const clock = group(back, -1, 3.06, 0.23);
for (let i = 0; i < 2; i++)
  cyl(
    clock,
    i ? paper : rose,
    0,
    0,
    i * 0.09,
    0.73 - i * 0.105,
    0.16,
  ).rotation.x = Math.PI / 2;
for (let i = 0; i < 12; i++)
  box(
    clock,
    ink,
    0.52 * Math.sin((i * Math.PI) / 6),
    0.52 * Math.cos((i * Math.PI) / 6),
    0.19,
    0.05,
    0.07,
    0.04,
  );
box(clock, ink, 0, 0.17, 0.2, 0.057, 0.42, 0.05);
box(clock, ink, -0.12, 0.035, 0.2, 0.33, 0.067, 0.05).rotation.z = -0.3;
// Coffee station and water dispenser
box(room, wood, 4.85, 0.62, -4.73, 3.24, 1.24, 1.25);
box(room, light, 4.85, 1.29, -4.73, 3.4, 0.16, 1.38);
for (let i = 0; i < 3; i++) {
  box(room, 0xefaa75, 3.81 + i * 1.04, 0.64, -4.09, 0.98, 1.05, 0.06);
  box(room, wood, 3.81 + i * 1.04, 0.96, -4.02, 0.31, 0.065, 0.09);
}
function mug(p, x, y, z, c) {
  cyl(p, c, x, y + 0.17, z, 0.145, 0.34);
  cyl(p, soil, x, y + 0.345, z, 0.118, 0.006);
  mesh(
    p,
    new T.TorusGeometry(0.1, 0.034, 5, 10),
    c,
    x + 0.15,
    y + 0.18,
    z,
    1,
    1,
    1,
  );
}
box(room, ink, 4.09, 1.89, -4.7, 0.98, 1.04, 0.72);
box(room, rose, 4.09, 2.2, -4.49, 1.05, 0.45, 0.87);
box(room, paper, 4.09, 1.44, -4.39, 1, 0.12, 0.86);
mug(room, 4.1, 1.5, -4.14, paper);
mug(room, 5, 1.38, -4.41, mint);
plant(room, 5.93, 1.38, -4.61, 0.91);
box(room, paper, -6.44, 0.99, 2.52, 1.12, 1.98, 1.13);
box(room, blue, -6.44, 1.34, 3.1, 0.89, 0.64, 0.07);
cyl(room, blue, -6.44, 2.53, 2.52, 0.47, 1);
for (const y of [2.16, 2.85]) cyl(room, 0x9ee6ff, -6.44, y, 2.52, 0.51, 0.09);
for (const i of [-1, 1])
  box(
    room,
    i === 1 ? rose : paper,
    -6.44 + i * 0.21,
    1.49,
    3.21,
    0.15,
    0.16,
    0.22,
  );
for (const [x, z, s] of [
  [-6.28, 4.6, 1.8],
  [-6.28, -4.36, 1.95],
  [6.54, 4.43, 1.66],
  [6.79, -2.84, 1.13],
]) {
  shadow(room, x, z, 0.75);
  plant(room, x, 0, z, s);
}
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
function soft(p, c, x, y, z, w, h, d, r = 0.12) {
  return mesh(p, new RoundedBoxGeometry(w, h, d, 1, r), c, x, y, z, 1, 1, 1);
}
const seats = [
  [-3.2, -1.93],
  [2.68, -1.93],
  [-3.2, 2.89],
  [2.68, 2.89],
];
const colors = [0xff9873, 0xc9a1f9, 0xf48fb2, 0x73d4a7];
function desk(x, z, i) {
  const p = group(room, x, 0, z),
    c = colors[i];
  shadow(p, 0, 0, 2.72, 1.63);
  const wallColor = [0x76c8bf, 0xa49cde, 0xf4a0a4, 0x7fbbea][i];
  for (const [u, v, w, d] of [
    [0, -1.45, 4.64, 0.17],
    [-2.26, -0.03, 0.17, 2.98],
    [2.26, -0.65, 0.17, 1.63],
  ]) {
    box(p, wallColor, u, 0.98, v, w, 1.95, d);
    box(p, paper, u, 1.97, v, w + 0.05, 0.09, d + 0.05);
    box(p, 0x916f84, u, 0.1, v, w + 0.03, 0.16, d + 0.03);
  }
  for (let j = 0; j < 3; j++)
    box(
      p,
      [gold, paper, rose][j],
      -0.35 + j * 0.47,
      1.61,
      -1.34,
      0.33,
      0.32,
      0.04,
    ).rotation.z = j * 0.14 - 0.13;
  box(p, wood, -1.04, 0.57, 0.02, 1.97, 1.09, 1.64);
  for (let j = 0; j < 2; j++) {
    box(p, light, -1.04, 0.33 + j * 0.48, 0.86, 1.89, 0.425, 0.04);
    box(p, wood, -1.04, 0.37 + j * 0.48, 0.9, 0.41, 0.073, 0.07);
  }
  box(p, light, -1.05, 1.14, 0, 2.18, 0.19, 2.2);
  box(p, 0xffe3af, 0, 1.1, -0.94, 4.35, 0.16, 0.73);
  plant(p, 1.77, 1.18, -0.97, 0.79, i % 2 ? rose : paper);
  books(p, 1, 1.18, -1, 3);
  const pc = group(p, -1.22, 1.25, -0.16);
  pc.rotation.y = 0.98;
  box(pc, paper, 0, 0.09, 0, 1.21, 0.18, 0.86);
  soft(pc, 0xead6bc, 0, 0.71, -0.12, 1.24, 1.12, 1);
  soft(pc, paper, 0, 0.72, 0.32, 1.4, 1.21, 0.42);
  soft(pc, ink, 0, 0.78, 0.54, 1.17, 0.86, 0.085, 0.06);
  soft(
    pc,
    lit([0x5398af, 0x7764a1, 0x538da0, 0x478e86][i]),
    0,
    0.78,
    0.59,
    1.03,
    0.73,
    0.034,
    0.04,
  );
  for (let j = 0; j < 5; j++)
    box(
      pc,
      lit(j % 2 ? 0xffeca4 : 0xaaffec),
      -0.25 + rand() * 0.12,
      0.55 + j * 0.115,
      0.615,
      0.24 + rand() * 0.32,
      0.047,
      0.01,
    );
  box(pc, leaf, 0.46, 0.23, 0.55, 0.09, 0.045, 0.03);
  for (let j = 0; j < 5; j++)
    box(pc, 0x967881, -0.627, 0.76, -0.39 + j * 0.105, 0.01, 0.38, 0.046);
  const keys = group(p, -0.27, 1.27, 0.47);
  keys.rotation.y = 1.28;
  box(keys, paper, 0, 0, 0, 1.03, 0.1, 0.47);
  for (let j = 0; j < 3; j++)
    for (let k = 0; k < 7; k++)
      box(
        keys,
        j === 2 ? 0xe2b9a6 : 0xc99e92,
        k * 0.13 - 0.39,
        0.07,
        j * 0.128 - 0.13,
        0.106,
        0.042,
        0.097,
      );
  mug(p, -1.68, 1.25, 0.8, c);
  const chair = group(p, 0.84, 0, 0.39);
  for (let j = 0; j < 5; j++) {
    const leg = group(chair);
    leg.rotation.y = j * 1.26;
    box(leg, ink, 0, 0.21, 0.32, 0.08, 0.09, 0.61);
    orb(leg, ink, 0, 0.12, 0.57, 0.12, 0.12);
  }
  cyl(chair, ink, 0, 0.45, 0, 0.12, 0.57);
  soft(chair, c, 0, 0.78, 0, 1.37, 0.31, 1.18);
  soft(chair, c, 0.55, 1.37, -0.23, 0.32, 1.29, 1.2, 0.15).rotation.y = 0.48;
}
function pet(i) {
  const [x, z] = seats[i],
    p = group(scene, x + 0.75, 0, z + 0.41),
    body = group(p),
    head = group(body, 0, 1.99, 0);
  const fur = [0xffa045, 0xfff7e9, 0xbb7956, 0x8ddd6a][i],
    shirt = [0x45bbbd, 0xed88b0, 0xf8bf46, 0x6c9cea][i];
  shadow(p, 0, 0, 0.86, 0.72);
  soft(body, shirt, 0, 1.22, 0, 1.05, 0.92, 0.88, 0.31);
  soft(body, paper, 0, 1.3, 0.41, 0.48, 0.44, 0.08);
  soft(head, fur, 0, 0, 0, 1.61, 1.31, 1.31, 0.4);
  const hands = [],
    feet = [],
    eyes = [];
  for (const k of [-1, 1]) {
    if (i === 0) {
      const e = mesh(
        head,
        new T.ConeGeometry(0.39, 0.69, 4),
        fur,
        k * 0.52,
        0.65,
        0,
        1,
        1,
        1,
      );
      e.rotation.z = -k * 0.29;
      e.rotation.y = 0.78;
      mesh(
        head,
        new T.ConeGeometry(0.2, 0.37, 4),
        rose,
        k * 0.535,
        0.68,
        0.21,
        1,
        1,
        1,
      ).rotation.z = -k * 0.29;
    } else if (i === 1) {
      const e = group(head, k * 0.354, 0.62, 0);
      e.rotation.z = -k * 0.19;
      soft(e, fur, 0, 0.31, 0, 0.42, 1.12, 0.44, 0.2);
      soft(e, 0xffacba, 0, 0.35, 0.194, 0.22, 0.76, 0.075, 0.09);
    } else {
      orb(head, fur, k * 0.51, 0.52, 0, 0.366, 0.37, 0.31);
      if (i === 2)
        orb(head, 0x713f42, k * 0.51, 0.54, 0.19, 0.217, 0.217, 0.14);
    }
    const eye = group(
      head,
      k * 0.367,
      i === 3 ? 0.42 : 0.075,
      i === 3 ? 0.518 : 0.656,
    );
    if (i === 3) orb(eye, paper, k * 0.052, 0, -0.105, 0.243, 0.26, 0.19);
    const ez = i === 3 ? 0.09 : 0;
    orb(eye, ink, 0, 0, ez, 0.092, 0.145, 0.045);
    orb(eye, lit(0xffffff), -0.025, 0.061, ez + 0.04, 0.029, 0.034);
    eyes.push(eye);
    orb(head, 0xff828c, k * 0.52, -0.115, 0.613, 0.133, 0.071, 0.05);
    hands.push(orb(body, fur, k * 0.47, 1.23, 0.49, 0.208, 0.21, 0.206));
    feet.push(soft(p, fur, k * 0.267, 0.69, 0.31, 0.43, 0.39, 0.51, 0.18));
  }
  if (i === 0)
    for (let j = -1; j <= 1; j++)
      soft(
        head,
        0xd66736,
        j * 0.206,
        0.514,
        0.54,
        0.113,
        j === 0 ? 0.35 : 0.24,
        0.12,
        0.05,
      );
  if (i === 2 || i === 0) {
    orb(head, 0xffe7c2, 0, -0.15, 0.639, 0.293, 0.206, 0.089);
    orb(head, ink, 0, -0.06, 0.73, 0.087, 0.058, 0.046);
  }
  const mouth = group(head, 0, -0.178, i === 2 || i === 0 ? 0.735 : 0.67);
  for (const k of [-1, 1])
    box(mouth, ink, 0.062 * k, 0, 0, 0.151, 0.046, 0.038).rotation.z = k * 0.38;
  if (i === 3) {
    cyl(head, 0xffd857, 0, 0.67, 0, 0.37, 0.082);
    cyl(head, 0xffbb34, 0, 0.767, 0, 0.231, 0.175);
  }
  if (i === 1)
    for (const k of [-1, 1])
      soft(
        head,
        rose,
        0.49 + k * 0.124,
        0.705,
        0.289,
        0.26,
        0.23,
        0.15,
        0.06,
      ).rotation.z = k * 0.26;
  return { p, body, head, eyes, hands, feet, mouth, home: p.position.clone() };
}
seats.forEach(([x, z], i) => desk(x, z, i));
const pets = seats.map((_, i) => pet(i));
// Only the stationary room casts into the baked shadow map.
for (const { p } of pets) p.traverse((o) => (o.castShadow = false));
// Batch repeated geometry so the little details cost very few draw calls.
room.updateMatrixWorld(true);
const batches = new Map();
room.traverse((o) => {
  if (!o.isMesh || o.material.transparent) return;
  const key = o.geometry.uuid + o.material.uuid;
  if (!batches.has(key)) batches.set(key, []);
  batches.get(key).push(o);
});
for (const objects of batches.values()) {
  if (objects.length < 2) continue;
  const b = new T.InstancedMesh(
    objects[0].geometry,
    objects[0].material,
    objects.length,
  );
  objects.forEach((o, i) => {
    b.setMatrixAt(i, o.matrixWorld);
    o.removeFromParent();
  });
  b.castShadow = b.receiveShadow = true;
  room.add(b);
}
gl.shadowMap.autoUpdate = false;
gl.shadowMap.needsUpdate = true;
let zoom = 1,
  dx = 0,
  dy = 0,
  w,
  h;
export function resize(factor = 1, x = 0, y = 0) {
  zoom = factor === 0 ? 1 : Math.min(2.7, Math.max(0.78, zoom * factor));
  w = innerWidth;
  h = innerHeight;
  const clamp = (a, n) => Math.min(n, Math.max(-n, a));
  dx = factor === 0 ? 0 : clamp(dx + x, w * 0.42 * zoom);
  dy = factor === 0 ? 0 : clamp(dy + y, h * 0.42 * zoom);
  const scale = Math.max(19.95 / w, 14.65 / (h - (w < 650 ? 144 : 128))) / zoom;
  camera.position.set(12, 12.3, 16);
  camera.lookAt(0, 0, 0);
  const u = -dx * scale,
    v = 1.15 + dy * scale;
  Object.assign(camera, {
    left: u - (w * scale) / 2,
    right: u + (w * scale) / 2,
    bottom: v - (h * scale) / 2,
    top: v + (h * scale) / 2,
  });
  camera.updateProjectionMatrix();
  const r = Math.min(1.2, 980 / w, 850 / h);
  if (canvas.width !== Math.round(w * r) || canvas.height !== Math.round(h * r))
    gl.setSize(Math.round(w * r), Math.round(h * r), false);
}
resize();
window.addEventListener("resize", () => resize());
const ray = new T.Raycaster();
export function hit(x, y) {
  ray.setFromCamera(new T.Vector2((2 * x) / w - 1, 1 - (2 * y) / h), camera);
  const o = ray.intersectObjects(pets.map((a) => a.p))[0]?.object;
  return pets.findIndex((a) => o && a.p.getObjectById(o.id));
}
function position(el, p, y) {
  const v = p.clone();
  v.y += y;
  v.project(camera);
  el.style.left = Math.round(((v.x + 1) * w) / 2) + "px";
  el.style.top = Math.round(((1 - v.y) * h) / 2) + "px";
  el.style.zIndex = Math.round(20 + v.y * -8);
}
const visits = new Map();
export function reset() {
  visits.clear();
  pets.forEach((a) => a.p.position.copy(a.home));
}
function travel(a, b) {
  const lane = a.home.z + 1.9;
  const end = b.home.clone();
  end.z += 1.87;
  end.x -= 0.88;
  const path = [
    a.home.clone(),
    new T.Vector3(a.home.x, 0, lane),
    new T.Vector3(0.1, 0, lane),
    new T.Vector3(0.1, 0, end.z),
    end,
  ];
  if (a.home.z === b.home.z) path.splice(2, 2);

  return path;
}
export function draw(agents, t, dt, labels, reduce) {
  const talking = new Map();
  for (const [i, agent] of agents.entries()) {
    const target = agents.findIndex((b) => b.id === agent.talkingTo);
    if (
      target >= 0 &&
      target !== i &&
      !visits.has(i) &&
      !visits.has(target) &&
      ![...visits.values()].some((v) => v.target === i || v.target === target)
    ) {
      visits.set(i, { target, path: travel(pets[i], pets[target]), step: 1 });
    }
  }
  for (const [i, v] of visits) {
    const a = pets[i],
      b = pets[v.target];
    if (!agents[i] || !agents[v.target]) {
      visits.delete(i);
      a.p.position.copy(a.home);
      continue;
    }
    if (!v.back && agents[i].talkingTo !== agents[v.target].id) {
      v.back = true;
      v.step--;
    }
    const dest = v.path[v.step];
    if (dest) {
      const dir = dest.clone().sub(a.p.position),
        d = dir.length();
      a.p.rotation.y = Math.atan2(dir.x, dir.z);
      a.p.position.addScaledVector(
        dir.normalize(),
        Math.min(d, reduce ? 100 : dt * 4.1),
      );
      if (d < 0.04 || reduce) v.step += v.back ? -1 : 1;
    } else if (v.back) visits.delete(i);
    else {
      talking.set(i, v.target);
      talking.set(v.target, i);
    }
  }
  pets.forEach(({ p, body, head, hands, feet, eyes, mouth }, i) => {
    const agent = agents[i];
    p.visible = !!agent;
    if (!agent) labels[i].bubble.dataset.chat = "no";
    if (!agent) return;
    const other = talking.get(i),
      walk = visits.has(i) && other === undefined,
      think = agent.state === "thinking",
      work = agent.state === "working";
    const s = reduce ? 0 : t + i * 2,
      beat = Math.sin(s * 13);
    if (other !== undefined) {
      const dir = pets[other].p.position.clone().sub(p.position);
      p.rotation.y = Math.atan2(dir.x, dir.z);
    } else if (!walk)
      p.rotation.y = 0.22 + (think ? 0.28 * Math.sin(s * 1.6) : 0);
    body.position.y =
      (visits.has(i) ? -0.57 : 0) +
      (walk ? Math.abs(beat) * 0.16 : 0.046 * Math.sin(s * 3));
    head.rotation.z = think ? 0.17 * Math.sin(s * 2) : 0.043 * Math.sin(s * 3);
    head.rotation.x =
      other !== undefined ? 0.15 * Math.sin(s * 10) : work ? 0.058 * beat : 0;
    mouth.scale.y = other !== undefined ? 1.6 + beat : 1;
    for (let j = 0; j < 2; j++) {
      const k = 2 * j - 1;
      eyes[j].scale.y = s % 4.1 > 3.95 ? 0.08 : 1;
      feet[j].position.set(
        k * 0.26,
        visits.has(i) ? 0.206 + Math.max(0, k * beat) * 0.15 : 0.695,
        walk ? k * beat * 0.25 : 0.3,
      );
      hands[j].position.set(
        k * 0.44 - (work && !walk && other === undefined ? 0.31 : 0),
        1.28 +
          (walk
            ? 0.22 * k * beat
            : other !== undefined
              ? 0.18 * k * beat
              : think && j
                ? 0.31
                : work
                  ? k * 0.124 * beat
                  : 0),
        0.56,
      );
    }
    position(labels[i].tag, p.position, visits.has(i) ? -0.18 : 0.04);
    position(
      labels[i].bubble,
      p.position,
      (i === 1 ? 3.57 : 3.03) - (visits.has(i) ? 0.57 : 0),
    );
    labels[i].bubble.dataset.chat = other !== undefined ? "yes" : "no";
  });
  gl.render(scene, camera);
}
