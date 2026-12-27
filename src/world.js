import { deskScreens, monitorRows, monitorText } from "./monitor.mjs";
import { cushion, backrest, sit } from "./chair.mjs";
import {
  OfficeTraffic,
  layout,
  pitch,
  floorEnd,
  columns,
  rowZ,
  chairX,
  chairZ,
  kitchenPath,
  visitPath,
  meetingPath,
  miniHome,
} from "./navigation.mjs";
import { interiors, savedDesign } from "./interiors.mjs";
import { deskPose, inProgress } from "./activity.mjs";
import { snore } from "./sleep.mjs";
import { look, fabrics } from "./outfits.mjs";
import { completions } from "./lifecycle.mjs";
import { colors as deskColors, styleFor } from "./choices.mjs";
import { showMessage, typeBubble } from "./bubbles.mjs";
import * as T from "three";
const canvas = document.querySelector("#world");
export const preview =
  window.parent !== window && location.search === "?preview";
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
const shadowSize = preview ? 1024 : 2048;
sun.shadow.mapSize.set(shadowSize, shadowSize);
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
const interior = interiors({ mat, group, box, cyl, batch });
const finish = interior.finishes;
export function currentDesign() {
  return interior.current;
}
export function changeDesign(id) {
  interior.select(id);
  layoutBoard();
  gl.shadowMap.needsUpdate = true;
}
const depth = floorEnd + 5.85,
  centerZ = (floorEnd - 5.85) / 2;
box(room, finish.base, 0, -0.56, centerZ, 15.25, 0.28, depth - 0.05);
box(room, finish.edge, 0, -0.34, centerZ, 15.48, 0.38, depth + 0.18);
box(room, finish.lip, 0, -0.14, centerZ, 15.55, 0.19, depth + 0.24);
box(room, wood, 0, -0.05, centerZ, 15.3, 0.08, depth);
for (let i = 0; i < 26; i++) {
  let x = -7.65;
  while (x < 7.649) {
    const w = Math.min(7.65 - x, 2.5 + rand() * 2.6);
    box(
      room,
      [0xf7c28f, 0xffcc98, 0xf4bc88, 0xfbc490][Math.floor(rand() * 4)],
      x + w / 2,
      -0.04,
      -5.85 + ((i + 0.5) * depth) / 26,
      w - 0.018,
      0.08,
      depth / 26 - 0.02,
    );
    x += w;
  }
}
interior.floor(room, centerZ, depth, 2);
function wall(x, z, w, turn, owner = room) {
  const p = group(owner, x, 0, z);
  p.rotation.y = turn;
  box(p, finish.wall, 0, 2.2, 0, w, 4.4, 0.28);
  box(p, finish.panel, 0, 0.66, 0.15, w, 1.32, 0.1);
  for (let i = -w / 2; i < w / 2; i += 0.49)
    box(p, finish.seam, i, 0.65, 0.21, 0.023, 1.26, 0.03);
  for (const y of [0.12, 1.32, 4.36])
    box(
      p,
      y === 1.32 ? finish.sill : finish.trim,
      0,
      y,
      0,
      w + 0.1,
      0.19,
      0.51,
    );
  box(p, finish.cap, 0, 4.49, 0, w + 0.14, 0.1, 0.53);
  for (const s of [-1, 1])
    box(p, finish.post, s * (w / 2 - 0.1), 2.2, 0, 0.24, 4.4, 0.43);
  return p;
}
const back = wall(0, -5.68, 15.3, 0),
  left = wall(-7.49, centerZ, depth, Math.PI / 2);
function windowPane(p, x, w) {
  const a = group(p, x, 2.84, 0.18);
  box(a, finish.wood, 0, 0, 0, w + 0.28, 2.68, 0.12);
  // The window opens onto the same white background as the rest of the office.
  const glass = new T.MeshBasicMaterial({
    color: 0,
    transparent: true,
    opacity: 0,
    blending: T.NoBlending,
  });
  const pane = box(a, glass, 0, 0, 0.093, w, 2.48, 0.056);
  pane.renderOrder = 1;
  pane.castShadow = false;
  for (const t of [-1, 0, 1])
    box(a, finish.frame, (t * w) / 2, 0, 0.2, 0.12, 2.6, 0.14);
  for (const t of [-1, 1])
    box(a, finish.frame, 0, t * 1.25, 0.2, w + 0.2, 0.13, 0.15);
  box(a, finish.frame, 0, 0.18, 0.19, w, 0.075, 0.12);
  box(a, finish.sill, 0, -1.34, 0.22, w + 0.43, 0.14, 0.56);
  for (let i = 0; i < 3; i++)
    box(a, finish.blind, 0, 1.27 - i * 0.135, 0.31, w + 0.24, 0.093, 0.2);
  interior.windowTrim(a, w);
  if (p === back) plant(a, w * 0.33, -1.25, 0.38, 0.52, rose);
}
for (const x of [-5.45, 0, 5.45]) windowPane(left, x, 4.1);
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
  box(back, finish.wood, 5.37, y, 0.49, 3.27, 0.14, 0.7);
  books(back, y === 2.8 ? 4.1 : 5.55, y + 0.08, 0.52, 6);
  if (y === 2.8)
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
box(board, finish.wood, 0, 0, 0, 2.95, 1.88, 0.16);
box(board, 0xe7a46c, 0, 0, 0.09, 2.76, 1.68, 0.05);
const pins = [];
for (let i = 0; i < 6; i++) {
  const a = group(board);
  pins.push(a);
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
const wallArt = group(board);
interior.artwork(wallArt);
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
const minuteHand = group(clock),
  hourHand = group(clock);
box(minuteHand, ink, 0, 0.185, 0.22, 0.058, 0.45, 0.05);
box(hourHand, ink, 0, 0.12, 0.21, 0.082, 0.34, 0.05);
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
// The kitchen is an extension of the floor. Its service counter faces the
// central aisle, leaving the route to both pickup points clear of furniture.
const kitchen = group(room, 7.65, 0, 0);
const aqua = 0x55b9aa,
  chrome = 0xa1b9c9;
for (const [y, width, depth, color] of [
  [-0.56, 4.8, 11.65, finish.base],
  [-0.34, 4.93, 11.88, finish.edge],
  [-0.14, 4.98, 11.94, finish.lip],
])
  box(kitchen, color, width / 2, y, 0, width, 0.26, depth);
for (let col = 0; col < 6; col++)
  for (let row = 0; row < 14; row++)
    box(
      kitchen,
      (col + row) % 2 ? finish.tile : finish.check,
      col * 0.8 + 0.4,
      -0.05,
      (row - 6.5) * 0.835,
      0.795,
      0.1,
      0.83,
    );
const pantry = wall(10.05, -5.68, 4.8, 0);
for (let j = 0; j < 4; j++) {
  const x = 0.54 + j * 1.08;
  box(kitchen, aqua, x, 0.64, -4.63, 1.05, 1.25, 1.36);
  box(kitchen, finish.cabinet, x, 0.65, -3.94, 0.95, 1.08, 0.07);
  box(kitchen, ink, x, 0.99, -3.86, 0.36, 0.07, 0.07);
}
box(kitchen, paper, 2.16, 1.32, -4.59, 4.5, 0.17, 1.58);
// Enamel sink, faucet and dishes.
box(kitchen, chrome, 1.74, 1.42, -4.48, 1.11, 0.06, 0.85);
box(kitchen, 0x537789, 1.74, 1.46, -4.48, 0.93, 0.03, 0.66);
cyl(kitchen, chrome, 1.74, 1.82, -5, 0.06, 0.8);
box(kitchen, chrome, 1.74, 2.21, -4.81, 0.13, 0.13, 0.47);
for (let i = 0; i < 3; i++)
  cyl(kitchen, paper, 2.73, 1.45 + i * 0.08, -4.54, 0.37, 0.065);
box(pantry, finish.wood, -0.97, 2.8, 0.5, 2.45, 0.14, 0.72);
for (let i = 0; i < 3; i++)
  mug(pantry, -1.86 + i * 0.72, 2.88, 0.51, [rose, paper, blue][i]);
// Strawberry fridge, freezer seam, handles and little magnetic notes.
const fridge = group(kitchen, 3.73, 0, -4.45);
// Recessed shelves sit behind the hinged lower door.
box(fridge, rose, 0, 1.78, -0.21, 1.48, 3.55, 1.18);
box(fridge, paper, 0, 1.18, 0.4, 1.36, 2.16, 0.04);
for (const side of [-1, 1])
  box(fridge, rose, side * 0.7, 1.17, 0.59, 0.08, 2.26, 0.42);
box(fridge, rose, 0, 2.92, 0.58, 1.48, 1.26, 0.44);
for (const [i, y] of [0.14, 0.85, 1.56].entries()) {
  box(fridge, paper, 0, y, 0.61, 1.35, 0.07, 0.4);
  for (const x of [-0.39, 0, 0.39]) {
    cyl(fridge, [mint, gold, rose][i], x, y + 0.24, 0.6, 0.14, 0.41);
    cyl(fridge, ink, x, y + 0.47, 0.6, 0.095, 0.075);
    cyl(fridge, paper, x, y + 0.25, 0.6, 0.145, 0.14);
  }
}
const door = group(fridge, 0.71, 0, 0.9);
box(door, finish.accent, -0.71, 1.18, 0, 1.43, 2.19, 0.21);
box(door, paper, -1.21, 1.18, 0.15, 0.1, 0.65, 0.12);
box(door, paper, -0.58, 1.79, 0.12, 0.61, 0.68, 0.05).rotation.z = 0.16;
orb(door, gold, -0.59, 2.03, 0.17, 0.1, 0.1, 0.05);
box(fridge, finish.accent, 0, 2.93, 0.88, 1.43, 1.16, 0.23);
box(fridge, paper, -0.5, 2.93, 1.05, 0.1, 0.65, 0.12);
for (const k of [-1, 1])
  box(fridge, ink, k * 0.21, 2.98, 1.01, 0.09, 0.16, 0.06);
box(fridge, ink, 0, 2.84, 1.01, 0.16, 0.055, 0.05);
// Pickup counter. Handheld props are animated separately on the worker.
box(kitchen, finish.wood, 2.38, 0.57, -1.55, 4.15, 1.14, 1.2);
box(kitchen, finish.top, 2.38, 1.18, -1.55, 4.32, 0.16, 1.32);
for (let i = 0; i < 10; i++)
  box(kitchen, finish.counter, 0.48 + i * 0.42, 0.56, -0.94, 0.34, 1.05, 0.05);
const cooler = group(kitchen, 0.92, 1.27, -1.54);
box(cooler, paper, 0, 0.58, 0, 1, 1.16, 0.92);
box(cooler, blue, 0, 0.56, 0.47, 0.78, 0.61, 0.07);
cyl(cooler, 0x78c8fb, 0, 1.69, 0, 0.43, 1.08);
for (const y of [1.28, 2.04]) cyl(cooler, 0xb2eaff, 0, y, 0, 0.47, 0.09);
for (const k of [-1, 1])
  box(cooler, k === 1 ? rose : paper, k * 0.18, 0.81, 0.57, 0.17, 0.13, 0.2);
const cookies = [];
const tray = group(kitchen, 2.42, 1.26, -1.44);
cyl(tray, paper, 0, 0.05, 0, 0.6, 0.09);
for (const [x, z] of [
  [-0.25, -0.15],
  [0.24, -0.13],
  [0, 0.23],
]) {
  const cookie = group(tray, x, 0.16, z);
  cookies.push(cookie);
  cyl(cookie, 0xe99842, 0, 0, 0, 0.234, 0.135);
  for (const d of [-0.08, 0.08])
    box(cookie, soil, d, 0.072, d, 0.065, 0.02, 0.065);
}
box(kitchen, ink, 3.8, 1.79, -1.56, 1.02, 1.05, 0.77);
box(kitchen, rose, 3.8, 2.14, -1.46, 1.09, 0.46, 0.9);
box(kitchen, paper, 3.8, 1.34, -1.22, 1, 0.12, 0.71);
mug(kitchen, 3.8, 1.42, -1.04, paper);
const steam = Array.from({ length: 3 }, () =>
  orb(scene, 0xfff6db, 0, 0, 0, 0.075, 0.1),
);
function kettle(t) {
  steam.forEach((o, i) => {
    const f = (t * 0.7 + i / 3) % 1;
    o.position.set(11.45 + 0.12 * Math.sin(f * 6 + i), 1.84 + f * 1.08, -0.82);
    o.scale.setScalar(0.085 * Math.sin(f * Math.PI));
  });
}
// Round breakfast table and two stools, set back from the main aisle.
for (let j = 0; j < 7; j++)
  box(
    kitchen,
    j % 2 ? 0xffab85 : 0xffdc90,
    4.12,
    0.04,
    -0.33 + j * 0.22,
    1.23,
    0.025,
    0.22,
  );
const fruits = [];
const nook = group(kitchen, 2.37, 0, 4.18);
shadow(nook, 0, 0, 1.7);
cyl(nook, finish.wood, 0, 0.67, 0, 0.21, 1.3);
cyl(nook, finish.top, 0, 1.33, 0, 1.18, 0.2);
cyl(nook, paper, 0, 1.45, 0, 0.48, 0.09);
for (const k of [-1, 1]) {
  const x = k * 1.46;
  cyl(nook, finish.wood, x, 0.41, 0.27, 0.16, 0.82);
  cyl(nook, rose, x, 0.88, 0.27, 0.48, 0.23);
  mug(nook, k * 0.76, 1.43, 0.1, k === 1 ? mint : blue);
  const fruit = group(nook, 0.2 * k, 1.68, 0);
  fruits.push(fruit);
  orb(fruit, k === 1 ? 0xff7d63 : gold, 0, 0, 0, 0.2, 0.2);
  box(fruit, leaf, 0.03 * k, 0.21, 0, 0.13, 0.07, 0.07);
}
// Pick against the fixture's local bounds. Static meshes are batched later,
// so a hit on the counter must not activate every object with the same paint.
const fixtures = [];
function target(parent, name, x, y, z, w, h, d) {
  parent.updateWorldMatrix(true, false);
  const bounds = new T.Box3().setFromCenterAndSize(
    new T.Vector3(x, y, z),
    new T.Vector3(w, h, d),
  );
  fixtures.push({ name, bounds: bounds.applyMatrix4(parent.matrixWorld) });
}
function movable(root) {
  root.traverse((part) => {
    part.userData.personal = true;
    part.castShadow = false;
  });
  return root;
}
target(board, "Bulletin board", 0, 0, 0.18, 3.1, 2, 0.39);
target(fridge, "Fridge", 0, 1.78, 0.13, 1.52, 3.6, 1.9);
target(kitchen, "Sink", 1.74, 1.83, -4.57, 1.6, 1, 1.24);
target(cooler, "Water cooler", 0, 1.18, 0.05, 1.12, 2.44, 1.15);
target(tray, "Cookies", 0, 0.23, 0, 1.35, 0.68, 1.33);
target(kitchen, "Coffee machine", 3.8, 1.87, -1.45, 1.17, 1.34, 1.18);
target(nook, "Fruit bowl", 0, 0.99, 0, 3.63, 2, 2.3);

target(clock, "Clock", 0, 0, 0.08, 1.5, 1.5, 0.42);
const started = new Map();
export function playItem(name) {
  started.set(name, performance.now());
}
export const officeItems = fixtures.slice(1).map((o) => o.name);
const flyingNote = pins[0].clone();
scene.add(flyingNote);
flyingNote.visible = false;
const origin = new T.Vector3(),
  destination = new T.Vector3();
let pinCount = 0;
function layoutBoard() {
  const split = pinCount > 0 && currentDesign() !== "studio";
  wallArt.scale.set(split ? 0.49 : 1, split ? 0.59 : 1, 1);
  wallArt.position.x = split ? 0.66 : 0;
  pins.forEach((pin, i) => {
    pin.position.set(
      split ? -1.05 + (i % 2) * 0.58 : ((i % 3) - 1) * 0.82,
      split ? 0.51 - Math.floor(i / 2) * 0.51 : 0.35 - Math.floor(i / 3) * 0.71,
      0.14,
    );
    pin.scale.setScalar(split ? 0.72 : 1);
    pin.visible = i < pinCount;
  });
  pins[0].getWorldPosition(destination);
}
export function showPins(count, animate, index) {
  pinCount = count;
  layoutBoard();
  started.delete("Bulletin board");
  flyingNote.visible = false;
  if (!animate) return;
  const sender =
    minis.find((m) => m.index === index && m.p.visible) || pets[index];
  if (sender?.p.visible) {
    sender.p.getWorldPosition(origin);
    origin.y += sender.p.scale.y * 1.9;
    flyingNote.visible = true;
  }
  playItem("Bulletin board");
}
function deliverNote(f, reduce) {
  if (flyingNote.visible) {
    if (!f || reduce || f >= 0.73) flyingNote.visible = false;
    else {
      const u = f / 0.73,
        arc = Math.sin(Math.PI * u);
      flyingNote.position.lerpVectors(origin, destination, u);
      flyingNote.position.y += arc * 2.45;
      flyingNote.rotation.set(0, 0.62 * arc, Math.sin(3 * Math.PI * u) * 0.38);
      flyingNote.scale.setScalar(1 + 0.58 * arc);
    }
  }
  pins[0].visible = pinCount > 0 && !flyingNote.visible;
  const bounce = Math.max(0, (f - 0.73) / 0.27);
  pins[0].scale.setScalar(
    pins[1].scale.x * (1 + 0.4 * Math.sin(bounce * Math.PI)),
  );
}
const water = group(cooler, 0, 0, 0.61);
cyl(water, paper, -0.18, 0.33, 0, 0.145, 0.26);
cyl(water, 0x5cbef5, -0.18, 0.57, 0, 0.04, 0.23);
const bubbles = Array.from({ length: 5 }, () =>
  orb(water, 0xe1ffff, 0, 0, 0, 0.072, 0.072),
);
const spray = group(kitchen, 1.74, 1.51, -4.62);
cyl(spray, 0x83e4ff, 0, 0.33, 0, 0.05, 0.65);
const drops = Array.from({ length: 7 }, () =>
  orb(spray, 0x7bdfff, 0, 0, 0, 0.06, 0.075),
);
const brew = group(kitchen, 3.8, 1.86, -1.03);
cyl(brew, 0x923f25, 0, 0, 0, 0.04, 0.24);
const heart = group(brew);
for (const [i, w] of [0.58, 0.58, 0.39, 0.19].entries())
  box(heart, 0xff527e, 0, 0.12 - i * 0.11, 0, w, 0.12, 0.1);
for (const sign of [-1, 1])
  box(heart, 0xff527e, sign * 0.16, 0.22, 0, 0.18, 0.1, 0.1);
for (const prop of [
  minuteHand,
  hourHand,
  flyingNote,
  door,
  water,
  spray,
  brew,
  ...cookies,
  ...fruits,
  ...pins,
])
  movable(prop);

function animateItems(reduce) {
  const now = performance.now();
  // Manual clicks still respond when the demo clock is paused.
  function phase(name, duration = 2400) {
    if (!started.has(name)) return 0;
    const age = (now - started.get(name)) / duration;
    if (age >= 1) {
      started.delete(name);
      return 0;
    }
    return reduce ? 0.5 : Math.max(0.00001, age);
  }
  deliverNote(phase("Bulletin board", 1700), reduce);
  const turn = phase("Clock", 1450);
  const spin = reduce ? 0 : turn * turn * (3 - 2 * turn);
  const time = new Date();
  minuteHand.rotation.z = -2 * Math.PI * (time.getMinutes() / 60 + spin * 2);
  hourHand.rotation.z =
    -2 * Math.PI * ((time.getHours() + time.getMinutes() / 60) / 12 + spin);
  const open = phase("Fridge", 3200);
  door.rotation.y =
    1.68 * Math.sin((Math.min(1, open * 5, (1 - open) * 5) * Math.PI) / 2);
  const snack = phase("Cookies", 1550);
  cookies.forEach((cookie, i) => {
    const f = T.MathUtils.clamp((snack - i * 0.16) / 0.66, 0, 1);
    cookie.position.y = 0.16 + 3.6 * f * (1 - f);
    cookie.rotation.x = 2 * Math.PI * f;
  });
  const fruit = phase("Fruit bowl", 2150);
  fruits.forEach((item, i) => {
    const f = T.MathUtils.clamp((fruit - i * 0.18) / 0.82, 0, 1);
    item.position.y =
      1.68 + Math.abs(Math.sin(2 * Math.PI * f)) * (1.15 - f * 0.58);
    item.rotation.z = 2 * Math.PI * f * (i ? 1 : -1);
  });
  const pour = phase("Water cooler");
  water.visible = !!pour;
  bubbles.forEach((drop, i) => {
    const f = (pour * 1.6 + i / 5) % 1;
    drop.position.set(
      0.24 * Math.sin(i * 4 + pour * 7),
      1.24 + 0.91 * f,
      -0.21,
    );
    drop.scale.setScalar(0.096 * Math.sin(f * Math.PI));
  });
  const wash = phase("Sink");
  spray.visible = !!wash;
  drops.forEach((drop, i) => {
    const f = (wash * 5 + i / 7) % 1;
    drop.position.set(
      0.45 * f * Math.cos(i * 3),
      1.28 * f * (1 - f),
      0.34 * f * Math.sin(i * 3),
    );
  });
  const coffee = phase("Coffee machine");
  brew.visible = !!coffee;
  heart.position.set(0, 0.72 + coffee, 0.16);
  heart.scale.setScalar(Math.sin(Math.PI * coffee));
}

for (const [x, z, s] of [
  [-6.62, -4.55, 1.6],
  [-6.67, rowZ(1) + 1, 1.35],
]) {
  shadow(room, x, z, 0.75);
  plant(room, x, 0, z, s);
}
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
function soft(p, c, x, y, z, w, h, d, r = 0.12) {
  return mesh(p, new RoundedBoxGeometry(w, h, d, 1, r), c, x, y, z, 1, 1, 1);
}
const seats = [0, 1].flatMap((row) => columns.map((x) => [x, rowZ(row)]));
const colors = [0xff9873, 0xc9a1f9, 0xf48fb2, 0x73d4a7];
const terminals = [];
const swivels = [];
function terminal(pc, i) {
  // This canvas paints text only. It cannot execute terminal input.
  const screen = document.createElement("canvas");
  screen.width = 152;
  screen.height = 108;
  const ctx = screen.getContext("2d"),
    map = new T.CanvasTexture(screen);
  map.colorSpace = T.SRGBColorSpace;
  map.magFilter = map.minFilter = T.NearestFilter;
  map.generateMipmaps = false;
  const bg = ["#233753", "#372758", "#1e4156", "#163d43"][i % 4];
  const panel = new T.MeshBasicMaterial({ map });
  const display = mesh(
    pc,
    new T.PlaneGeometry(1.025, 0.72),
    panel,
    0,
    0.78,
    0.615,
    1,
    1,
    1,
  );
  display.castShadow = false;
  const commands = [
    "npm build",
    "draw sky",
    "git diff",
    "npm test",
    "fmt src",
    "run lint",
  ];
  let last;
  terminals[i] = (typing, t, feed, demo) => {
    const frame = typing ? Math.floor(t * 6) + i * 27 : -1;
    // Snapshots are replaced on each update. Reuse the texture between polls.
    const key = feed || (demo ? "demo" : "live") + frame;
    if (last === key) return;
    last = key;
    if (monitorText(feed)) {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, screen.width, screen.height);
      ctx.font = "bold 15px monospace";
      const rows = monitorRows(feed);
      rows.forEach(([value, color], j) => {
        ctx.fillStyle = color;
        ctx.fillText(value, 5, 18 + j * 20, 142);
      });
      if (rows.length < 5 && !Number.isInteger(feed.exitCode)) {
        ctx.fillStyle = "#86ffe2";
        ctx.fillRect(5, 8 + rows.length * 20, 8, 11);
      }
      map.needsUpdate = true;
      return;
    }
    ctx.setTransform(2, 0, 0, 2, 0, 0);
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 76, 54);
    ctx.font = "bold 10px monospace";
    const line = (y, s, color = "#86ffe2") => {
      ctx.fillStyle = color;
      ctx.fillText(s, 4, y);
    };
    line(11, "> pipshift", "#fff4a2");
    if (typing && !demo) {
      line(26, "working…");
      ctx.fillRect(4, 36, 5 + (frame % 16) * 4, 5);
    } else if (typing) {
      const cmd = commands[Math.floor(frame / 30) % commands.length],
        step = frame % 30;
      line(23, "$ " + cmd.slice(0, step) + (step < cmd.length ? "_" : ""));
      if (step > cmd.length) {
        line(35, step >= 25 ? "OK!" : "running...", "#fff");
        ctx.fillRect(4, 40, Math.min(66, (step - cmd.length) * 4), 6);
      }
    } else {
      line(26, "ready");
      line(40, "$ _", "#fff");
    }
    map.needsUpdate = true;
  };
}

const furnishings = [];
function accessories(p, i, panels, cup) {
  const g = group(p, 1.59, 1.2, -0.95);
  const models = {};
  function make(name) {
    const o = group(g);
    if (name === "plant") plant(o, 0, 0, 0, 1.05, cup);
    if (name === "flowers") {
      cyl(o, cup, 0, 0.21, 0, 0.25, 0.42);
      for (const k of [-1, 0, 1]) {
        const y = k === 0 ? 1.15 : 0.89;
        cyl(o, leaf, k * 0.19, 0.54, 0, 0.035, 0.74);
        for (let n = 0; n < 6; n++) {
          const r = (n * Math.PI) / 3;
          orb(
            o,
            k === 0 ? rose : paper,
            k * 0.26 + 0.15 * Math.sin(r),
            y + 0.15 * Math.cos(r),
            0,
            0.105,
            0.11,
          );
        }
        orb(o, gold, k * 0.26, y, 0.08, 0.12, 0.12);
      }
    }
    if (name === "lamp") {
      cyl(o, cup, 0, 0.06, 0, 0.34, 0.12);
      cyl(o, wood, 0, 0.55, 0, 0.055, 1);
      orb(o, lit(0xfff6b3), 0, 0.82, 0, 0.26, 0.24);
      mesh(
        o,
        new T.CylinderGeometry(0.23, 0.47, 0.5, 8),
        0xffbc56,
        0,
        1.11,
        0,
        1,
        1,
        1,
      );
      cyl(o, paper, 0, 0.88, 0, 0.47, 0.07);
    }
    if (name === "rocket") {
      cyl(o, paper, 0, 0.72, 0, 0.26, 0.92);
      mesh(o, new T.ConeGeometry(0.27, 0.46, 8), rose, 0, 1.39, 0, 1, 1, 1);
      for (const k of [-1, 1])
        box(o, rose, k * 0.28, 0.26, 0, 0.17, 0.49, 0.23).rotation.z = k * 0.29;
      orb(o, ink, 0.08, 0.85, 0.22, 0.155, 0.16, 0.09);
      orb(o, blue, 0.09, 0.86, 0.26, 0.11, 0.11, 0.08);
    }
    if (name === "cat") {
      // A tiny calico with tucked paws and a raised tail.
      o.rotation.y = 0.32;
      soft(o, paper, 0, 0.32, 0, 0.78, 0.64, 0.62, 0.13);
      soft(o, paper, 0, 0.83, 0.06, 0.91, 0.65, 0.69, 0.12);
      for (const side of [-1, 1]) {
        box(
          o,
          side === -1 ? gold : ink,
          side * 0.29,
          1.19,
          0.08,
          0.25,
          0.28,
          0.32,
        );
        box(o, rose, side * 0.29, 1.21, 0.25, 0.13, 0.13, 0.04);
        box(o, ink, side * 0.21, 0.85, 0.41, 0.08, 0.14, 0.03);
        box(o, rose, side * 0.33, 0.74, 0.41, 0.12, 0.06, 0.03);
        soft(o, paper, side * 0.24, 0.11, 0.31, 0.22, 0.21, 0.22, 0.05);
      }
      box(o, soil, 0, 0.75, 0.42, 0.09, 0.06, 0.03);
      box(o, cup, 0, 0.5, 0, 0.81, 0.12, 0.65);
      box(o, gold, 0, 0.44, 0.36, 0.14, 0.14, 0.06);
      box(o, gold, 0.45, 0.34, -0.1, 0.14, 0.51, 0.14).rotation.z = -0.25;
      box(o, ink, 0.51, 0.62, -0.1, 0.14, 0.16, 0.14);
    }
    if (name === "planet") {
      cyl(o, cup, 0, 0.07, 0, 0.35, 0.14);
      cyl(o, gold, 0, 0.4, 0, 0.05, 0.66);
      const planet = group(o, 0, 0.92, 0);
      planet.rotation.z = 0.42;
      orb(planet, 0x9673ed, 0, 0, 0, 0.44, 0.42);
      cyl(planet, 0xf9c78d, 0, 0, 0, 0.66, 0.066);
      cyl(planet, 0xff94c6, 0, 0.17, 0, 0.41, 0.08);
      orb(planet, paper, -0.19, 0.27, 0.25, 0.07, 0.07);
    }
    if (name === "arcade") {
      o.rotation.y = 0.36;
      box(o, ink, 0, 0.68, 0, 0.86, 1.36, 0.55);
      box(o, cup, 0, 1.29, 0.09, 0.96, 0.22, 0.79);
      box(o, gold, 0, 1.29, 0.5, 0.58, 0.077, 0.04);
      box(o, 0x282245, 0, 0.88, 0.28, 0.71, 0.46, 0.05);
      box(o, mint, 0, 0.89, 0.32, 0.37, 0.17, 0.03);
      for (const side of [-1, 1]) {
        box(o, mint, side * 0.2, 0.77, 0.32, 0.09, 0.1, 0.03);
        box(o, ink, side * 0.09, 0.9, 0.34, 0.056, 0.06, 0.02);
      }
      box(o, cup, 0, 0.5, 0.19, 0.96, 0.18, 0.93);
      cyl(o, paper, -0.24, 0.68, 0.5, 0.035, 0.18);
      orb(o, rose, -0.24, 0.78, 0.5, 0.094, 0.094);
      for (const x of [0.12, 0.3]) cyl(o, gold, x, 0.62, 0.51, 0.065, 0.07);
    }
    if (name === "aquarium") {
      box(o, 0x68cfde, 0, 0.56, 0, 1.11, 0.95, 0.62);
      for (const y of [0.07, 1.02]) box(o, ink, 0, y, 0, 1.2, 0.13, 0.7);
      orb(o, 0xff8336, 0.05, 0.56, 0.33, 0.25, 0.15, 0.08);
      box(o, gold, -0.26, 0.55, 0.34, 0.18, 0.18, 0.05).rotation.z = 0.78;
      box(o, ink, 0.19, 0.6, 0.41, 0.05, 0.05, 0.04);
      for (let n = 0; n < 3; n++)
        orb(o, paper, 0.34 + n * 0.053, 0.69 + n * 0.09, 0.35, 0.038, 0.04);
    }
    o.traverse((m) => {
      m.userData.personal = true;
      m.castShadow = false;
    });
    return o;
  }
  let previous, owner, changed;
  furnishings[i] = (agent, t, reduce) => {
    const { item, mug, color } = styleFor(agent);
    panels.color.set(deskColors[color]);
    cup.color.set(deskColors[mug]);
    if (agent && owner === agent.id && item !== previous) changed = t;
    if (owner !== agent?.id || reduce) changed = undefined;
    owner = agent?.id;
    if (changed != null) {
      const f = Math.min(1, (t - changed) / 0.48);
      g.scale.setScalar(1 - 0.55 * (1 - f) * Math.cos(f * Math.PI * 2));
      if (f === 1) changed = undefined;
    } else g.scale.setScalar(1);
    if (item === previous) return;
    if (models[previous]) models[previous].visible = false;
    if (item !== "none") {
      models[item] ??= make(item);
      models[item].visible = true;
    }
    previous = item;
  };
}

function desk(x, z, i, owner = room) {
  const p = group(owner, x, 0, z),
    c = colors[i % 4];
  p.scale.x = 0.95;
  shadow(p, 0, 0, 2.72, 1.63);
  const wallColor = mat(paper).clone(),
    cup = mat(paper).clone();
  for (const [u, v, w, d] of [
    [0, -1.45, 4.64, 0.17],
    [-2.26, -0.03, 0.17, 2.98],
    [2.26, -0.65, 0.17, 1.63],
  ]) {
    box(p, wallColor, u, 0.98, v, w, 1.95, d);
    box(p, finish.frame, u, 1.97, v, w + 0.05, 0.09, d + 0.05);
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
  box(p, finish.wood, -1.04, 0.57, 0.02, 1.97, 1.09, 1.64);
  for (let j = 0; j < 2; j++) {
    box(p, finish.top, -1.04, 0.33 + j * 0.48, 0.86, 1.89, 0.425, 0.04);
    box(p, finish.wood, -1.04, 0.37 + j * 0.48, 0.9, 0.41, 0.073, 0.07);
  }
  box(p, finish.top, -1.05, 1.14, 0, 2.18, 0.19, 2.2);
  box(p, 0xffe3af, 0, 1.1, -0.94, 4.35, 0.16, 0.73);
  accessories(p, i, wallColor, cup);
  books(p, 0.42, 1.18, -1, 3);
  const pc = group(p, -1.22, 1.25, -0.16);
  pc.rotation.y = 0.98;
  box(pc, paper, 0, 0.09, 0, 1.21, 0.18, 0.86);
  soft(pc, 0xead6bc, 0, 0.71, -0.12, 1.24, 1.12, 1);
  soft(pc, paper, 0, 0.72, 0.32, 1.4, 1.21, 0.42);
  soft(pc, ink, 0, 0.78, 0.54, 1.17, 0.86, 0.085, 0.06);
  soft(
    pc,
    lit([0x5398af, 0x7764a1, 0x538da0, 0x478e86][i % 4]),
    0,
    0.78,
    0.59,
    1.03,
    0.73,
    0.034,
    0.04,
  );
  terminal(pc, i);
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
  mug(p, -1.68, 1.25, 0.8, cup);
  // Share the robot's pivot without inheriting the desk's horizontal scale.
  const chair = group(owner, x + chairX, 0, z + chairZ);
  for (let j = 0; j < 5; j++) {
    const leg = group(chair);
    leg.rotation.y = j * 1.26;
    box(leg, ink, 0, 0.21, 0.32, 0.08, 0.09, 0.61);
    orb(leg, ink, 0, 0.12, 0.57, 0.12, 0.12);
  }
  cyl(chair, ink, 0, 0.45, 0, 0.12, 0.57);
  const swivel = group(chair);
  swivels[i] = swivel;
  swivel.rotation.y = 0.52;
  for (const { y, z, width, height, depth } of [cushion, backrest])
    soft(swivel, c, 0, y, z, width, height, depth, Math.min(0.12, depth / 2));
  // The seat and back move. Only the wheeled base belongs in the baked shadow.
  swivel.traverse((part) => {
    part.userData.personal = true;
    part.castShadow = false;
  });
}
import palettes from "./harnesses.json";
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
const pats = new Map();
export function pat(a) {
  pats.set(a.id, performance.now());
}
function affection(worker, a, reduce) {
  const { head, eyes, p } = worker;
  head.rotation.y = 0;
  if (worker.hearts) worker.hearts.visible = false;
  if (!pats.has(a.id)) return;
  const age = (performance.now() - pats.get(a.id)) / 1600;
  if (age >= 1) {
    pats.delete(a.id);
    return;
  }
  if (!worker.hearts) {
    const hearts = (worker.hearts = group(p));
    for (let j = 0; j < 3; j++) {
      const heart = group(hearts);
      const c = lit(j === 1 ? 0xff417a : 0xff83a0);
      for (const k of [-1, 1])
        box(heart, c, k * 0.123, 0.13, 0, 0.19, 0.13, 0.08);
      for (let i = 0; i < 3; i++)
        box(heart, c, 0, 0.03 - 0.097 * i, 0, 0.52 - 0.17 * i, 0.105, 0.08);
      box(heart, paper, -0.135, 0.115, 0.05, 0.08, 0.08, 0.025);
    }
    hearts.traverse((o) => (o.castShadow = false));
  }
  const hearts = worker.hearts;
  hearts.visible = true;
  hearts.rotation.y = 0.64 - p.rotation.y;
  hearts.children.forEach((heart, j) => {
    const f = reduce ? 0.5 : Math.min(1, Math.max(0, (age - j * 0.11) * 1.29));
    heart.position.set(
      (j - 1) * (0.6 + 0.49 * f),
      worker.body.position.y + 3.12 + f * 1.28 + (j % 2) * 0.37,
      0.24,
    );
    heart.scale.setScalar((j === 1 ? 1.45 : 1) * Math.sin(f * Math.PI));
  });
  if (!reduce) {
    head.rotation.z = 0.24 * Math.sin(age * 16);
    head.rotation.x = 0.2 * Math.sin(age * 19);
    head.rotation.y =
      Math.sin(Math.PI * age) *
      Math.atan2(Math.sin(0.64 - p.rotation.y), Math.cos(0.64 - p.rotation.y));
  }
  for (const e of eyes) e.scale.y = 0.16;
}

function pet(i) {
  const [x, z] = seats[i],
    p = group(scene, x + chairX, 0, z + chairZ),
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
  for (let j = -1; j <= 1; j++)
    box(head, ink, 0.18 * j, 0, -0.655, 0.085, 0.32, 0.039);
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
seats.forEach(([x, z], i) => desk(x, z, i));
// Render the actual dressed model into the wardrobe swatch before the room.
let fitting, portrait;
export function tryOn(canvas, agent, data, angle = 0.3) {
  fitting = canvas ? { canvas, agent, data: { ...data }, angle } : null;
}
function showOutfit() {
  if (!fitting) return;
  const { canvas: sample, agent, data, angle } = fitting;
  fitting = null;
  if (!sample.isConnected) return;
  if (!portrait) {
    const studio = new T.Scene(),
      model = pet(0);
    studio.add(model.p, new T.HemisphereLight(0xfffaff, 0xffdeec, 2.35));
    const lamp = new T.DirectionalLight(0xfff7ed, 1.95);
    lamp.position.set(3, 7, 4);
    studio.add(lamp);
    model.p.position.set(0, 0, 0);
    model.body.position.y = -0.58;
    model.feet.forEach((f) => (f.position.y = 0.2));
    model.hands.forEach((h, i) => h.position.set(i ? 0.67 : -0.67, 1.16, 0.23));
    const lens = new T.OrthographicCamera(-2, 2, 2, -2, 0.1, 40);
    lens.position.set(0, 3.25, 9);
    lens.lookAt(0, 1.39, 0);
    portrait = { studio, model, lens };
  }
  const { studio, model, lens } = portrait;
  model.dress(agent, data);
  model.p.rotation.y = angle;
  const side = Math.min(canvas.width, canvas.height);
  gl.setViewport(0, 0, side, side);
  gl.render(studio, lens);
  sample.getContext("2d").clearRect(0, 0, sample.width, sample.height);
  sample
    .getContext("2d")
    .drawImage(
      canvas,
      0,
      canvas.height - side,
      side,
      side,
      0,
      0,
      sample.width,
      sample.height,
    );
  gl.setViewport(0, 0, canvas.width, canvas.height);
}

const pets = seats.map((_, i) => pet(i));
const minis = [];
const annex = [],
  departures = [];
let extraRows = 0;
function fitOffice(count) {
  const required = Math.ceil(Math.max(0, count - 4) / 2);
  if (required === extraRows) return;
  if (required < extraRows && departures.some((d) => d.active)) return;
  while (annex.length < required) {
    const depth = pitch;
    const z = rowZ(annex.length + 2);
    const wallCenter = floorEnd + (annex.length + 0.5) * depth;
    const row = group(scene);
    annex.push(row);
    const extension = wall(-7.49, wallCenter, depth, Math.PI / 2, row);
    windowPane(extension, 0, 3.8);
    interior.floor(row, wallCenter, depth, 1);
    box(row, finish.base, 0, -0.56, wallCenter, 15.25, 0.28, depth);
    box(row, finish.edge, 0, -0.34, wallCenter, 15.48, 0.38, depth);
    box(row, finish.lip, 0, -0.14, wallCenter, 15.55, 0.19, depth);
    for (let j = 0; j < 13; j++)
      box(
        row,
        j % 2 ? 0xffcc98 : 0xf7c28f,
        0,
        -0.045,
        wallCenter + ((j - 6) * depth) / 13,
        15.3,
        0.09,
        depth / 13 - 0.012,
      );
    for (const x of columns) {
      const i = seats.length;
      seats.push([x, z]);
      desk(x, z, i, row);
      const worker = pet(i);
      worker.p.traverse((o) => (o.castShadow = false));
      pets.push(worker);
    }
    if (annex.length % 2 === 0) plant(row, -6.64, 0, z + 1, 1.13);
  }
  annex.forEach((row, i) => (row.visible = i < required));
  extraRows = required;
  gl.shadowMap.needsUpdate = true;
  resize();
}
let movement = new OfficeTraffic();
const arrivals = new Map();
export function enter(rows) {
  for (const a of rows) arrivals.set(a.id, true);
}
function place(worker, actor, dt, reduce) {
  worker.p.visible = actor.visible;
  worker.p.position.copy(actor.position);
  if (actor.angle != null) face(worker.p, actor.angle, dt, reduce);
}
// The seat may belong to the previous roster slot during a move or exit.
function seatWorker(worker, actor, index) {
  sit(worker, actor);
  if (actor.scale !== 1) return;
  const home = actor.from ?? actor.home;
  if (!actor.position.equals(home)) return;
  const i =
    pets[index]?.home === home ? index : pets.findIndex((w) => w.home === home);
  if (i >= 0) swivels[i].rotation.y = worker.p.rotation.y;
}
function cheerPose(worker, age, clap, t, mini = false) {
  const { p, body, head, hands, feet, eyes } = worker;
  if (worker.stars) worker.stars.visible = false;
  if (worker.clapMarks) worker.clapMarks.visible = false;
  if (age == null && !clap) return;
  const waving = age != null;
  const swing = Math.sin(t * 9),
    beat = Math.abs(Math.sin(t * 10));
  if (waving) {
    const rise = mini ? 0.32 : 0.39;
    const spring = Math.sin(Math.min(age * 5, 1) * Math.PI) * 0.25;
    const lift = rise + spring + 0.065 * Math.max(0, swing);
    body.position.y = (mini ? -0.58 : 0) + lift;
    feet.forEach((f) => {
      f.position.y = (mini ? 0.2 : 0.76) + lift;
      f.position.z = 0.11;
    });
    head.rotation.z = 0.12 * swing;
    head.rotation.x = -0.09;
    worker.mouth.scale.y = 1.8;
    if (!worker.stars) {
      const stars = (worker.stars = group(p));
      for (let i = 0; i < 6; i++) {
        const star = group(stars);
        const c = [gold, rose, mint][i % 3];
        box(star, c, 0, 0, 0, 0.1, 0.31, 0.06);
        box(star, c, 0, 0, 0, 0.28, 0.1, 0.06);
      }
    }
    worker.stars.visible = true;
    worker.stars.children.forEach((star, i) => {
      const f = (age * 0.83 + i / 6) % 1;
      star.position.set((i % 2 ? 1 : -1) * (0.84 + f * 0.67), 2 + f * 1.33, 0);
      star.scale.setScalar(0.12 + 0.85 * Math.sin(f * Math.PI));
      star.rotation.z = f * 2 + i;
    });
  } else {
    head.rotation.x = 0.12 * beat;
    body.position.y += 0.09 * beat;
    // Two little pixel ticks pop out on contact.
    if (!worker.clapMarks) {
      const marks = (worker.clapMarks = group(body, 0, 1.56, 1.06));
      for (const k of [-1, 1])
        box(marks, gold, k * 0.31, 0.06, 0, 0.11, 0.31, 0.1).rotation.z =
          -k * 0.82;
    }
    worker.clapMarks.visible = beat < 0.54;
    worker.clapMarks.scale.setScalar(1.2 - beat);
  }
  hands.forEach((hand, j) => {
    const k = j ? 1 : -1;
    if (waving)
      hand.position.set(k * 1.08 + swing * 0.16, 2.48 + 0.32 * k * swing, 0.32);
    else hand.position.set(k * (0.18 + 0.44 * beat), 1.5 + 0.09 * beat, 0.78);
    eyes[j].scale.y = 0.86;
  });
}
function applauseFor(a, t) {
  const cheer = completions.cheer;
  return (
    cheer &&
    cheer.id !== a.id &&
    t - cheer.started < 2.55 &&
    a.state !== "idle" &&
    a.state !== "done"
  );
}

export function leave(indices) {
  for (const index of indices) {
    arrivals.delete(index.agent.id);
    const actor = movement.depart(index.agent.id);
    if (!actor) continue;
    let d = departures.find((d) => !d.active);
    if (!d) {
      d = pet(0);
      departures.push(d);
    }
    d.active = true;
    d.dress(index.agent);
    d.p.visible = true;
    d.actor = actor;
    d.p.scale.setScalar(actor.scale);
    d.p.position.copy(actor.position);
  }
}
function exits(t, dt, reduce) {
  for (const d of departures) {
    if (!d.active) continue;
    const a = d.actor;
    movement.update(a, a.home, null, dt, reduce);
    place(d, a, dt, reduce);
    d.active = a.visible;
    if (!d.active) continue;
    const stride = a.angle == null ? 0 : Math.sin(t * 14);
    d.body.position.y = -0.57 + 0.12 * Math.abs(stride);
    // Look back and wave goodbye on the way through the doorway.
    const goodbye =
      a.leg === "out" && a.position.x > (a.home.z < 0 ? 9.4 : 4.95);
    d.head.rotation.y = goodbye ? -0.9 : 0;
    d.hands[0].position.set(
      -0.93,
      goodbye ? 2.34 + 0.28 * Math.sin(13 * t) : 1.25,
      0.34,
    );
    if (!goodbye) d.hands[0].position.x = -0.46;
    d.feet.forEach((f, i) => {
      f.position.y = 0.2;
      f.position.z = 0.26 * stride * (i ? 1 : -1);
    });
    seatWorker(d, a);
  }
}
let outing = null;
const seenBreaks = new Map();
function breaks(agents, groups, t) {
  if (outing) {
    const { i, id, uid, arrival } = outing;
    const a = agents[i];
    if (
      !a ||
      a.id !== uid ||
      a.outing?.id !== id ||
      a.question ||
      a.meeting ||
      a.talkingTo != null ||
      groups[i].length > 1 ||
      (arrival != null && t >= arrival + 4) ||
      a.state === "idle" ||
      a.state === "done"
    )
      outing = null;
  }
  if (outing) return;
  const i = agents.findIndex(
    (a, j) =>
      a.outing?.id &&
      seenBreaks.get(a.id) !== a.outing.id &&
      !a.question &&
      !a.meeting &&
      a.talkingTo == null &&
      groups[j].length === 1 &&
      !visits.has(j) &&
      !arrivals.has(a.id) &&
      inProgress(a),
  );
  if (i >= 0) {
    const { id, kind } = agents[i].outing;
    seenBreaks.set(agents[i].id, id);
    const snack = kind === "snack";
    const path = kitchenPath(pets[i].home, snack);
    outing = {
      i,
      id,
      uid: agents[i].id,
      path,
      snack,
    };
  }
}

// A manager keeps a small, animated crew by the cubicle even while visiting a peer.
function drawMinis(agents, slots, t, dt, reduce) {
  let used = 0;
  for (let i = 0; i < agents.length; i++) {
    const manager = agents[i];
    if (manager.parentId != null) break;
    const crew = agents.filter((a) => a.parentId === manager.id);
    crew.forEach((a) => {
      if (!minis[used]) {
        const m = pet([3, 1, 2, 0][used % 4]);
        m.p.scale.setScalar(0.52);
        m.p.traverse((o) => (o.castShadow = false));
        minis.push(m);
      }
      const m = minis[used++];
      m.index = agents.indexOf(a);
      m.dress(a);
      const { bay, slot } = slots.get(a.id);
      const home = miniHome(seats[bay], slot);
      const actor =
        movement.actors.get(a.id) ??
        movement.add(a.id, home, 0.52, arrivals.has(manager.id));
      if (actor.visible || !arrivals.has(manager.id))
        movement.update(actor, home, null, dt, reduce);
      place(m, actor, dt, reduce);
      const s = reduce ? 0 : t + used * 1.2;
      const members = [manager, ...crew];
      const peers = members.filter(
        (b) =>
          b !== a &&
          (a.talkingTo === b.id ||
            b.talkingTo === a.id ||
            (a.meeting && a.meeting === b.meeting)),
      );
      const dest = new T.Vector3(seats[bay][0] - 1.18, 0, seats[bay][1] - 0.16);
      const wave = m.p.visible && !actor.leg ? completions.wave(a, t) : null;
      const sleeping =
        m.p.visible &&
        !actor.leg &&
        wave == null &&
        !peers.length &&
        (a.state === "idle" || a.state === "done");
      const pose = deskPose(a, peers.length > 0 || pats.has(a.id));
      if (!actor.leg)
        m.p.rotation.y =
          pose === "typing"
            ? Math.atan2(dest.x - m.p.position.x, dest.z - m.p.position.z)
            : 0.52;
      m.body.position.y =
        -0.58 + (sleeping ? 0.045 * Math.sin(s * 1.8) : 0.08 * Math.sin(s * 5));
      m.head.rotation.z = (pose === "thinking" ? 0.21 : 0.04) * Math.sin(s * 2);
      m.feet.forEach((f, k) => {
        f.position.y = 0.2;
        f.position.z = actor.leg ? 0.26 * Math.sin(s * 14 + k * Math.PI) : 0.31;
      });
      m.head.rotation.x = pose === "thinking" ? -0.14 : 0;
      m.mouth.scale.y = 1;
      m.hands.forEach((h, k) =>
        h.position.set(
          k ? 0.47 : -0.47,
          1.3 +
            (pose === "typing"
              ? 0.21 * Math.sin(s * 10 + k * 3)
              : pose === "thinking" && k
                ? 0.36
                : 0.04),
          0.49,
        ),
      );
      m.eyes.forEach((e) => (e.scale.y = sleeping || s % 3.8 > 3.66 ? 0.1 : 1));
      if (wave != null) m.p.rotation.y = 0.62;
      cheerPose(
        m,
        reduce && wave != null ? 1 : wave,
        !reduce && applauseFor(a, t),
        s,
        true,
      );
      affection(m, a, reduce);
      snore(m, sleeping, s, reduce);
    });
  }
  for (let i = used; i < minis.length; i++) minis[i].p.visible = false;
  // Mini conversations use their actual positions in the aisle.
  const family = new Map();
  const included = agents.map((a, i) =>
    a.parentId == null ? pets[i] : minis.find((m) => m.index === i),
  );
  const celebrated =
    included[agents.findIndex((a) => a.id === completions.cheer?.id)];
  for (const [i, a] of agents.entries()) {
    if (
      a.state === "done" ||
      !included[i].p.visible ||
      movement.actors.get(a.id)?.leg
    )
      continue;
    if (a.parentId != null && !reduce && celebrated && applauseFor(a, t)) {
      const delta = celebrated.p.position.clone().sub(included[i].p.position);
      included[i].p.rotation.y = Math.atan2(delta.x, delta.z);
      continue;
    }
    const meeting = agents
      .map((b, j) => j)
      .filter((j) => {
        const b = agents[j];
        return (
          i !== j &&
          b.state !== "done" &&
          (a.parentId != null || b.parentId != null) &&
          (a.talkingTo === b.id ||
            b.talkingTo === a.id ||
            (a.meeting && a.meeting === b.meeting))
        );
      });
    if (!meeting.length) continue;
    const point = meeting
      .reduce((v, j) => v.add(included[j].p.position), new T.Vector3())
      .multiplyScalar(1 / meeting.length);
    if (a.parentId != null) {
      point.sub(included[i].p.position);
      included[i].p.rotation.y = Math.atan2(point.x, point.z);
    } else family.set(i, point);
  }
  return family;
}
// Only the stationary room casts into the baked shadow map.
for (const { p } of pets) p.traverse((o) => (o.castShadow = false));
// Batch repeated geometry so the little details cost very few draw calls.
function batch(root) {
  root.updateWorldMatrix(true, true);
  const inverse = root.matrixWorld.clone().invert();
  const batches = new Map();
  root.traverse((o) => {
    if (!o.isMesh || o.material.transparent || o.userData.personal) return;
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
      b.setMatrixAt(i, o.matrixWorld.clone().premultiply(inverse));
      o.removeFromParent();
    });
    b.castShadow = b.receiveShadow = true;
    root.add(b);
  }
}
batch(room);
if (!preview) changeDesign(savedDesign());
gl.shadowMap.autoUpdate = false;
gl.shadowMap.needsUpdate = true;
let zoom = 1,
  dx = 0,
  dy = 0,
  w,
  h;
export function resize(factor = 1, x = 0, y = 0) {
  zoom =
    factor === 0 ? 1 : Math.min(2.7 + extraRows, Math.max(0.78, zoom * factor));
  w = innerWidth;
  h = innerHeight;
  const clamp = (a, n) => Math.min(n, Math.max(-n, a));
  dx = factor === 0 ? 0 : clamp(dx + x, w * 0.42 * zoom);
  dy = factor === 0 ? 0 : clamp(dy + y, h * 0.42 * zoom);
  const scale = preview
    ? Math.max(28.5 / w, 18.5 / h)
    : Math.max(
        (28.5 + extraRows * pitch * 0.6) / w,
        (18 + extraRows * pitch * 0.42) / (h - (w < 650 ? 144 : 128)),
      ) / zoom;
  const mid = centerZ + (extraRows * pitch) / 2,
    dist = 1 + extraRows * 0.4;
  camera.far = 100 * dist;
  const centerX = 2.38;
  camera.position.set(centerX + 12 * dist, 12.3 * dist, mid + 16 * dist);
  camera.lookAt(centerX, 0, mid);
  const u = -dx * scale,
    v = preview ? 2.1 : 1.85 + dy * scale;
  Object.assign(camera, {
    left: u - (w * scale) / 2,
    right: u + (w * scale) / 2,
    bottom: v - (h * scale) / 2,
    top: v + (h * scale) / 2,
  });
  camera.updateProjectionMatrix();
  camera.updateMatrixWorld();
  const r = Math.min(0.93, 715 / w, 610 / h);
  if (canvas.width !== Math.round(w * r) || canvas.height !== Math.round(h * r))
    gl.setSize(Math.round(w * r), Math.round(h * r), false);
}
resize();
window.addEventListener("resize", () => resize());
const ray = new T.Raycaster();
export function hit(x, y) {
  ray.setFromCamera(new T.Vector2((2 * x) / w - 1, 1 - (2 * y) / h), camera);
  const models = [...minis, ...pets].filter((a) => a.p.visible);
  const o = ray.intersectObjects(models.map((a) => a.p)).find((hit) => {
    for (let obj = hit.object; obj; obj = obj.parent)
      if (!obj.visible) return false;
    return true;
  })?.object;
  const mini = minis.find((m) => o && m.p.getObjectById(o.id));
  if (mini) return mini.index;
  if (o) return pets.findIndex((a) => a.p.getObjectById(o.id));
  let closest = Infinity,
    item = -1;
  const point = new T.Vector3();
  for (const { name, bounds } of fixtures) {
    if (!ray.ray.intersectBox(bounds, point)) continue;
    const distance = point.distanceToSquared(ray.ray.origin);
    if (distance < closest) {
      closest = distance;
      item = name;
    }
  }
  return item;
}
function position(el, p, y, rise = 0) {
  const v = p.clone();
  v.y += y;
  v.project(camera);
  el.style.left = Math.round(((v.x + 1) * w) / 2) + "px";
  el.style.top = Math.round(((1 - v.y) * h) / 2 - rise) + "px";
  el.style.zIndex = Math.round(20 + v.y * -8);
}
const visits = new Map();
export function reset() {
  arrivals.clear();
  visits.clear();
  outing = null;
  seenBreaks.clear();
  movement = new OfficeTraffic();
  for (const d of departures) d.active = d.p.visible = false;
}
// Collect conversation links into groups, including many people addressing one peer.
function meetings(agents) {
  const groups = agents.map((a, i) => new Set([i]));
  for (const [i, a] of agents.entries()) {
    for (const [j, b] of agents.entries()) {
      if (a.state === "done" || b.state === "done") continue;
      if (a.talkingTo !== b.id && !(a.meeting && a.meeting === b.meeting))
        continue;
      const members = new Set([...groups[i], ...groups[j]]);
      for (const k of members) groups[k] = members;
    }
  }
  return groups.map((set) => Array.from(set).sort((a, b) => a - b));
}
function face(model, target, dt, reduce) {
  const d = target - model.rotation.y;
  model.rotation.y +=
    Math.atan2(Math.sin(d), Math.cos(d)) *
    (reduce ? 1 : 1 - Math.exp(-10 * dt));
}
export function draw(all, t, dt, labels, reduce, demo) {
  kettle(reduce ? 0 : t);
  animateItems(reduce);
  const { managers: agents, slots, desks } = layout(all);
  // Keep the floor beneath the last traveler until their row is empty.
  let needed = desks;
  const ids = new Set(all.map((a) => a.id));
  for (const [id, a] of movement.actors) {
    if (!ids.has(id) || a.scale !== (slots.has(id) ? 0.52 : 1)) {
      movement.traffic.remove(a);
      movement.actors.delete(id);
      continue;
    }
    const z = Math.max(
      a.position.z,
      a.home.z,
      a.from?.z ?? 0,
      ...(a.visit?.path.map((p) => p.z) ?? []),
    );
    if (z > floorEnd)
      needed = Math.max(needed, 4 + 2 * Math.ceil((z - floorEnd) / pitch));
  }
  fitOffice(needed);
  for (const swivel of swivels) swivel.rotation.y = 0;
  exits(t, dt, reduce);
  const arriving = new Set();
  visits.clear();
  for (const [i, a] of agents.entries()) {
    const home = pets[i].home;
    const actor =
      movement.actors.get(a.id) ??
      movement.add(a.id, home, 1, arrivals.has(a.id));
    if (
      !actor.visible ||
      actor.leg === "in" ||
      actor.leg === "move" ||
      !actor.home.equals(home)
    ) {
      arriving.add(i);
      arrivals.set(a.id, true);
    } else arrivals.delete(a.id);
    if (actor.visit) visits.set(i, actor.visit);
  }
  const talking = drawMinis(all, slots, t, dt, reduce);
  const screens = deskScreens(all, agents, slots, reduce ? 0 : t);
  terminals.forEach((fn, i) => {
    if (!agents[i]) fn(false, 0, screens.get(i), demo);
  });
  furnishings.forEach((apply, i) => apply(agents[i], t, reduce));
  const groups = meetings(agents);
  breaks(agents, groups, t);
  for (const [i, group] of groups.entries()) {
    const actor = movement.actors.get(agents[i].id);
    const other = group.find((j) => j !== i);
    const gathering = group.length > 2;
    const visitor =
      gathering ||
      (other != null &&
        agents[i].talkingTo === agents[other].id &&
        (agents[other].talkingTo !== agents[i].id || i < other)) ||
      (other != null &&
        agents[i].meeting &&
        i < other &&
        agents[other].talkingTo !== agents[i].id);
    const resting = outing?.i === i;
    const home = pets[i].home;
    const key = resting
      ? "break"
      : visitor
        ? JSON.stringify(group.map((j) => [j, agents[j].id]))
        : "";
    let request = null;
    if (key && !arriving.has(i)) {
      request = {
        key,
        path: resting
          ? outing.path
          : gathering
            ? meetingPath(home, 1 + extraRows)
            : visitPath(home, pets[other].home),
      };
    }
    movement.update(actor, home, request, dt, reduce);
    place(pets[i], actor, dt, reduce);
    if (actor.visit) visits.set(i, actor.visit);
    else visits.delete(i);
    actor.ready =
      actor.visible &&
      !actor.leg &&
      (actor.visit?.key ?? "") === key &&
      !arriving.has(i);
    if (!actor.visit && !arriving.has(i)) completions.wave(agents[i], t);
  }
  for (const [i, group] of groups.entries()) {
    const ready =
      group.length > 1 &&
      group.every((k) => movement.actors.get(agents[k].id).ready);
    if (ready) {
      const center = new T.Vector3();
      for (const k of group) center.add(pets[k].p.position);
      talking.set(i, center.multiplyScalar(1 / group.length));
    }
  }
  const applauded = all.findIndex((a) => a.id === completions.cheer?.id);
  const target =
    applauded >= 0 && all[applauded].parentId != null
      ? minis.find((m) => m.index === applauded)?.p
      : pets[applauded]?.p;
  pets.forEach(({ p, body, head, hands, feet, eyes, mouth }, i) => {
    const agent = agents[i];
    if (!agent) {
      p.visible = false;
      return;
    }
    const actor = movement.actors.get(agent.id);
    labels[i].tag.hidden = !actor.visible;
    if (!actor.visible) {
      labels[i].bubble.hidden = true;
      terminals[i](false, 0);
      return;
    }
    pets[i].dress(agent);
    const stop = outing?.i === i && actor.ready && actor.visit?.key === "break";
    if (stop) outing.arrival ??= t;
    const atStation = stop ? t - outing.arrival : 0;
    const holding = stop && (reduce || atStation > 0.45);
    pets[i].cup.visible = holding && !outing.snack;
    pets[i].cookie.visible = holding && outing.snack;
    const away = visits.has(i) || arriving.has(i);
    const wave = away ? null : completions.wave(agent, t);
    const clap = !away && !reduce && target && applauseFor(agent, t);
    const other = talking.get(i);
    const sleeping =
      !away &&
      other === undefined &&
      wave == null &&
      (agent.state === "idle" || agent.state === "done");
    const walk = actor.angle != null,
      pose = deskPose(
        agent,
        away ||
          clap ||
          wave != null ||
          other !== undefined ||
          pats.has(agent.id) ||
          (labels[i].message?.direct &&
            showMessage(labels[i].message, t, false)),
      ),
      think = pose === "thinking",
      work = pose === "typing";
    const s = reduce ? 0 : t + i * 2,
      beat = Math.sin(s * 13);
    terminals[i](work, reduce ? 3 : t, screens.get(i), demo);
    if (wave != null) face(p, 0.62 + 0.11 * Math.sin(s * 5), dt, reduce);
    else if (clap)
      face(
        p,
        Math.atan2(
          target.position.x - p.position.x,
          target.position.z - p.position.z,
        ),
        dt,
        false,
      );
    else if (other !== undefined && !arriving.has(i)) {
      const dir = other.clone().sub(p.position);
      face(p, Math.atan2(dir.x, dir.z), dt, reduce);
    } else if (stop) {
      const reach = Math.PI;
      face(p, holding ? 0.52 : reach, dt, reduce);
    } else if (!walk) {
      const monitor = new T.Vector3(seats[i][0] - 1.18, 0, seats[i][1] - 0.16);
      const angle = Math.atan2(
        monitor.x - p.position.x,
        monitor.z - p.position.z,
      );
      face(
        p,
        work ? angle : 0.52 + (think ? 0.13 * Math.sin(s * 1.6) : 0),
        dt,
        reduce,
      );
    }
    body.position.y =
      -0.57 + (walk ? Math.abs(beat) * 0.16 : 0.046 * Math.sin(s * 3));
    head.rotation.z = think ? 0.17 * Math.sin(s * 2) : 0.043 * Math.sin(s * 3);
    head.rotation.x =
      other !== undefined
        ? 0.15 * Math.sin(s * 10)
        : think
          ? -0.14 + 0.055 * Math.sin(s * 2)
          : work
            ? 0.058 * beat
            : 0;
    mouth.scale.y = other !== undefined ? 1.6 + beat : 1;
    for (let j = 0; j < 2; j++) {
      const k = 2 * j - 1;
      eyes[j].scale.y = sleeping || s % 4.1 > 3.95 ? 0.08 : 1;
      feet[j].position.set(
        k * 0.26,
        0.206 + (walk ? Math.max(0, k * beat) * 0.15 : 0),
        walk ? k * beat * 0.25 : 0.3,
      );
      hands[j].position.set(
        k * 0.37,
        1.28 +
          (walk
            ? 0.22 * k * beat
            : other !== undefined
              ? 0.18 * k * beat
              : work
                ? k * 0.124 * beat
                : 0),
        work ? 0.89 : 0.56,
      );
      if (think && j)
        hands[j].position.set(0.22, 1.61 + 0.04 * Math.sin(s * 3), 0.66);
    }
    if (stop) {
      // Reach, turn back toward the room and lift the snack or cup to the mouth.
      const prop = outing.snack ? pets[i].cookie : pets[i].cup;
      const lift = reduce ? 0 : Math.max(0, Math.sin((atStation - 1) * 4));
      hands[1].position.set(
        0.29 - 0.22 * lift,
        1.49 + 0.3 * lift,
        holding ? 0.63 : 0.92,
      );
      prop.position.copy(hands[1].position);
      prop.position.y += 0.16;
      prop.position.z += 0.12;
      prop.rotation.x = outing.snack ? 0 : -0.78 * lift;
      prop.scale.setScalar(
        outing.snack && !reduce
          ? Math.max(0.46, 1 - 0.26 * Math.floor(atStation / 1.5))
          : 1,
      );
      if (lift > 0.72) eyes.forEach((eye) => (eye.scale.y = 0.14));
      head.rotation.x = 0.1 * lift;
    }
    if (walk) {
      body.rotation.z = 0.085 * beat;
      hands.forEach(
        (hand, j) => (hand.position.z = 0.32 + 0.37 * beat * (j ? 1 : -1)),
      );
    } else body.rotation.z = sleeping ? 0.075 * Math.sin(s * 2) : 0;
    seatWorker(pets[i], actor, i);
    cheerPose(pets[i], reduce && wave != null ? 1 : wave, clap, s);
    affection(pets[i], agent, reduce);
    snore(pets[i], sleeping, s, reduce);
    labels[i].bubble.classList.toggle("travelling", away);
    const { bubble, message, tag } = labels[i];
    const onBreak = visits.get(i)?.key === "break";
    const visible = showMessage(message, t, onBreak);
    if (!visible && !bubble.hidden && bubble.matches(":hover")) {
      tag.classList.remove("reveal");
    }
    if (visible) typeBubble(bubble, message, t, reduce);
    bubble.hidden = !visible;
    position(labels[i].tag, p.position, away ? -0.18 : 0.04);
    const tail =
      message.type === "thinking" ? (w <= 740 || h <= 575 ? 16 : 25) : 0;
    position(
      bubble,
      p.position,
      (wave != null ? 3.85 : 3.14 - (away ? 0.57 : 0)) +
        (pets[i].hearts?.visible ? 1.53 : 0),
      tail,
    );
    labels[i].bubble.dataset.chat = other !== undefined ? "yes" : "no";
  });
  // Give help requests the clearest space. Lift overlapping bubbles by one line at a time.
  const balloons = labels
    .slice(0, agents.length)
    .map((l) => l.bubble)
    .filter((b) => !b.hidden);
  for (const b of balloons) b.style.translate = "";
  const boxes = balloons
    .map((b) => ({ b, r: b.getBoundingClientRect() }))
    .filter((o) => o.r.width)
    .sort((a, b) => b.r.bottom - a.r.bottom);
  const placed = [];
  for (const { b, r } of boxes) {
    const shift = Math.max(8 - r.left, Math.min(0, w - 8 - r.right));
    let lift = 0;
    for (const q of placed) {
      if (
        r.left + shift < q.right + 7 &&
        r.right + shift > q.left - 7 &&
        r.bottom - lift > q.top - 12 &&
        r.top - lift < q.bottom + 9
      )
        lift = r.bottom - q.top + 12;
    }
    lift = Math.min(lift, r.top - 7);
    if (lift || shift)
      b.style.translate = Math.round(shift) + "px " + Math.round(-lift) + "px";
    placed.push({
      left: r.left + shift,
      right: r.right + shift,
      top: r.top - lift,
      bottom: r.bottom - lift,
    });
  }
  showOutfit();
  gl.render(scene, camera);
}
