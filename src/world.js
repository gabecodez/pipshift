import { offDuty, kitchenSchedule, deskBreak, relax, wakeUp } from "./downtime.mjs";
import { Gaze } from "./gaze.mjs";
import { enclosure, kitchenWest, windowBuilder } from "./perimeter.mjs";
import { Orbit, OfficeTour, wrap, frameOffice, wallAlpha } from "./camera.mjs";
import { cutaway, wallSide } from "./cutaway.mjs";
import { partyAge, canDance, dance, toast } from "./social.mjs";
import { alertLevel, proximity, sip, cupLift, mouseClicks } from "./acoustics.mjs";
import { effect, snoring, typing, talking as babble, babyTalking } from "./sounds.mjs";
import { harnessIcon } from "./harness-icons.mjs";
import { Disputes, challengeVisit, protest } from "./disputes.mjs";
import { buildEntrance } from "./entrance.mjs";
import { settings } from "./upgrades.mjs";
import { buildGym, exercise, workoutSchedule, workoutSeconds } from "./gym.mjs";
import { buildLounge, contextTrip, playArcade, restOnSofa } from "./lounge.mjs";
import { approachChair, beginPop, enterDoor, hatchQueue, hatchVisit, hatchYaw, reversePop } from "./homecoming.mjs";
import { seasonal } from "./seasonal.mjs";
import { projectSigns } from "./project-signs.mjs";
import { buildAnnex, createPippy } from "./annex.mjs";
import { tailLayer } from "./tails.mjs";
import { climb, onDesk, keyTurns } from "./mini-keys.mjs";
import { lapWork } from "./laptop.mjs";
import { Keyboard } from "./keyboard.mjs";
import { runRoundups } from "./roundup.mjs";
import { perkUp, speakPose, beckon, toddle, deskGesture } from "./play-poses.mjs";
import { meetingGroups, miniVisits, talkingTogether, walksToMeeting } from "./meetings.mjs";
import { deskScreens, monitorRows, monitorText } from "./monitor.mjs";
import { cushion, backrest, sit } from "./chair.mjs";
import {
  OfficeTraffic,
  layout,
  pitch,
  venueRow,
  floorEnd,
  entranceZ,
  entranceX,
  columns,
  rowZ,
  chairX,
  chairZ,
  gymPath,
  loungePath,
  sofas,
  arcadeEast,
  kitchenPath,
  coolerOffset,
  kitchenX,
  kitchenZ,
  conferencePath,
  hallPath,
  visitPath,
  meetingPath,
  miniHome,
  miniScale,
  floorPlan,
} from "./navigation.mjs";
import { interiors, savedDesign } from "./interiors.mjs";
import { deskPose } from "./activity.mjs";
import { typeCall, planBreak, stillWaiting } from "./tool-wait.mjs";
import { readReport } from "./review.mjs";
import { snore } from "./sleep.mjs";
import palettes from "./harnesses.json";
import { createRobot } from "./robot.mjs";
import {
  mat,
  mesh,
  group,
  box,
  orb,
  cyl,
  lit,
  soft,
  shadow,
  batch,
  ink,
  paper,
  rose,
  gold,
} from "./geometry.mjs";
import { happyPose } from "./social.mjs";
import { completions } from "./lifecycle.mjs";
import { colors as deskColors, styleFor } from "./choices.mjs";
import { showMessage, typeBubble } from "./bubbles.mjs";
import * as T from "three";
const canvas = document.querySelector("#world");
const tails = tailLayer(document.querySelector("#labels"));
export const preview =
  window.parent !== window && location.search === "?preview";
export const featuredDesk = preview && !location.hash;
const gl = new T.WebGLRenderer({ canvas, alpha: true, antialias: false });
gl.shadowMap.enabled = true;
gl.shadowMap.type = T.PCFShadowMap;
gl.outputColorSpace = T.SRGBColorSpace;
const scene = new T.Scene(),
  camera = new T.OrthographicCamera(-10, 10, 8, -8, 0.1, 100);
const daylight = new T.HemisphereLight(0xfff6ff, 0xffd8ee, 1.95);
scene.add(daylight);
const sun = new T.DirectionalLight(0xfff0cf, 2);
sun.target.position.set(7, 0, 3);
scene.add(sun.target);
sun.position.set(13, 22, 12);
sun.castShadow = true;
Object.assign(sun.shadow.camera, {
  left: -23,
  right: 23,
  top: 23,
  bottom: -23,
  near: 0.5,
  far: 55,
});
const shadowSize = preview ? 1024 : 2048;
sun.shadow.mapSize.set(shadowSize, shadowSize);
sun.shadow.normalBias = 0.018;
sun.shadow.bias = -0.00025;
scene.add(sun);
const wood = 0xc17858,
  mint = 0x67cbb4,
  blue = 0x6ebce8,
  leaf = 0x509854,
  soil = 0x724256;
let seed = 23;
function rand() {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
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
export const orbit = new Orbit();
const walls = cutaway(scene);
const gaze = new Gaze();
const room = group(scene);
// Separate roots keep baked geometry, hit testing and shadow maps in sync.
export const upgrades = settings();
const gymRoom = group(scene),
  kitchenRoom = group(scene),
  conferenceRoom = group(scene),
  secondRoom = group(scene),
  lobby = group(scene),
  passage = group(scene),
  wing = group(scene);
const conferenceRows = [];
const interior = interiors({ mat, group, box, cyl, batch });
const finish = interior.finishes;
const windowPane = windowBuilder(interior);
export function currentDesign() {
  return interior.current;
}
export function changeDesign(id) {
  interior.select(id);
  walls.invalidate();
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
  p.userData.wallSide = turn ? "west" : "north";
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
const back = group(room, 0, 0, -5.68),
  left = wall(-7.49, (floorEnd + 3.45) / 2, floorEnd - 3.45, Math.PI / 2);
back.userData.wallSide = "north";
const hallPlug = group(scene);
wall(-4.675, -5.68, 5.95, 0);
wall(6.075, -5.68, 3.15, 0);
windowPane(wall(1.4, -5.68, 6.2, 0, hallPlug), 0, 4.1);
// Cut the near wall down to a sill so the camera can see the drink station.
box(kitchenRoom, finish.panel, 3.1, 0.63, -5.68, 2.8, 1.26, 0.28);
box(kitchenRoom, finish.sill, 3.1, 1.34, -5.68, 2.8, 0.16, 0.48);
for (const x of [-2.07, 2.07]) windowPane(left, x, 3.38);
windowPane(wall(-7.49, -1.2, 9.3, Math.PI / 2), 0, 4.2);
plant(windowPane(back, -4.35, 4.1), 4.1 * 0.33, -1.25, 0.38, 0.52, rose);
// The presentation board covers this opening when conference A is installed.
const passageWindow = group(scene, 10.95, 0, -5.68);
passageWindow.userData.wallSide = "north";
windowPane(passageWindow, 0, 1.97, true);
function books(p, x, y, z, n) {
  for (let i = 0; i < n; i++) {
    const h = 0.47 + rand() * 0.35,
      c = [mint, rose, gold, paper, blue][i % 5];
    box(p, c, x + i * 0.18, y + h / 2, z, 0.16, h, 0.4);
    box(p, paper, x + i * 0.18, y + h * 0.78, z + 0.21, 0.125, 0.05, 0.02);
  }
}
const shelves = group(scene, 0, 0, back.position.z);
for (const y of [1.62, 2.8]) {
  box(shelves, finish.wood, 6.07, y, 0.49, 2.55, 0.14, 0.7);
  books(shelves, y === 2.8 ? 5.08 : 6.1, y + 0.08, 0.52, 6);
  if (y === 2.8) plant(shelves, 6.76, y + 0.07, 0.52, 0.83, paper);
}
shelves.userData.wallSide = "north";
batch(shelves);
// The freestanding noticeboard faces reception and stays available
// even if the user removes reception or the meeting room.
const board = group(passage, 10.05, 2.32, 3.68);
for (const side of [-1, 1]) {
  box(board, finish.wood, side * 1.26, -1.22, -0.1, 0.17, 2.44, 0.2);
  box(board, finish.trim, side * 1.26, -2.23, -0.1, 0.39, 0.18, 0.75);
}
box(board, finish.top, 0, -0.98, 0.13, 3.18, 0.14, 0.47);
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
const clock = group(back, 8.74, 3.06, 0.23);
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
// The kitchen sits beyond a short passage through the old board wall.
// Low returns on the camera side leave the walkers and appliances visible.
const kitchen = group(kitchenRoom, kitchenX, 0, kitchenZ);
const aqua = 0x55b9aa,
  chrome = 0xa1b9c9;
// The west wall lines up with the sink counter. The breakfast nook and
// lounge share the original east edge, so the route to the sofas stays open.
const hallCenter = -7.725;
const kitchenWidth = kitchenX + 12 - kitchenWest;
const kitchenMid = 12 - kitchenWidth / 2;
for (const [y, h, edge, color] of [
  [-0.56, 0.28, 0, finish.base],
  [-0.34, 0.38, 0.09, finish.edge],
  [-0.14, 0.19, 0.12, finish.lip],
]) {
  box(kitchen, color, kitchenMid, y, -3.45, kitchenWidth + edge, h, 9.6 + edge);
  box(kitchenRoom, color, 0, y, hallCenter, 3.66 + edge, h, 3.75 + edge);
}
for (let i = 0; i < 6; i++)
  box(
    kitchenRoom,
    i % 2 ? finish.tile : finish.frame,
    0,
    -0.05,
    -6.1625 - i * 0.625,
    3.64,
    0.1,
    0.615,
  );
for (const side of [-1, 1]) {
  box(
    kitchenRoom,
    finish.panel,
    side * 1.69,
    0.47,
    hallCenter,
    0.21,
    0.94,
    3.87,
  );
  box(kitchenRoom, finish.sill, side * 1.69, 0.99, hallCenter, 0.26, 0.1, 3.91);
  box(kitchenRoom, finish.trim, side * 1.69, 0.46, -9.5, 0.26, 0.92, 0.24);
}
for (let col = -1; col < 15; col++)
  for (let row = 0; row < 12; row++)
    box(
      kitchen,
      (col + row) % 2 ? finish.tile : finish.check,
      col < 0 ? -0.2 : col * 0.8 + 0.4,
      -0.05,
      row * 0.8 - 7.85,
      col < 0 ? 0.395 : 0.795,
      0.1,
      0.795,
    );
const pantry = wall(kitchenX + kitchenMid, kitchenZ - 8.08, kitchenWidth, 0, kitchenRoom);
windowPane(pantry, 8.41 - kitchenMid, 4.4);
windowPane(wall(kitchenWest + 0.16, -14.4, 9.6, Math.PI / 2, kitchenRoom), 0, 4.8);
const counter = group(kitchen, 0, 0, -2.4);
for (let j = 0; j < 4; j++) {
  const x = 0.54 + j * 1.08;
  box(counter, aqua, x, 0.64, -4.63, 1.05, 1.25, 1.36);
  box(counter, finish.cabinet, x, 0.65, -3.94, 0.95, 1.08, 0.07);
  box(counter, ink, x, 0.99, -3.86, 0.36, 0.07, 0.07);
}
box(counter, paper, 2.16, 1.32, -4.59, 4.5, 0.17, 1.58);
// Enamel sink, faucet and dishes.
box(counter, chrome, 1.74, 1.42, -4.48, 1.11, 0.06, 0.85);
box(counter, 0x537789, 1.74, 1.46, -4.48, 0.93, 0.03, 0.66);
cyl(counter, chrome, 1.74, 1.82, -5, 0.06, 0.8);
box(counter, chrome, 1.74, 2.21, -4.81, 0.13, 0.13, 0.47);
for (let i = 0; i < 3; i++)
  cyl(counter, paper, 2.73, 1.45 + i * 0.08, -4.54, 0.37, 0.065);
box(pantry, finish.wood, -2.97, 2.8, 0.5, 2.45, 0.14, 0.72);
for (let i = 0; i < 3; i++)
  mug(pantry, -3.86 + i * 0.72, 2.88, 0.51, [rose, paper, blue][i]);
// Strawberry fridge, freezer seam, handles and little magnetic notes.
const fridge = group(counter, 3.73, 0, -4.45);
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
const island = group(kitchen, 0, 0, -0.65);
box(island, finish.wood, 2.38, 0.57, -1.55, 4.15, 1.14, 1.2);
box(island, finish.top, 2.38, 1.18, -1.55, 4.32, 0.16, 1.32);
for (let i = 0; i < 10; i++)
  box(island, finish.counter, 0.48 + i * 0.42, 0.56, -0.94, 0.34, 1.05, 0.05);
const cooler = group(island, coolerOffset, 1.27, -1.54);
box(cooler, paper, 0, 0.58, 0, 1, 1.16, 0.92);
box(cooler, blue, 0, 0.56, 0.47, 0.78, 0.61, 0.07);
cyl(cooler, 0x78c8fb, 0, 1.69, 0, 0.43, 1.08);
for (const y of [1.28, 2.04]) cyl(cooler, 0xb2eaff, 0, y, 0, 0.47, 0.09);
for (const k of [-1, 1])
  box(cooler, k === 1 ? rose : paper, k * 0.18, 0.81, 0.57, 0.17, 0.13, 0.2);
const cookies = [];
const tray = group(island, 2.42, 1.26, -1.44);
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
box(island, ink, 3.8, 1.79, -1.56, 1.02, 1.05, 0.77);
box(island, rose, 3.8, 2.14, -1.46, 1.09, 0.46, 0.9);
box(island, paper, 3.8, 1.34, -1.22, 1, 0.12, 0.71);
mug(island, 3.8, 1.42, -1.04, paper);
const steam = Array.from({ length: 3 }, () =>
  orb(island, 0xfff6db, 0, 0, 0, 0.075, 0.1),
);
function kettle(t) {
  steam.forEach((o, i) => {
    const f = (t * 0.7 + i / 3) % 1;
    o.position.set(3.8 + 0.12 * Math.sin(f * 6 + i), 1.84 + f * 1.08, -0.82);
    o.scale.setScalar(0.085 * Math.sin(f * Math.PI));
  });
}
// Round breakfast table and two stools, set back from the main aisle.
for (let j = 0; j < 7; j++)
  box(
    kitchen,
    j % 2 ? 0xffab85 : 0xffdc90,
    8.48,
    0.04,
    -4.4 + j * 0.22,
    1.23,
    0.025,
    0.22,
  );
const fruits = [];
const nook = group(kitchen, 8.48, 0, -4.08);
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
const computers = new Map();
function target(parent, name, x, y, z, w, h, d, owner) {
  parent.updateWorldMatrix(true, false);
  const bounds = new T.Box3().setFromCenterAndSize(
    new T.Vector3(x, y, z),
    new T.Vector3(w, h, d),
  );
  fixtures.push({
    name,
    owner: owner || parent,
    side: wallSide(parent),
    bounds: bounds.applyMatrix4(parent.matrixWorld),
  });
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
target(counter, "Sink", 1.74, 1.83, -4.57, 1.6, 1, 1.24);
target(cooler, "Water cooler", 0, 1.18, 0.05, 1.12, 2.44, 1.15);
target(tray, "Cookies", 0, 0.23, 0, 1.35, 0.68, 1.33);
target(island, "Coffee machine", 3.8, 1.87, -1.45, 1.17, 1.34, 1.18);
target(nook, "Fruit bowl", 0, 0.99, 0, 3.63, 2, 2.3);

target(clock, "Clock", 0, 0, 0.08, 1.5, 1.5, 0.42);
const animateLounge = buildLounge(kitchenRoom, finish, wall, target, movable, windowPane);
const gym = buildGym({
  room: gymRoom,
  scene,
  finish,
  wall: (...args) => wall(...args, gymRoom),
  windowPane,
  target,
});
let arcadeRequest = false, kitchenBreak = kitchenSchedule(), loungeTurn = 0;
let workouts = workoutSchedule(),
  gymRequest = false;
const started = new Map();
const greeting = document.createElement("div");
greeting.className = "welcome-bubble";
greeting.hidden = true;
document.querySelector("#labels").append(greeting);
let goodbyeUntil = -1,
  helloUntil = -1,
  hello = 0;
function greet(t) {
  if (t < helloUntil) return;

  greeting.textContent = ["Welcome!", "Hi there!", "Morning!"][hello++ % 3];
  helloUntil = t + 1.85;
}
const frontDoor = buildEntrance(scene, finish);
const enclose = enclosure(scene, finish, windowPane);
const animateAnnex = buildAnnex({
  makeSign: projectSigns(canvas, camera),
  secondRoom,
  upgrades,
  room: conferenceRoom,
  office: room,
  lobby,
  passage,
  wing,
  finish,
  target,
  wall,
  windowPane,
  waving: (time) => time < helloUntil || time < goodbyeUntil,
});
export function playItem(name) {
  if (!outing && ["Arcade", "Mint couch", "Peach couch"].includes(name))
    arcadeRequest = name;
  if (name === "Gym" && !outing) gymRequest = true;
  started.set(name, performance.now());
}
export const officeItems = [];
function available({ owner }) {
  for (let node = owner; node; node = node.parent)
    if (!node.visible) return false;
  return true;
}
function refreshRooms() {
  frontDoor.z = animateAnnex.mat.position.z = doorPoint.z = enclose(upgrades, extraRows);
  walls.invalidate();
  gymRoom.visible = upgrades.gym;
  wing.visible = upgrades.gym || upgrades.conference;
  kitchenRoom.visible = upgrades.kitchen;
  hallPlug.visible = !upgrades.kitchen;
  passageWindow.visible = !upgrades.conference;
  lobby.visible = upgrades.reception;
  secondRoom.visible = upgrades.extraRooms;
  conferenceRoom.visible = upgrades.conference;
  for (const row of conferenceRows) row.visible = upgrades.extraRooms;
  officeItems.splice(
    0,
    officeItems.length,
    ...new Set(
      fixtures
        .slice(1)
        .filter((o) => available(o) && !o.name.startsWith("Computer "))
        .map((o) => o.name),
    ),
  );
  gl.shadowMap.needsUpdate = true;
}
export function setUpgrades(values) {
  const next = settings(values);
  if (Object.keys(next).every((key) => upgrades[key] === next[key])) return;
  const removed =
    next.extraRooms !== upgrades.extraRooms ||
    Object.keys(next).some((key) => upgrades[key] && !next[key]);
  Object.assign(upgrades, next);
  if (removed) reset();
  refreshRooms();
  resize(0);
}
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
// Use fixture-local coordinates so the liquids travel with their furniture.
const spray = group(counter, 1.74, 1.475, -4.64);
cyl(spray, 0x83e4ff, 0, 0.34, 0, 0.05, 0.68);
const drops = Array.from({ length: 7 }, () =>
  orb(spray, 0x7bdfff, 0, 0, 0, 0.06, 0.075),
);
const brew = group(island, 3.8, 1.86, -1.04);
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
  ...steam,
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
  phase("Arcade", 3200);
  const turn = phase("Clock", 1450);
  const spin = reduce ? 0 : turn * turn * (3 - 2 * turn);
  const time = new Date();
  if (!preview && updateSeason(time)) {
    gl.shadowMap.needsUpdate = true;
    walls.invalidate();
  }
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
      0.16 * f * Math.sin(i * 3),
    );
  });
  const coffee = phase("Coffee machine");
  brew.visible = !!coffee;
  heart.position.set(0, 0.72 + coffee, 0.16);
  heart.scale.setScalar(Math.sin(Math.PI * coffee));
}

const cornerPlant = group(scene);
for (const [x, z, s] of [
  [-6.62, -4.55, 1.6],
  [-6.67, rowZ(1) + 1, 1.35],
]) {
  shadow(room, x, z, 0.75);
  plant(z > 0 ? cornerPlant : room, x, 0, z, s);
}
batch(cornerPlant);
const updateSeason = seasonal(scene, shelves, cornerPlant, finish);
const seats = [0, 1].flatMap((row) => columns.map((x) => [x, rowZ(row)]));
const colors = [0xff9873, 0xc9a1f9, 0xf48fb2, 0x73d4a7];
const terminals = [];
const swivels = [];
const keyboards = [];
function perchMini(worker, actor, perch, time, reduce) {
  onDesk(worker, perch, seats[perch.bay], time, reduce);
  const keyboard = keyboards[perch.bay];
  keyboard.occupied = true;
  keyboard.blocked.add(perch.slot);
  if (perch.typing) keyboard.use(worker, actor, perch.slot, time);
}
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

// The sign belongs to the cubicle, even when the worker is away.
const marks = new Map(),
  plaques = [];
function cubeLogo(parent, i) {
  // The outside face of the short right partition is x = 2.26 + .17 / 2.
  const mount = group(parent, 2.349, 1.03, -0.65);
  mount.rotation.y = Math.PI / 2;
  const surface = new T.MeshBasicMaterial({
    alphaTest: 0.5,
    polygonOffset: true,
    polygonOffsetFactor: -1,
  });
  // Pre-compensate for the default diagonal camera angle while
  // keeping the print inside the trim and on the partition plane.
  const print = new T.PlaneGeometry(1.44, 1.02);
  const vertices = print.attributes.position;
  for (let n = 0; n < vertices.count; n++)
    vertices.setY(n, vertices.getY(n) - 0.385 * vertices.getX(n));
  const face = new T.Mesh(print, surface);
  mount.add(face);
  movable(mount);
  let last;
  plaques[i] = (a) => {
    mount.visible = !!a;
    if (!a) return;
    const name = a.harness || a.name;
    if (name === last) return;
    last = name;
    if (!marks.has(name)) {
      const canvas = document.createElement("canvas");
      canvas.width = canvas.height = 64;
      const ctx = canvas.getContext("2d");
      ctx.clearRect(0, 0, 64, 64);
      const texture = new T.CanvasTexture(canvas);
      texture.colorSpace = T.SRGBColorSpace;
      texture.magFilter = T.NearestFilter;
      texture.minFilter = T.LinearMipmapLinearFilter;
      marks.set(name, texture);
      const icon = harnessIcon(name);
      icon
        .decode()
        .then(() => {
          ctx.imageSmoothingEnabled = false;
          ctx.drawImage(icon, 0, 0, 64, 64);
          texture.needsUpdate = true;
        })
        .catch(() => {});
    }
    surface.map = marks.get(name);
    surface.needsUpdate = true;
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
      // Keep the tilted cabinet between the mug and both cubicle panels.
      o.position.x = 0.1;
      o.rotation.y = 0.24;
      o.scale.set(0.71, 0.9, 0.76);
      box(o, ink, 0, 0.68, 0, 0.86, 1.36, 0.55);
      box(o, cup, 0, 1.29, 0.09, 0.96, 0.22, 0.79);
      box(o, gold, 0, 1.29, 0.5, 0.58, 0.077, 0.04);
      box(o, 0x282245, 0, 0.88, 0.28, 0.71, 0.46, 0.05);
      box(o, mint, 0, 0.89, 0.32, 0.37, 0.17, 0.03);
      for (const side of [-1, 1]) {
        box(o, mint, side * 0.2, 0.77, 0.32, 0.09, 0.1, 0.03);
        box(o, ink, side * 0.09, 0.9, 0.34, 0.056, 0.06, 0.02);
      }
      // Recess the controls into the case. Only the case owns the rear
      // face at z = -0.275. The front edge stays at the joystick ledge.
      box(o, cup, 0, 0.5, 0.225, 0.96, 0.18, 0.86);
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

const deskRoots = [];
function desk(x, z, i, owner = room) {
  // Keep each extra row independently hideable for laptop floor space.
  if (i >= 2) owner = deskRoots[i] = group(owner);
  const p = group(owner, x, 0, z),
    c = colors[i % 4];
  p.scale.x = 0.95;
  cubeLogo(p, i);
  shadow(p, 0, 0, 2.72, 1.63);
  const wallColor = mat(paper).clone(),
    cup = mat(paper).clone();
  for (const [u, v, w, d] of [
    [0, -1.45, 4.64, 0.17],
    [-2.26, -0.03, 0.17, 2.98],
    [2.26, -0.65, 0.17, 1.63],
  ]) {
    const panel = group(p);
    if (w > d || u < 0) panel.userData.wallSide = w > d ? "north" : "west";
    // Keep the pedestal and rear rail attached to the desk when the near
    // partition fades. The short logo panel remains solid at every angle.
    if (panel.userData.wallSide) {
      box(p, wallColor, u, 0.56, v, w, 1.11, d);
      box(p, finish.frame, u, 1.14, v, w + 0.02, 0.08, d + 0.02);
      box(panel, wallColor, u, 1.56, v, w, 0.78, d);
    } else box(panel, wallColor, u, 0.98, v, w, 1.95, d);
    box(panel, finish.frame, u, 1.97, v, w + 0.05, 0.09, d + 0.05);
    box(p, 0x916f84, u, 0.1, v, w + 0.03, 0.16, d + 0.03);
  }
  const memos = group(p);
  memos.userData.wallSide = "north";
  for (let j = 0; j < 3; j++)
    box(
      memos,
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
  const pc = group(p, -1.30, 1.25, -0.43);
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
  target(pc, "Computer " + i, 0, 0.72, 0, 1.42, 1.32, 1.25, owner);
  box(pc, leaf, 0.46, 0.23, 0.55, 0.09, 0.045, 0.03);
  for (let j = 0; j < 5; j++)
    box(pc, 0x967881, -0.627, 0.76, -0.39 + j * 0.105, 0.01, 0.38, 0.046);
  keyboards[i] = new Keyboard(p);
  movable(keyboards[i].board);
  mug(p, 1.01, 1.18, -0.92, cup);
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
const pats = new Map();
export function pat(a) {
  pats.set(a.id, performance.now());
}
function affection(worker, a, reduce) {
  const { head, eyes, p } = worker;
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

// The homepage frames one furnished cubicle. Reuse the live desk, worker
// and mini rigs, but keep office geometry out of its render and shadow pass.
const stage = featuredDesk ? new T.Scene() : scene;
if (featuredDesk) {
  const [x,z] = seats[0];
  const light = sun.clone();
  light.target = sun.target.clone();
  stage.add(daylight.clone(), light, light.target);
  const base = group(stage, x, 0, z + 0.85);
  box(base, 0x925770, 0, -0.28, 0, 6.3, 0.46, 6.08);
  box(base, 0xe29778, 0, -0.13, 0, 6.4, 0.24, 6.18);
  for (let i = 0; i < 12; i++)
    box(base, [0xffd5a2, 0xf9bd91, 0xffc894][i % 3], 0, -0.04, (i-5.5)*0.51, 6.36, 0.08, 0.495);
  desk(x,z,0,stage);
  batch(stage);
}
function robotAtSeat(i) {
  const [x, z] = seats[i];
  return createRobot(stage, x + chairX, z + chairZ, palettes);
}
seats.forEach(([x, z], i) => {
  if (!featuredDesk || i) desk(x, z, i);
  if (deskRoots[i]) {
    scene.attach(deskRoots[i]);
    batch(deskRoots[i]);
  }
});
// Render the actual dressed model into the wardrobe swatch before the room.
let fitting, portrait;
const portraits = new Map();
export function queueFace(sample, agent, data, face = true) {
  const key = JSON.stringify([agent.harness || agent.name, data]);
  if (sample.dataset.look === key) return;
  sample.dataset.look = key;
  portraits.set(sample, { canvas: sample, agent, data, angle: face ? 0.18 : 0.32, face });
}
export function tryOn(canvas, agent, data, angle = 0.3) {
  fitting = canvas ? { canvas, agent, data: { ...data }, angle } : null;
}
function showOutfit() {
  // Share the wardrobe rig and limit thumbnail work per frame in busy offices.
  let remaining = 3;
  for (const [sample, job] of portraits) {
    portraits.delete(sample);
    if (!sample.isConnected) continue;
    renderSample(job);
    if (!--remaining) break;
  }
  if (fitting) renderSample(fitting);
  fitting = null;
}
function renderSample({ canvas: sample, agent, data, angle, face }) {
  if (!sample.isConnected) return;
  const side = drawPortrait(agent, data, angle, face, sample.width, face === false);
  copyPortrait(sample, side);
}
function copyPortrait(sample, side) {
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

function portraitStudio(model) {
  const studio = new T.Scene();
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
  return { studio, model, lens };
}

// Keep the guide independent of the lobby upgrade and the live office clock.
let guide;
export function drawGuide(sample, dt, reduce) {
  fitCanvas();
  if (!guide) {
    guide = portraitStudio(createPippy(new T.Group()));
    guide.gaze = new Gaze();
    guide.lens.zoom = 1.3;
    guide.lens.lookAt(0, 1.18, 0);
    guide.lens.updateProjectionMatrix();
  }
  if (guide.sample !== sample) {
    guide.sample = sample;
    guide.age = 0;
  } else if (reduce) return;
  const { model, studio, lens } = guide;
  const t = reduce ? 0 : (guide.age += dt);
  const wave = sample.dataset.step === "0" && t < 1.7;
  model.p.rotation.y = 0.18;
  model.head.rotation.z = reduce ? 0 : 0.08 * Math.sin(3 * t);
  model.body.position.y = -0.58 + 0.045 * Math.sin(3.5 * t);
  model.hands[0].position.set(wave ? -1.05 + 0.18 * Math.sin(12 * t) : -0.64,
    wave ? 2.05 : 1.18, 0.42);
  model.hands[1].position.set(0.7, 1.32 + 0.08 * Math.sin(5 * t), 0.45);
  model.mouth.scale.y = t < 2.7 ? 1 + 1.7 * Math.abs(Math.sin(13 * t)) : 1;
  for (const eye of model.eyes) eye.scale.y = 1;
  guide.gaze.add(model, model, "dialogue");
  guide.gaze.update(dt, reduce);
  const side = Math.min(canvas.width, canvas.height, sample.width);
  gl.setViewport(0, 0, side, side);
  gl.render(studio, lens);
  copyPortrait(sample, side);
}

// The homepage turntable and in-office wardrobe share a camera and rig.
export function drawPortrait(agent, data, angle, face = false, limit = Infinity, card = false) {
  fitCanvas();
  portrait ??= portraitStudio(robotAtSeat(0));
  const { studio, model, lens } = portrait;
  model.dress(agent, data);
  model.p.rotation.y = angle;
  lens.zoom = face ? 1.68 : card ? 1.24 : 1;
  lens.lookAt(0, face ? 1.54 : 1.39, 0);
  lens.updateProjectionMatrix();
  const side = Math.min(canvas.width, canvas.height, limit);
  gl.setViewport(0, 0, side, side);
  gl.render(studio, lens);
  return side;
}

const pets = seats.map((_, i) => robotAtSeat(i));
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
    conferenceRows.push(animateAnnex.expand(annex.length + 2, row));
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
      batch(deskRoots[i]);
      const worker = robotAtSeat(i);
      worker.p.traverse((o) => (o.castShadow = false));
      pets.push(worker);
    }
    if (annex.length % 2 === 0) plant(row, -6.64, 0, z + 1, 1.13);
  }
  annex.forEach((row, i) => (row.visible = i < required));
  walls.invalidate();
  extraRows = required;
  refreshRooms();
  resize();
}
const disputes = new Disputes();
let movement = new OfficeTraffic();
const arrivals = new Map();
let introTime = 0;
export function openOffice(roster, reduce) {
  reset();
  if (!reduce) {
    introTime = 1.25;
    enter(roster);
  }
}
export function enter(rows) {
  for (const a of rows) arrivals.set(a.id, true);
}
const clickMouse = mouseClicks();
const keySound = new T.Vector3();
let ear;
const doorPoint = new T.Vector3(entranceX, 0, entranceZ);
export function callForHelp(id) {
  const actor = movement.actors.get(id);
  effect("hey", 0.7, 0, actor ? alertLevel(loudness(actor.position)) : 1);
}
function loudness(position) {
  const span = Math.min(camera.right - camera.left, camera.top - camera.bottom);
  return proximity(position.x - ear.x, position.z - ear.z, 10.6 * camera.zoom / span, !!tour);
}

function place(worker, actor, dt, reduce) {
  worker.p.visible = actor.visible;
  worker.p.position.copy(actor.position);
  if (!reduce && actor.leg && actor.hop) worker.p.position.y += actor.hop;
  if (actor.angle != null) {
    face(worker.p, actor.angle, dt, reduce);
    if (!reduce && dt > 0) {
      actor.stepIn = (actor.stepIn || 0) - dt;
      if (actor.stepIn <= 0) {
        effect("step", 0.115, 0, loudness(actor.position));
        actor.stepIn += actor.scale < 1 ? 0.19 : 0.24;
      }
    }
  } else actor.stepIn = 0;
}
// The seat may belong to the previous roster slot during a move or exit.
function seatWorker(worker, actor, index) {
  sit(worker, actor, pets[index]?.home);
  if (actor.scale !== 1) return;
  const home = actor.from ?? actor.home;
  if (!actor.position.equals(home)) return;
  const i =
    pets[index]?.home === home ? index : pets.findIndex((w) => w.home === home);
  if (i >= 0) swivels[i].rotation.y = worker.p.rotation.y;
}
function cheerPose(worker, age, cheering, t, mini = false) {
  const { p, body, head, hands, feet, eyes } = worker;
  if (worker.stars) worker.stars.visible = false;
  if (age == null && !cheering) return;
  const waving = age != null;
  const swing = Math.sin(t * 9);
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
    happyPose(worker, cheering);
    return;
  }
  hands.forEach((hand, j) => {
    const k = j ? 1 : -1;
    hand.position.set(k * 1.08 + swing * 0.16, 2.48 + 0.32 * k * swing, 0.32);
    eyes[j].scale.y = 0.86;
  });
}
function cheerFor(a, t) {
  const cheer = completions.cheer;
  return (
    cheer &&
    cheer.id !== a.id &&
    t - cheer.started < 2.14 &&
    t - cheer.started > 0.4 &&
    a.state === "idle" && !a.question && !a.outing &&
    t - cheer.started - 0.4
  );
}

export function leave(indices) {
  for (const index of indices) {
    arrivals.delete(index.agent.id);
    const actor = index.mini
      ? movement.detach(index.agent.id)
      : movement.depart(index.agent.id, index.agent.state === "done");
    if (!actor) continue;
    let d = departures.find((d) => !d.active);
    if (!d) {
      d = robotAtSeat(0);
      departures.push(d);
    }
    d.active = true;
    d.sessionId = index.agent.id;
    d.parentId = index.agent.parentId;
    d.elapsed = 0;
    d.approach = null;
    if (actor.pop) reversePop(d, actor, movement.traffic);
    d.body.rotation.set(0, 0, 0);
    d.head.rotation.set(0, 0, 0);
    d.p.rotation.copy((index.mini ? minis.find(m => m.index === index.i) : pets[index.i])?.p.rotation ?? d.p.rotation);
    d.dress(index.agent);
    d.p.visible = true;
    d.actor = actor;
    d.p.scale.setScalar(actor.scale);
    d.p.position.copy(actor.position);
  }
}
function retire(d) {
  movement.traffic.remove(d.actor);
  d.active = d.p.visible = false;
}
function exits(t, dt, reduce, returning, closing) {
  for (const d of departures) {
    if (!d.active) continue;
    const a = d.actor;
    const waiting = returning.has(d.sessionId);
    if (d.parentId != null) {
      const parent = movement.actors.get(d.parentId) ?? closing.get(d.parentId)?.actor;
      if (reduce || !parent) {
        retire(d);
        continue;
      }
      if (returning.get(d.parentId) === d)
        approachChair(d, parent, movement.traffic);
    } else a.exiting = !waiting;
    const perch = a.perch && climb(a, a.home, null, null, false, dt, reduce);
    if (!perch) movement.update(a, a.home, waiting ? hatchVisit(a) : d.approach, dt, reduce);
    place(d, a, dt, reduce);
    if (d.parentId != null) d.p.scale.setScalar(a.scale);
    d.active = a.visible;
    if (!d.active) continue;
    d.cup.visible = false;
    for (const eye of d.eyes) eye.scale.y = 1;
    gaze.add(a, d);
    d.head.rotation.x = 0;
    d.hands[1].position.set(0.37, 1.28, 0.56);
    const stride = a.angle == null ? 0 : Math.sin(t * 14);
    d.body.position.y = -0.57 + 0.12 * Math.abs(stride);
    // Look back and wave goodbye on the way through the doorway.
    const goodbye =
      a.leg === "out" && a.position.x > (a.home.z < 0 ? 9.4 : 4.95);
    if (
      goodbye &&
      !a.waved &&
      upgrades.reception &&
      !reduce &&
      Math.hypot(a.position.x - entranceX, a.position.z - frontDoor.z) < 2.45
    ) {
      a.waved = true;
      goodbyeUntil = t + 1.6;
    }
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
    if (a.rest > 0) {
      face(d.p, a.home.x < 0 ? 1.1 : -1.1, dt, reduce);
      const lift = toast(d, t);
      if (dt > 0 && sip(a, lift))
        effect("drink", 0.45, 0, loudness(a.position), a.sipIndex);
    }
    if (a.visit?.key === "stand" && !a.leg) face(d.p, hatchYaw, dt, reduce);
    seatWorker(d, a);
    if (perch) perchMini(d, a, perch, t, reduce);
  }
}
// This command only affects the local simulation. Keep tasks, completions,
// meeting bookings, arrivals and hatch crossings on their original clocks.
export function whistle() {
  movement.recall.ring();
  outing = null;
  arcadeRequest = gymRequest = false;
  effect("whistle", 0.85);
}

let outing = null;
const seenBreaks = new Map();
export function breakVisitor() {
  return outing?.uid;
}
function breaks(agents, groups, t, bays, plans, busy, reduce) {
  for (const a of agents)
    if (!a.compacting) delete movement.actors.get(a.id).tookBreak;
  if (outing) {
    const { i, id, uid, arrival } = outing;
    const a = agents[i];
    if (
      !a ||
      a.id !== uid ||
      (outing.automatic
        ? !!a.outing ||
          agents.some(
            (b) => b.outing?.id && seenBreaks.get(b.id) !== b.outing.id,
          )
        : a.outing?.id !== id) ||
      !pets[bays[i]].home.equals(outing.path[0]) ||
      a.question ||
      a.meeting ||
      a.talkingTo != null ||
      a.output !== outing.output ||
      a.summary !== outing.summary ||
      groups[i].length > 1 ||
      (arrival != null && t >= arrival + (outing.gym ? workoutSeconds : outing.lounge ? 12 : 4)) ||
      (outing.handoff ? !a.compacting : outing.call ? !stillWaiting(outing, a)
        : outing.automatic ? !offDuty(a, completions.pending(a)) : a.state !== "idle")
    )
      outing = null;
  }
  if (outing) return;
  let i = agents.findIndex(
    (a, j) =>
      a.outing?.id &&
      (a.outing.kind === "gym" ? upgrades.gym : upgrades.kitchen) &&
      seenBreaks.get(a.id) !== a.outing.id &&
      !a.question &&
      !a.meeting &&
      a.talkingTo == null &&
      groups[j].length === 1 &&
      !visits.has(j) &&
      !arrivals.has(a.id) &&
      a.state === "idle",
  );
  const automatic = i < 0;
  if (automatic && !preview) {
    for (const [j, a] of agents.entries()) {
      if ((!a.toolWaitUntil && !a.compacting) || a.question || a.meeting || a.dispute || a.talkingTo != null ||
          plans.has(a.id) ||
          groups[j].length > 1 || arrivals.has(a.id) || pats.has(a.id) || dialogue?.id === a.id)
        continue;
      const actor = movement.actors.get(a.id);
      const trip = a.compacting && upgrades.kitchen
        ? contextTrip(actor, a, movement.traffic)
        : planBreak(actor, a, upgrades, movement.traffic);
      if (trip) {
        outing = { ...trip, i: j, uid: a.id, automatic, output: a.output, summary: a.summary };
        return;
      }
    }
  }
  const available = j => {
    const a = agents[j];
    const actor = movement.actors.get(a.id);
    return offDuty(a, completions.pending(a)) && !busy.has(a.id) && !actor.leg &&
      !actor.play?.trip && !plans.has(a.id) && !arrivals.has(a.id) &&
      !visits.has(j) && groups[j].length === 1;
  };
  if (automatic && !preview && upgrades.gym && !arcadeRequest && (!reduce || gymRequest)) {
    i = workouts(agents, t, available, gymRequest);
    gymRequest = false;
  }
  if (automatic && i < 0 && !preview && upgrades.kitchen && (!reduce || arcadeRequest)) {
    const trip = kitchenBreak(agents.length, t, available, arcadeRequest);
    arcadeRequest = false;
    if (trip) {
      const { i: j, activity } = trip;
      const a = agents[j], home = pets[bays[j]].home;
      const lounge = activity !== "water" && activity !== "snack";
      const snack = activity === "snack";
      const couch = activity === "Mint couch" ? 0 : activity === "Peach couch" ? 1 : null;
      const path = lounge ? loungePath(home, couch) : kitchenPath(home, snack);
      outing = { i: j, uid: a.id, path, lounge, snack, couch,
        automatic, output: a.output, summary: a.summary };
      return;
    }
  }
  if (i >= 0) {
    const { id, kind } = agents[i].outing ?? { kind: "gym" };
    if (!automatic) seenBreaks.set(agents[i].id, id);
    const snack = kind === "snack";
    const couch = kind === "sofa" ? loungeTurn++ % 2 : null;
    const path =
      kind === "gym"
        ? gymPath(pets[bays[i]].home)
        : couch != null ? loungePath(pets[bays[i]].home, couch) : kitchenPath(pets[bays[i]].home, snack);
    outing = {
      i,
      id,
      uid: agents[i].id,
      output: agents[i].output,
      summary: agents[i].summary,
      path,
      automatic,
      gym: kind === "gym",
      lounge: couch != null,
      couch,
      snack,
    };
  }
}

// Both sizes use the same local hand coordinates and sip clock.
function refreshment(worker, trip, snack, atStation, holding, dt, reduce) {
  const { p, hands, head, eyes } = worker;
  // Reach, turn back toward the room and lift the snack or cup to the mouth.
  const prop = snack ? worker.cookie : worker.cup;
  const drinking = cupLift(atStation);
  const lift = reduce
    ? 0
    : snack
      ? Math.max(0, Math.sin((atStation - 1) * 4))
      : drinking;
  hands[1].position.set(
    0.29 - 0.22 * lift,
    1.49 + 0.3 * lift,
    holding ? 0.63 : 0.92,
  );
  if (dt > 0 && holding && !snack && sip(trip, drinking))
    effect("drink", 0.45, 0, loudness(p.position), trip.sipIndex);
  prop.position.copy(hands[1].position);
  prop.position.y += 0.16;
  prop.position.z += 0.12;
  prop.rotation.x = snack ? 0 : -0.78 * lift;
  prop.scale.setScalar(
    snack && !reduce
      ? Math.max(0.46, 1 - 0.26 * Math.floor(atStation / 1.5))
      : 1,
  );
  if (lift > 0.72) eyes.forEach((eye) => (eye.scale.y = 0.14));
  head.rotation.x = 0.1 * lift;
  if (dt > 0 && holding && snack && (atStation + 0.9) % 1.5 < 0.22)
    effect("bite", 1.23, 0, loudness(p.position));
}

// A manager keeps a small, animated crew by the cubicle even while visiting a peer.
function drawMinis(
  agents,
  popping,
  chats,
  { managers, slots, crews },
  plans,
  t,
  dt,
  reduce,
  audio,
) {
  let used = 0;
  const included = pets.slice(0, managers.length);
  for (const manager of managers) {
    const crew = crews.get(manager.id);
    if (!crew) continue;
    // Keep the old lanes clear until departing siblings reach the hatch.
    const returning = departures.some(d => d.active && d.parentId === manager.id);
    const desk = keyboards[slots.get(crew[0].id).bay];
    const requests = crew.map(a => {
      const actor = movement.actors.get(a.id);
      const { bay, slot } = slots.get(a.id);
      const home = returning && actor?.visible ? actor.home : miniHome(seats[bay], slot);
      const interrupted = dialogue?.id === a.id || pats.has(a.id) || cheerFor(a, t) ||
        agents.some(b => b !== a && talkingTogether(a, b));
      const wants = !plans.has(a.id) && deskPose(a, interrupted) === "typing";
      const waiting = actor && typeCall(actor, a, wants &&
        (actor.laptopTyping || desk.wasTyping(actor, actor.perch?.slot)), dt);
      const ready = actor?.visible && !actor.leg && !actor.visit && actor.home.equals(home) &&
        actor.position.equals(home) && !arrivals.has(a.id);
      return { actor, home, spot: slot, interrupted, typing: ready && wants && !waiting,
        watching: ready && wants && waiting };
    });
    const turns = keyTurns(requests, desk.blocked);
    crew.forEach((a, i) => {
      if (!minis[used]) {
        const m = robotAtSeat([3, 1, 2, 0][used % 4]);
        m.p.scale.setScalar(miniScale);
        m.p.traverse((o) => (o.castShadow = false));
        minis.push(m);
      }
      const m = minis[used++];
      const { index, bay } = slots.get(a.id);
      m.index = index;
      included[index] = m;
      m.dress(a);
      m.cup.visible = m.cookie.visible = false;
      const { home, interrupted, typing, watching } = requests[i];
      const actor = requests[i].actor ??
        movement.add(a.id, home, miniScale, arrivals.has(a.id) && !reduce);
      actor.family = manager.id;
      m.p.scale.setScalar(miniScale);
      if (arrivals.has(a.id)) {
        if (reduce) {
          delete actor.pop;
          arrivals.delete(a.id);
          movement.update(actor, home, null, 0, true);
        } else if (!actor.pop) {
          actor.home = home;
          if (popping.get(manager.id) !== a.id ||
              !beginPop(actor, movement.actors.get(manager.id), movement.traffic)) {
            m.p.visible = false;
            return;
          }
        }
      }
      const play = plans.get(a.id);
      const s = reduce ? 0 : t + used * 1.2;
      const host = movement.actors.get(chats.get(a.id));
      const chat = host && !arrivals.has(a.id) && !arrivals.has(chats.get(a.id)) &&
        host.visible && !host.leg && !host.visit && !host.perch ? {
          key: "chat:" + chats.get(a.id),
          path: visitPath(home, host.home, host.scale < 1 ? 1.25 : 1.95),
        } : null;
      const slot = turns.get(actor);
      const perch = climb(actor, home, bay, slot, slot != null && typing, dt, reduce,
        slot != null && watching);
      if (!perch && !actor.pop)
        movement.update(actor, home, chat ?? play?.request, dt, reduce);
      place(m, actor, dt, reduce);
      if (!returning && !actor.leg && actor.position.equals(home))
        actor.floorSpot = requests[i].spot;
      const laptop = !perch && (typing || watching);
      const dest = new T.Vector3(seats[bay][0] - 1.18, 0, seats[bay][1] - 0.16);
      const wave =
        m.p.visible && !actor.leg && !actor.visit && play?.reading == null
          ? completions.wave(a, t)
          : null;
      const quiet =
        !movement.recall.active && m.p.visible &&
        !actor.leg &&
        !actor.visit &&
        !play &&
        !perch &&
        wave == null &&
        !interrupted && offDuty(a, completions.pending(a));
      const rest = deskBreak(actor, quiet, dt, index, reduce);
      const sleeping = rest === "nap";
      const pose = deskPose(a, interrupted || actor.leg || actor.visit);
      const playing = play && (actor.visit || play.settled);
      if (!actor.leg) {
        const direction =
          playing && play.sinceCall >= 0
            ? play.target
            : pose === "typing"
              ? dest
              : null;
        const heading = direction
          ? Math.atan2(
              direction.x - m.p.position.x,
              direction.z - m.p.position.z,
            )
          : 0.52 + (playing ? 0.42 * Math.sin(s * 3) : 0);
        const spot = slots.get(a.id).slot;
        const yaw = spot === 4 || spot === 5 ? -Math.sign(home.x) * 0.65 : spot % 2 ? -0.27 : 0.32;
        face(m.p, dialogue?.id === a.id ? orbit.yaw : laptop ? yaw : heading, dt, reduce);
      }
      m.body.rotation.x = 0;
      m.body.rotation.z = 0;
      if (m.rays) m.rays.visible = false;
      if (m.report) m.report.visible = false;
      m.body.position.y =
        -0.58 + (sleeping ? 0.045 * Math.sin(s * 1.8) : 0.08 * Math.sin(s * 5));
      m.head.rotation.y = 0;
      m.head.rotation.z = 0.04 * Math.sin(s * 2);
      m.feet.forEach((f, k) => {
        f.position.x = k ? 0.267 : -0.267;
        f.position.y = 0.2;
        f.position.z = actor.leg ? 0.26 * Math.sin(s * 14 + k * Math.PI) : 0.31;
      });
      m.head.rotation.x = 0;
      m.mouth.scale.y = 1;
      m.hands.forEach((h, k) => h.position.set(k ? 0.47 : -0.47, 1.34, 0.49));
      m.eyes.forEach((e) => (e.scale.y = sleeping ? 0.1 : 1));
      gaze.add(actor, m, sleeping || rest === "doze" ? "sleep" : dialogue?.id === a.id ? "dialogue"
        : laptop || perch?.typing || perch?.watching ? "screen" : "free");
      lapWork(m, actor, s, dt, reduce, laptop, watching);
      if (actor.laptopTyping && dt > 0)
        audio.typing = Math.max(audio.typing, loudness(m.p.position));
      if (perch) perchMini(m, actor, perch, s, reduce);
      else if (
        !playing &&
        wave == null &&
        pose !== "typing" &&
        !cheerFor(a, t)
      )
        deskGesture(m, pose, s, reduce);
      relax(m, rest, actor.quietTime);
      if (playing) toddle(m, actor, play, s);
      if (play?.treat && play.eating != null && actor.visit === play.request && !actor.leg) {
        const snack = play.treat === "snack";
        const holding = play.eating > 0.45;
        (snack ? m.cookie : m.cup).visible = holding;
        refreshment(m, play.request, snack, play.eating, holding, dt, reduce);
      }
      if (play?.reading >= 0) {
        if (play.reading < 1.55) {
          speakPose(m, s, reduce, false);
          audio.baby = Math.max(audio.baby, loudness(m.p.position));
        }
        readReport(m, play.reading, true);
      }
      if (wave != null) m.p.rotation.y = 0.62;
      cheerPose(
        m,
        reduce && wave != null ? 1 : wave,
        !reduce && cheerFor(a, t),
        s,
        true,
      );
      affection(m, a, reduce);
      snore(m, sleeping, s, reduce);
      wakeUp(m, actor, rest, dt, reduce);
      if (movement.recall.active && !reduce) perkUp(m, movement.recall.age, true);
      if (dt > 0 && actor.visible) {
        if (play?.reply) effect("reply", 0.2, 0, loudness(m.p.position));
        if (sleeping)
          audio.snoring = Math.max(audio.snoring, loudness(m.p.position));
      }
    });
  }
  for (let i = used; i < minis.length; i++) minis[i].p.visible = false;
  // Mini conversations use their actual positions in the aisle.
  const family = new Map();
  if (!used || movement.recall.active) return family;
  const ready = a => {
    const actor = movement.actors.get(a.id);
    if (!actor?.visible || actor.leg || actor.perch || arrivals.has(a.id)) return false;
    return chats.has(a.id) ? actor.visit?.key === "chat:" + chats.get(a.id) : !actor.visit;
  };
  const celebrated =
    included[agents.findIndex((a) => a.id === completions.cheer?.id)];
  for (const [i, a] of agents.entries()) {
    if (
      a.state === "done" ||
      !included[i].p.visible ||
      movement.actors.get(a.id)?.leg
    )
      continue;
    if (a.parentId != null && !reduce && celebrated && cheerFor(a, t)) {
      const delta = celebrated.p.position.clone().sub(included[i].p.position);
      included[i].p.rotation.y = Math.atan2(delta.x, delta.z);
      continue;
    }
    if (!ready(a)) continue;
    const meeting = agents
      .map((b, j) => j)
      .filter((j) => {
        const b = agents[j];
        return (
          i !== j &&
          ready(b) &&
          b.state !== "done" &&
          (a.parentId != null || b.parentId != null) &&
          talkingTogether(a, b)
        );
      });
    if (!meeting.length) continue;
    const point = meeting
      .reduce((v, j) => v.add(included[j].p.position), new T.Vector3())
      .multiplyScalar(1 / meeting.length);
    if (a.parentId != null) {
      point.sub(included[i].p.position);
      included[i].p.rotation.y = Math.atan2(point.x, point.z);
      const participants = [i, ...meeting].sort((a, b) => a - b);
      if (!dialogue && participants[Math.floor(t / 1.65) % participants.length] === i) {
        audio.baby = Math.max(audio.baby, loudness(included[i].p.position));
        speakPose(included[i], t, reduce);
      }
    } else {
      family.set(i, point);
      if (Math.floor(t / 1.65) % (meeting.length + 1) !== 0)
        audio.listening.add(i);
    }
  }
  return family;
}
// Only the stationary room casts into the baked shadow map.
for (const { p } of pets) p.traverse((o) => (o.castShadow = false));
for (const root of [
  room,
  gymRoom,
  kitchenRoom,
  hallPlug,
  conferenceRoom,
  secondRoom,
  passage,
  wing,
])
  batch(root);
refreshRooms();
if (!preview) changeDesign(savedDesign());
gl.shadowMap.autoUpdate = false;
gl.shadowMap.needsUpdate = true;
let focus, following;
export function focusAgent(id) {
  resize(0);
  following = id;
}

// Recenter from the live rig each frame, including minis perched on a desk.
// Store the offset in the normal pan coordinates so a drag can take over.
function followWorker(all) {
  if (following == null) return;
  const i = all.findIndex(a => a.id === following);
  if (i < 0) return resize(0);
  const mini = all[i].parentId != null;
  const worker = mini ? minis.find(m => m.index === i) : pets[i];
  if (!worker?.p.visible) return;
  const center = worker.p.position.clone();
  center.y += mini ? 1.38 * worker.p.scale.y : 1.48;
  center.project(camera);
  const unit = Math.max((mini ? 4.6 : 7) / w, (mini ? 5 : 7.5) / h);
  const factor = (camera.right - camera.left) / (w * unit);
  dx = (dx - (center.x * w) / 2) * factor;
  dy = (dy + (center.y * h) / 2) * factor;
  zoom *= factor;
  resize();
}

export function focusProject(group) {
  resize(0);
  focus = group;
  if (group) resize(1);
}
let zoom = 1,
  dx = 0,
  dy = 0,
  w,
  h;
function viewCenter() {
  const center = new T.Vector3().unproject(camera);
  const direction = camera.getWorldDirection(new T.Vector3());
  return center.addScaledVector(direction, (1.4 - center.y) / direction.y);
}

let tour;
export function cinematic(on) {
  if (on) {
    following = focus = null;
    orbit.turn = null;
    tour = new OfficeTour({
      center: viewCenter(), yaw: orbit.yaw,
      span: (camera.right - camera.left) * Math.min(1, h / w),
    });
  } else if (tour) {
    tour = null;
    orbit.index = wrap(4 - Math.round(orbit.yaw * 4 / Math.PI));
  }
}

export function turnCamera(dt, reduce, agents) {
  if (tour) {
    const people = [];
    for (const [i, agent] of agents.entries()) {
      const mini = agent.parentId != null;
      const model = mini ? minis.find(m => m.index === i) : pets[i];
      if (!model?.p.visible) continue;
      people.push({ id: agent.id, mini, position: model.p.position,
        working: agent.state === "working" || agent.state === "thinking" });
    }
    const view = tour.advance(people, dt, reduce);
    if (view) {
      orbit.yaw = view.yaw;
      resize(1, 0, 0, view.center.clone(), view.span / Math.min(w,h));
    } else {
      orbit.index = wrap(4 - Math.round(orbit.yaw * 4 / Math.PI));
      orbit.advance(dt, reduce);
      resize(0);
    }
    return;
  }
  if (!orbit.advance(dt, reduce)) return;
  if (following != null || (zoom === 1 && !dx && !dy)) return resize();
  // Turn around the point at desk height under the center of the screen.
  resize(1, 0, 0, viewCenter());
}

export function resize(factor = 1, x = 0, y = 0, anchor = null, shotScale = null) {
  if (factor === 0) focus = null;
  if (factor !== 1 || x || y) following = null;
  w = Math.max(1, innerWidth);
  h = Math.max(1, innerHeight);
  const limit = (w <= 740 ? 9 : 2.7) + extraRows;
  zoom = factor === 0 ? 1 : Math.min(Math.max(limit, zoom), Math.max(0.78, zoom * factor));
  const clamp = (a, n) => Math.min(n, Math.max(-n, a));
  dx = factor === 0 ? 0 : clamp(dx + x, w * 0.58 * zoom);
  dy = factor === 0 ? 0 : clamp(dy + y, h * 0.58 * zoom);
  const west = -7.65;
  const east = upgrades.gym
    ? 23.45
    : upgrades.extraRooms
      ? 21.85
      : upgrades.conference
        ? 17.05
        : 12.45;
  const shrink = 35.95 - (east - west);
  const hasHall = kitchenRoom.visible && !focus;
  const mid = centerZ + ((focus ? focus.start + focus.end - 2 : extraRows) * pitch) / 2;
  const dist = 1.45 + extraRows * 0.4;
  camera.far = 100 * dist;
  let scale, u, v;
  if (preview) {
    const height = hasHall ? 26.7 : 24.6 - shrink * 0.31;
    scale = Math.max((41.4 - shrink * 0.8) / w, height / h);
    const centerX = (east + west) / 2;
    camera.position.set(centerX + 12 * dist, 12.3 * dist, mid + 16 * dist);
    camera.lookAt(centerX, 0, mid);
    u = 0;
    v = hasHall ? 3.05 : 2.1;
  } else {
    const maxZ = floorEnd + extraRows * pitch;
    const rooms = focus
      ? [[west, 7.65, rowZ(focus.start) - 2.5, rowZ(focus.end - 1) + 6]]
      : [[west, 7.65, -5.85, maxZ], [7.65, east, -5.85, 12.3]];
    if (hasHall) rooms.push([kitchenWest - 0.13, arcadeEast + 0.25, -19.4, -9.6]);
    if (!focus && upgrades.extraRooms) rooms.push([7.65, 21.85, 3.58, maxZ]);
    const view = frameOffice(orbit.yaw, rooms, w, h - (w < 650 ? 144 : 128));
    if (shotScale) zoom = view.scale / shotScale;
    scale = view.scale / zoom;
    camera.position.set(20 * Math.sin(orbit.yaw) * dist, 12.3 * dist, 20 * Math.cos(orbit.yaw) * dist);
    camera.lookAt(0, 0, 0);
    if (anchor) {
      camera.updateMatrixWorld();
      anchor.applyMatrix4(camera.matrixWorldInverse);
      dx = (view.u - anchor.x) / scale;
      dy = (anchor.y - view.v) / scale;
    }
    u = view.u - dx * scale;
    v = view.v + dy * scale;
  }
  Object.assign(camera, {
    left: u - (w * scale) / 2,
    right: u + (w * scale) / 2,
    bottom: v - (h * scale) / 2,
    top: v + (h * scale) / 2,
  });
  if (featuredDesk) {
    const [x, z] = seats[0];
    const center = new T.Vector3(x, 0.85, z + 0.85);
    camera.position.copy(center).add(new T.Vector3(10, 10.8, 16));
    camera.lookAt(center);
    const unit = Math.max(9.6 / w, 7.06 / h);
    Object.assign(camera, {left:-w*unit/2, right:w*unit/2, top:h*unit/2, bottom:-h*unit/2});
  }
  camera.updateProjectionMatrix();
  camera.updateMatrixWorld();
  ear = viewCenter();
}

// setSize clears WebGL immediately. Keep the last frame on screen between
// resize events and the next draw, including while dragging a window border.
function fitCanvas() {
  const r = featuredDesk ? Math.min(0.82, 400 / w) : Math.min(0.93, 715 / w, 610 / h);
  const width = Math.max(1, Math.round(w * r));
  const height = Math.max(1, Math.round(h * r));
  if (canvas.width !== width || canvas.height !== height)
    gl.setSize(width, height, false);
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
  for (const { name, bounds, owner, side } of fixtures) {
    if (!available({ owner }) || (side && wallAlpha(side, orbit.yaw) < 0.5)) continue;
    if (!ray.ray.intersectBox(bounds, point)) continue;
    const distance = point.distanceToSquared(ray.ray.origin);
    if (distance < closest) {
      closest = distance;
      item = name;
    }
  }
  if (typeof item === "string" && item.startsWith("Computer ")) {
    const occupant = computers.get(Number(item.slice(9)));
    return occupant == null ? -1 : "Screen " + occupant;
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
  if (following != null) resize(0);
  helloUntil = goodbyeUntil = -1;
  disputes.events.clear();
  pats.clear();
  arrivals.clear();
  visits.clear();
  outing = null;
  seenBreaks.clear();
  workouts = workoutSchedule();
  arcadeRequest = false;
  kitchenBreak = kitchenSchedule();
  gymRequest = false;
  movement = new OfficeTraffic();
  for (const d of departures) d.active = d.p.visible = false;
}
function face(model, target, dt, reduce) {
  const d = target - model.rotation.y;
  model.rotation.y +=
    Math.atan2(Math.sin(d), Math.cos(d)) *
    (reduce ? 1 : 1 - Math.exp(-10 * dt));
}
let lastCheer = null;
let dialogue = null;
export function address(id, modal) {
  dialogue = modal ? { id, modal, age: 0 } : null;
}
function showDialogue(all, dt, reduce, audio) {
  if (!dialogue) return;
  const { id, modal } = dialogue;
  const i = all.findIndex((a) => a.id === id);
  const model =
    id === null
      ? animateAnnex.secretary
      : all[i]?.parentId != null
        ? minis.find((m) => m.index === i)
        : pets[i];
  if (!model?.p.visible) return;
  dialogue.age += dt;
  if (id === null) face(model.p, orbit.yaw, dt, reduce);
  model.head.rotation.x = -0.24;
  model.head.rotation.y = 0;
  model.head.rotation.z = reduce ? 0 : 0.065 * Math.sin(dialogue.age * 4);
  model.mouth.scale.y = 1;
  const line = modal.querySelector(".line");
  const text = line?.hidden ? all[i]?.question : line?.textContent;
  if (text && dialogue.text !== text) {
    dialogue.text = text;
    dialogue.age = 0;
    dialogue.duration = Math.min(4.5, Math.max(0.55, text.length * 0.047));
  }
  if (text && dialogue.age < dialogue.duration) {
    const mini = all[i]?.parentId != null;
    audio.speaking = mini ? 0 : loudness(model.p.position);
    audio.baby = mini ? loudness(model.p.position) : 0;
    speakPose(
      model,
      dialogue.age,
      reduce,
      id !== null && visits.get(i)?.key !== "break" && !completions.pending(all[i]),
    );
  }
  const head = model.head.getWorldPosition(new T.Vector3()).project(camera);
  const x = ((head.x + 1) * w) / 2,
    y = ((1 - head.y) * h) / 2;
  const width = modal.offsetWidth,
    height = modal.offsetHeight;
  const left = Math.max(10, Math.min(w - width - 10, x - width / 2));
  const gap = Math.min(105, (1.35 * w) / (camera.right - camera.left));
  const below = y < height + gap + 10;
  const top = below ? y + gap : y - height - gap;
  modal.style.setProperty("--x", Math.round(left) + "px");
  modal.style.setProperty(
    "--y",
    Math.max(8, Math.min(h - height - 8, Math.round(top))) + "px",
  );
  modal.style.setProperty(
    "--tip",
    Math.round(Math.max(22, Math.min(width - 22, x - left))) + "px",
  );
  modal.classList.toggle("below", below);
  modal.classList.add("placed");
}
export function draw(all, t, dt, labels, reduce, demo) {
  fitCanvas();
  if (introTime > 0) {
    introTime = reduce ? 0 : Math.max(0, introTime - dt);
    camera.zoom = 1 - 0.66 * (introTime / 1.25) ** 3;
    camera.updateProjectionMatrix();
    if (introTime > 0.36) dt = 0;
  }
  kettle(reduce ? 0 : t);
  animateItems(reduce);
  const { recall } = movement;
  recall.tick(movement.actors, dt);
  const seating = layout(all);
  const meetingRooms = seating.sections;
  // Keep the last occupied strip clear until the hatch return or move
  // completes. Otherwise a shrinking crew can land inside a rebuilt desk.
  const occupied = new Map();
  function reserveFloor(actor) {
    if (actor.floorSpot >= 6)
      occupied.set(actor.family, Math.max(occupied.get(actor.family) ?? 0, actor.floorSpot + 1));
  }
  for (const actor of movement.actors.values()) reserveFloor(actor);
  for (const d of departures) if (d.active) reserveFloor(d.actor);
  const openFloor = floorPlan(seating, occupied);
  const { managers: agents, slots, bays, sections } = seating;
  // Keep the floor beneath the last traveler until their row is empty.
  let needed = sections.length * 2;
  const ids = new Set(all.map((a) => a.id));
  // A restored session reuses its body position if it was still lingering.
  for (const d of departures) {
    const a = d.actor;
    if (!d.active || !ids.has(d.sessionId) || !(a.rest > 0)) continue;
    d.active = d.p.visible = false;
    movement.resume(d.sessionId, a);
    arrivals.delete(d.sessionId);
  }
  for (const id of arrivals.keys()) if (!ids.has(id)) arrivals.delete(id);
  for (const [id, a] of movement.actors) {
    if (!ids.has(id) || (a.scale < 1) !== slots.has(id)) {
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
  const movingOut = departures.some(d => d.active && occupied.has(d.parentId));
  deskRoots.forEach((root, i) => {
    const closing = !root.visible && movingOut;
    const show = !openFloor.has(Math.floor(i / 2)) && (!closing || bays.includes(i));
    if (show !== root.visible) gl.shadowMap.needsUpdate = true;
    root.visible = show;
  });
  if (focus) {
    const current = seating.groups.get(focus.key);
    if (!current || focus.start !== current.start || focus.end !== current.end)
      focusProject(current);
  }
  for (const swivel of swivels) swivel.rotation.y = 0;
  movement.door = frontDoor;
  if (frontDoor.advance(dt, reduce, wallAlpha("south", orbit.yaw))) {
    effect("door", 0.9, 0, loudness(doorPoint));
    effect("bell", 0.9, 0.14, loudness(doorPoint));
  }
  for (const keyboard of keyboards) keyboard.begin();
  const closing = new Map();
  for (const d of departures) {
    if (d.hatch) d.hatch.frame.visible = false;
    if (!d.active) continue;
    if (d.parentId != null && ids.has(d.sessionId)) retire(d);
    else if (d.parentId == null) closing.set(d.sessionId, d);
  }
  for (const worker of pets) if (worker.hatch) worker.hatch.frame.visible = false;
  const { returning, popping } = hatchQueue(all, arrivals, movement.actors, departures, reduce);
  const hosts = new Set([...returning.keys(), ...popping.keys()]);
  exits(t, dt, reduce, returning, closing);
  const arriving = new Set();
  visits.clear();
  for (const [i, a] of agents.entries()) {
    const home = pets[bays[i]].home;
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
  // Actual conversations, requests and celebrations take priority over play.
  const contests = recall.active ? new Map() : disputes.update(agents, upgrades, t, reduce);
  const busy = new Set([...pats.keys(), ...hosts]);
  if (dialogue) busy.add(dialogue.id);
  for (const [guest, trip] of contests) {
    busy.add(agents[guest].id);
    busy.add(agents[trip.host].id);
  }
  for (const a of all) {
    if (a.talkingTo != null) busy.add(a.talkingTo);
    if (cheerFor(a, t)) busy.add(a.id);
  }
  if (outing) busy.add(outing.uid);
  const chats = recall.active ? new Map() : miniVisits(all);
  const listeners = new Set(chats.values());
  for (const [visitor, host] of chats) {
    if (hosts.has(host)) chats.delete(visitor);
    busy.add(visitor);
    busy.add(host);
  }
  const plans = runRoundups(all, seating, movement, t, reduce, busy, preview, {
    kitchen: upgrades.kitchen && !preview, recall: recall.active,
  });
  const audio = { typing: 0, speaking: 0, baby: 0, snoring: 0, listening: new Set() };
  const talking = drawMinis(all, popping, chats, seating, plans, t, dt, reduce, audio);
  const screens = deskScreens(all, agents, slots, reduce ? 0 : t, bays);
  const seated = new Map(bays.map((b, i) => [b, agents[i]]));
  terminals.forEach((fn, i) => {
    if (!seated.has(i))
      fn(keyboards[i].users.length > 0, reduce ? 3 : t, screens.get(i), demo);
  });
  furnishings.forEach((apply, i) => apply(seated.get(i), t, reduce));
  for (const { index, bay } of slots.values())
    if (!seated.has(bay)) seated.set(bay, all[index]);
  computers.clear();
  for (const [i, bay] of bays.entries()) computers.set(bay, i);
  for (const { index, bay } of slots.values())
    if (!computers.has(bay)) computers.set(bay, index);
  plaques.forEach((apply, i) => apply(seated.get(i)));
  const groups = recall.active ? agents.map((_, i) => [i]) : meetingGroups(agents);
  if (!recall.active) breaks(agents, groups, t, bays, plans, busy, reduce);
  if (outing && (hosts.has(outing.uid) || listeners.has(outing.uid))) outing = null;
  animateLounge(t, (outing?.lounge && outing.couch == null) || started.has("Arcade"), reduce);
  for (const weight of gym.weights) weight.visible = false;
  for (const [i, group] of groups.entries()) {
    const actor = movement.actors.get(agents[i].id);
    const other = group.find((j) => j !== i);
    const venue =
      group.length > 1 && group.map((j) => agents[j].venue).find(Boolean);
    const conference =
      upgrades.conference &&
      group.length <= 4 &&
      venueRow(venue) >= 0 &&
      venueRow(venue) < (upgrades.extraRooms ? 2 + extraRows : 1);
    const gathering = group.length > 2 || !!venue;
    const visitor = gathering || walksToMeeting(agents, group, i);
    const resting = outing?.i === i;
    const home = pets[bays[i]].home;
    const roundup = plans.get(agents[i].id)?.request;
    const pending = contests.get(i);
    const roomHost = pending && movement.actors.get(agents[pending.host].id);
    // Let the current host clear the door before a challenger approaches.
    const challenge = roomHost?.ready && roomHost.visit ? pending : null;
    const key = challenge
      ? challenge.key
      : roundup
        ? roundup.key
        : resting
          ? "break"
          : visitor
            ? (venue || "") +
              JSON.stringify(group.map((j) => [j, agents[j].id]))
            : "";
    let request = null;
    if (key && !arriving.has(i) && !hosts.has(agents[i].id)) {
      request = challenge
        ? challengeVisit(challenge, home)
        : (roundup ?? {
            key,
            reserveReturn: resting && !!(outing.call || outing.handoff),
            speed: conference || resting ? 6.5 : undefined,
            path: resting
              ? outing.path
              : conference
                ? conferencePath(home, venue, group.indexOf(i), group.length)
                : venue
                  ? hallPath(
                      home,
                      group.map((j) => bays[j]),
                      bays[i],
                      1 + extraRows,
                    )
                  : gathering
                    ? meetingPath(home, 1 + extraRows)
                    : visitPath(home, pets[bays[other]].home),
          });
    }
    const outside = !actor.visible;
    // Finish a hatch crossing at the original chair even if seats move.
    const hosting = !reduce && hosts.has(agents[i].id);
    const stay = hosting && actor.visit?.key === "stand";
    if (hosting && (stay || !arriving.has(i))) request = hatchVisit(actor);
    movement.update(actor, stay ? actor.home : home, request, dt, reduce);
    if (outside && actor.leg === "in" && upgrades.reception && !reduce)
      greet(t);
    place(pets[i], actor, dt, reduce);
    if (actor.visit) visits.set(i, actor.visit);
    else visits.delete(i);
    actor.ready =
      actor.visible &&
      !actor.leg &&
      (actor.visit?.key ?? "") === key &&
      !arriving.has(i);
    if (!actor.visit && !arriving.has(i) && !hosting) completions.wave(agents[i], t);
  }
  followWorker(all);
  animateAnnex(all, t, reduce, sections, preview, meetingRooms);
  greeting.hidden = !upgrades.reception || t >= helloUntil || !!dialogue;
  if (!greeting.hidden) {
    position(greeting, animateAnnex.secretary.p.position, 3.32);
    if (helloUntil - t > 1.15) {
      audio.speaking = loudness(animateAnnex.secretary.p.position);
      speakPose(animateAnnex.secretary, t, reduce, false);
    }
  }
  if (dialogue?.id !== null)
    face(animateAnnex.secretary.p, greeting.hidden ? 0.3 : 0, dt, reduce);
  for (const [i, group] of groups.entries()) {
    // Each group shares its center. Calculate it once after everyone arrives.
    if (group[0] !== i || group.length < 2) continue;
    if (group.every((k) => movement.actors.get(agents[k].id).ready)) {
      const center = new T.Vector3();
      for (const k of group) center.add(pets[k].p.position);
      center.multiplyScalar(1 / group.length);
      for (const k of group) talking.set(k, center);
    }
  }
  const arguing = new Map();
  for (const [guest, { event, host, key }] of contests) {
    const visitor = movement.actors.get(agents[guest].id);
    const incumbent = movement.actors.get(agents[host].id);
    if (
      !visitor?.ready ||
      visitor.visit?.key !== key ||
      !incumbent?.ready ||
      !incumbent.visit
    )
      continue;
    event.arrived ??= t;
    talking.set(host, visitor.position);
    talking.set(guest, incumbent.position);
    arguing.set(host, { age: t - event.arrived, reply: true });
    arguing.set(guest, { age: t - event.arrived, reply: false });
  }

  const party = agents.length > 1 ? partyAge(t, preview, reduce) : null;
  const celebrant = all.findIndex((a) => a.id === completions.cheer?.id);
  const target =
    celebrant >= 0 && all[celebrant].parentId != null
      ? minis.find((m) => m.index === celebrant)?.p
      : pets[celebrant]?.p;
  pets.forEach(({ p, body, head, hands, feet, eyes, mouth }, i) => {
    if (pets[i].confetti) pets[i].confetti.visible = false;
    const agent = agents[i];
    if (!agent) {
      p.visible = false;
      return;
    }
    const actor = movement.actors.get(agent.id);
    labels[i].tag.hidden = !actor.visible;
    if (!actor.visible) {
      labels[i].bubble.hidden = true;
      terminals[bays[i]](false, 0);
      return;
    }
    pets[i].dress(agent);
    const stop = outing?.i === i && actor.ready && actor.visit?.key === "break";
    if (stop) outing.arrival ??= t;
    const atStation = stop ? t - outing.arrival : 0;
    const training = stop && outing.gym;
    const gaming = stop && outing.lounge;
    const seatedBreak = gaming && outing.couch != null;
    const holding = stop && !training && !gaming && (reduce || atStation > 0.45);
    pets[i].cup.visible = holding && !outing.snack;
    pets[i].cookie.visible = holding && outing.snack;
    const away = visits.has(i) || arriving.has(i);
    const wave = away ? null : completions.wave(agent, t);
    const cheering = !away && !reduce && target && cheerFor(agent, t);
    const play = plans.get(agent.id);
    const calling = play && play.sinceCall >= 0 && actor.ready;
    if (pets[i].rays) pets[i].rays.visible = false;
    if (pets[i].report) pets[i].report.visible = false;
    if (pets[i].burst) pets[i].burst.visible = false;
    if (pets[i].toss) pets[i].toss.visible = false;
    const hatch = actor.visit?.key === "stand";
    const addressing = dialogue?.id === agent.id || !!hatch;
    const other = talking.get(i);
    const dancing =
      !recall.active && party != null &&
      !addressing &&
      !away &&
      !cheering &&
      !play &&
      wave == null &&
      other === undefined &&
      !pats.has(agent.id) &&
      canDance(agent);
    const quiet =
      !recall.active && !dancing &&
      !cheering &&
      !play &&
      !addressing &&
      !away &&
      other === undefined &&
      wave == null &&
      !pats.has(agent.id) && offDuty(agent, completions.pending(agent));
    const rest = deskBreak(actor, quiet, dt, i, reduce);
    const sleeping = rest === "nap";
    const walk = actor.angle != null,
      pose = deskPose(
        agent,
        addressing ||
          dancing ||
          away ||
          cheering ||
          wave != null ||
          other !== undefined ||
          pats.has(agent.id) ||
          (labels[i].message?.direct &&
            showMessage(labels[i].message, t, false)),
      ),
      think = pose === "thinking",
      waiting = typeCall(actor, agent, pose === "typing" && keyboards[bays[i]].wasTyping(actor, 2), dt),
      work = pose === "typing" && !waiting,
      watching = (pose === "typing" && waiting) || (pose === "listening" && !!agent.toolEvent);
    gaze.add(actor, pets[i], sleeping || rest === "doze" ? "sleep" : addressing ? "dialogue"
      : work || watching ? "screen" : "free");
    const s = reduce ? 0 : t + i * 2,
      beat = Math.sin(s * 13);
    terminals[bays[i]](
      work || watching || keyboards[bays[i]].users.length > 0,
      reduce ? 3 : t,
      screens.get(bays[i]),
      demo,
    );
    if (addressing && !walk) face(p, hatch ? hatchYaw : orbit.yaw, dt, reduce);
    else if (wave != null) face(p, 0.62 + 0.11 * Math.sin(s * 5), dt, reduce);
    else if (cheering)
      face(
        p,
        Math.atan2(
          target.position.x - p.position.x,
          target.position.z - p.position.z,
        ),
        dt,
        false,
      );
    else if (calling) {
      face(
        p,
        Math.atan2(play.target.x - p.position.x, play.target.z - p.position.z),
        dt,
        reduce,
      );
    } else if (other !== undefined && !arriving.has(i)) {
      const dir = other.clone().sub(p.position);
      face(p, Math.atan2(dir.x, dir.z), dt, reduce);
    } else if (stop) {
      const reach = Math.PI;
      face(p, seatedBreak ? Math.atan2(sofas[outing.couch].dx, sofas[outing.couch].dz) : holding || training ? 0.52 : reach, dt, reduce);
    } else if (!walk) {
      const monitor = new T.Vector3(
        seats[bays[i]][0] - 1.18,
        0,
        seats[bays[i]][1] - 0.16,
      );
      const angle = Math.atan2(
        monitor.x - p.position.x,
        monitor.z - p.position.z,
      );
      face(
        p,
        work || watching ? angle : 0.52 + (think ? 0.13 * Math.sin(s * 1.6) : 0),
        dt,
        reduce,
      );
    }
    body.position.y =
      -0.57 + (walk ? Math.abs(beat) * 0.16 : 0.046 * Math.sin(s * 3));
    head.rotation.y = 0;
    head.rotation.z = 0.043 * Math.sin(s * 3);
    head.rotation.x = other !== undefined ? 0.15 * Math.sin(s * 10) : 0;
    mouth.scale.y = other !== undefined ? 1.6 + beat : 1;
    for (let j = 0; j < 2; j++) {
      const k = 2 * j - 1;
      eyes[j].scale.y = sleeping ? 0.08 : 1;
      feet[j].position.set(
        k * 0.26,
        0.206 + (walk ? Math.max(0, k * beat) * 0.15 : 0),
        walk ? k * beat * 0.25 : 0.3,
      );
      hands[j].position.set(
        k * 0.37,
        1.28 +
          (walk ? 0.22 * k * beat : other !== undefined ? 0.18 * k * beat : 0),
        0.56,
      );
    }
    if (stop && !training && !gaming)
      refreshment(pets[i], outing, outing.snack, atStation, holding, dt, reduce);
    if (walk) {
      body.rotation.z = 0.085 * beat;
      hands.forEach(
        (hand, j) => (hand.position.z = 0.32 + 0.37 * beat * (j ? 1 : -1)),
      );
    } else body.rotation.z = sleeping ? 0.075 * Math.sin(s * 2) : 0;
    body.rotation.x = 0;
    const atKeys = work && !walk && !calling && actor.position.equals(actor.home) &&
      -Math.sin(p.rotation.y) > 0.88;
    if (!calling) deskGesture(pets[i], watching || (work && !atKeys) ? "watching" : pose, s, reduce);
    seatWorker(pets[i], actor, bays[i]);
    relax(pets[i], rest, actor.quietTime);
    if (atKeys) keyboards[bays[i]].use(pets[i], actor, 2, s);
    if (calling && play.reading >= 0) {
      if (play.reading > 2.25) {
        speakPose(pets[i], s, reduce, false);
        audio.speaking = Math.max(audio.speaking, loudness(p.position));
      }
      readReport(pets[i], play.reading, false);
    } else if (calling) beckon(pets[i], play.sinceCall);
    if (dancing) dance(pets[i], party, i);
    const protester = arguing.get(i);
    if (protester && !cheering)
      protest(pets[i], protester.age, protester.reply, reduce, other);
    cheerPose(pets[i], reduce && wave != null ? 1 : wave, cheering, s);
    affection(pets[i], agent, reduce);
    if (training) exercise(pets[i], gym.weights, atStation, reduce);
    if (seatedBreak) restOnSofa(pets[i], atStation, reduce, outing.couch);
    else if (gaming) playArcade(pets[i], atStation, reduce);
    snore(pets[i], sleeping, s, reduce);
    wakeUp(pets[i], actor, rest, dt, reduce);
    if (recall.active && !reduce) perkUp(pets[i], recall.age, false);
    if (dt > 0) {
      if (calling && play.call) effect("call", 0.42, 0, loudness(p.position));

      if (sleeping)
        audio.snoring = Math.max(audio.snoring, loudness(p.position));
    }
    labels[i].bubble.classList.toggle("travelling", away);
    const { bubble, message, tag } = labels[i];
    const onBreak = visits.get(i)?.key === "break";
    const visible =
      !agent.compacting && showMessage(message, t, onBreak) &&
      (message.type !== "thinking" || think);
    if (!visible && !bubble.hidden && bubble.matches(":hover")) {
      tag.classList.remove("reveal");
    }
    if (visible) typeBubble(bubble, message, t, reduce);
    const line =
      visible &&
      message.type !== "thinking" &&
      t <= message.steps.at(-1).at + 0.1;
    const group = groups[i];
    const turn =
      other !== undefined &&
      (protester || (!audio.listening.has(i) && group[Math.floor(t / 1.65) % group.length] === i));
    if (!dialogue && !walk && (line || turn)) {
      audio.speaking = Math.max(audio.speaking, loudness(p.position));
      if (!protester && wave == null && !cheering && !dancing)
        speakPose(pets[i], s, reduce, !agent.question && !stop && !work && !watching);
    } else if (other !== undefined && !protester) mouth.scale.y = 1;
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
  for (const keyboard of keyboards) {
    if (keyboard.animate(dt, reduce) && dt > 0)
      audio.typing = Math.max(audio.typing, loudness(keyboard.board.getWorldPosition(keySound)));
  }
  for (const [id, child] of popping) {
    const actor = movement.actors.get(child);
    if (!actor?.pop) continue;
    const mini = minis.find(m => m.index === slots.get(child).index);
    const manager = pets[agents.findIndex(a => a.id === id)];
    if (enterDoor({ ...mini, actor }, manager, dt, actor.pop)) {
      delete actor.pop;
      arrivals.delete(child);
    }
  }
  for (const [id, d] of returning) {
    if (!d.active || !d.approach || d.actor.leg || d.actor.visit !== d.approach) continue;
    const manager = pets[agents.findIndex(a => a.id === id)] ?? closing.get(id);
    if (!manager || enterDoor(d, manager, dt)) retire(d);
  }
  for (let i = agents.length; i < all.length; i++) {
    const { bubble, message } = labels[i];
    const mini = minis.find((m) => m.index === i);
    const actor = movement.actors.get(all[i].id);
    bubble.hidden =
      !showMessage(message, t, false) ||
      (message.type === "thinking" && (actor?.visit || actor?.perch)) ||
      !mini?.p.visible ||
      !!actor?.leg ||
      (!!actor?.visit && !actor.visit.key.startsWith("chat:"));
    if (!bubble.hidden) {
      typeBubble(bubble, message, t, reduce);
      position(bubble, mini.p.position, 2.92 * mini.p.scale.y, 15);
    }
  }
  // Give help requests the clearest space. Lift overlapping bubbles by one line at a time.
  const balloons = labels
    .slice(0, all.length)
    .map(({ bubble: b }, i) => ({ b, i }))
    .filter(({ b }) => !b.hidden);
  for (const { b } of balloons) b.style.translate = "";
  const boxes = balloons
    .map(({ b, i }) => ({
      b,
      i,
      r: b.getBoundingClientRect(),
      color: getComputedStyle(b).getPropertyValue("--speech-fill"),
    }))
    .filter((o) => o.r.width)
    .sort((a, b) => b.r.bottom - a.r.bottom);
  const placed = [];
  for (const { b, i, r, color } of boxes) {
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
    const speaker =
      i < agents.length ? pets[i] : minis.find((m) => m.index === i);
    const head = speaker.head.getWorldPosition(new T.Vector3()).project(camera);
    const box = {
      left: r.left + shift,
      right: r.right + shift,
      top: r.top - lift,
      bottom: r.bottom - lift,
    };
    placed.push(box);
    tails.add(
      box,
      { x: ((head.x + 1) * w) / 2, y: ((1 - head.y) * h) / 2 },
      b.dataset.type === "thinking",
      w <= 740 || h <= 575,
      color,
    );
  }
  // The same completion arrives with each poll. A fresh cheer is created
  // once, when the manager or mini actually starts waving.
  if (completions.cheer !== lastCheer) {
    lastCheer = completions.cheer;
    if (lastCheer) {
      const volume = target ? alertLevel(loudness(target.position)) : 1;
      effect("hey", 0.7, 0, volume);
      effect("yay", 2.25, 0.44, volume);
    }
  }
  snoring(audio.snoring);
  typing(audio.typing);
  if (clickMouse(audio.typing, dt)) effect("mouse", 0.45, 0, audio.typing);
  tails.finish();
  showOutfit();
  showDialogue(all, dt, reduce, audio);
  if (upgrades.reception && !featuredDesk) {
    const bot = animateAnnex.secretary;
    gaze.add(bot, bot, dialogue?.id === null ? "dialogue" : "free");
  }
  gaze.update(dt, reduce);
  const audible = dt > 0 && (dialogue || !document.querySelector("dialog[open]"));
  babble(audible ? audio.speaking : 0);
  babyTalking(audible ? audio.baby * 0.82 : 0);
  // The room preview looks in from a fixed southeast angle. Cut away
  // its two near walls too. The isolated desk has no exterior walls.
  if (!featuredDesk) walls.update(preview ? Math.atan2(12, 16) : orbit.yaw);
  gl.render(stage, camera);
}
