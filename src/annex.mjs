import {
  box,
  cyl,
  group,
  ink,
  paper,
  rose,
  gold,
  soft,
  lit,
} from "./geometry.mjs";
import { createRobot } from "./robot.mjs";
import { tableCenter, floorEnd } from "./navigation.mjs";
import { completions } from "./lifecycle.mjs";
import { MeshStandardMaterial } from "three";

// A cutaway front and two open doorways keep both cross aisles visible.
export function buildAnnex({ room, scene, finish, target, wall, started }) {
  const glass = new MeshStandardMaterial({
    color: 0x9edffa,
    transparent: true,
    opacity: 0.3,
    depthWrite: false,
  });
  function floor(x, start, w) {
    const d = floorEnd - start,
      mid = (start + floorEnd) / 2;
    for (const [y, h, edge, c] of [
      [-0.56, 0.28, 0, finish.base],
      [-0.34, 0.38, 0.09, finish.edge],
      [-0.14, 0.19, 0.12, finish.lip],
    ])
      box(room, c, x, y, mid, w + edge, h, d + edge * 2);
    const rows = Math.round(d / 0.72);
    for (let i = 0; i < rows; i++) {
      box(
        room,
        i % 2 ? finish.tile : finish.frame,
        x,
        -0.05,
        start + ((i + 0.5) * d) / rows,
        w,
        0.1,
        d / rows - 0.012,
      );
    }
  }
  floor(10.05, 5.845, 4.8);
  floor(17.15, -5.85, 9.4);
  wall(17.15, -5.68, 9.4, 0);
  function partition(x, z, w, turn = 0, h = 1.85) {
    const p = group(room, x, 0, z);
    p.rotation.y = turn;
    box(p, finish.trim, 0, 0.21, 0, w, 0.42, 0.18);
    box(p, glass, 0, h / 2, 0, w, h, 0.1);
    box(p, finish.sill, 0, h, 0, w, 0.12, 0.2);
    for (const end of [-1, 0, 1])
      box(p, finish.post, end * (w / 2 - 0.06), h / 2, 0, 0.12, h, 0.16);
  }
  partition(17.15, 3.52, 9.4, 0, 2.36);
  partition(17.15, 12.17, 9.4, 0, 0.78);
  const rooms = [];
  for (const venue of ["a", "b"]) {
    const { x, z } = tableCenter(venue);
    const first = venue === "a";
    const accent = first ? 0x54c5b6 : 0xb495eb,
      trim = first ? 0x2d8b94 : 0x75539e;
    const label = "Conference " + venue.toUpperCase();
    partition(12.45, z - 0.03, 4.98, Math.PI / 2);
    partition(21.76, z + 1.85, 8.46, Math.PI / 2, 0.76);
    const p = group(room, x, 0, z);
    // Inlaid carpet, trestle legs, a stack of papers and a little microphone.
    box(p, trim, 0, 0.007, 0.8, 8.58, 0.014, 5.54);
    box(p, paper, 0, 0.018, 0.8, 8.4, 0.012, 5.36);
    box(p, accent, 0, 0.03, 0.8, 8.26, 0.014, 5.22);
    for (const side of [-1, 1]) {
      box(p, finish.wood, side * 1.29, 0.65, 0, 0.33, 1.3, 1.28);
      box(p, ink, side * 1.29, 0.12, 0, 0.45, 0.14, 1.44);
    }
    soft(p, finish.wood, 0, 1.24, 0, 4.18, 0.32, 1.93);
    soft(p, finish.top, 0, 1.39, 0, 4.24, 0.18, 1.97, 0.08);
    for (const side of [-1, 1]) {
      const pad = group(p, side * 1.26, 1.48, 0.12 * side);
      pad.rotation.y = side * 0.19;
      box(pad, trim, 0, 0.03, 0, 0.71, 0.06, 0.85);
      box(pad, paper, 0, 0.07, 0, 0.6, 0.03, 0.76);
      for (let j = -1; j <= 1; j++)
        box(pad, 0xa9b6cc, 0, 0.09, 0.14 * j, 0.42, 0.015, 0.05);
      box(pad, rose, 0.38, 0.07, 0.21, 0.08, 0.08, 0.51);
    }
    cyl(p, ink, 0, 1.56, 0, 0.32, 0.14);
    const lamp = lit(0x6fffa1);
    cyl(p, lamp, 0, 1.65, 0, 0.18, 0.06);
    rooms.push({ venue, lamp });
    // Presentation board with a pixel letter and a chart.
    const screen = group(p, 0, first ? 2.72 : 1.87, -2.25);
    box(screen, finish.frame, 0, 0, 0, 5.16, 2.43, 0.18);
    box(screen, ink, 0, 0, 0.11, 4.96, 2.23, 0.1);
    const glyph = first
      ? ["010", "101", "111", "101", "101"]
      : ["110", "101", "110", "101", "110"];
    glyph.forEach((line, r) =>
      [...line].forEach((bit, c) => {
        if (bit === "1")
          box(
            screen,
            accent,
            -1.95 + c * 0.32,
            0.64 - r * 0.32,
            0.18,
            0.32,
            0.32,
            0.06,
          );
      }),
    );
    (first ? [2, 4, 3, 6, 7] : [6, 3, 5, 4, 7]).forEach((n, i) => {
      box(
        screen,
        i === 4 ? gold : accent,
        -0.45 + i * 0.56,
        n * 0.11 - 0.78,
        0.18,
        0.37,
        n * 0.22,
        0.06,
      );
    });
    target(p, label, 0, 1, 0, 4.6, 2, 2.2);
    target(screen, label, 0, 0, 0, 5.16, 2.43, 0.4);
  }
  // Reception sits between the tea nook and the entry mat, clear of the aisle.
  const desk = group(room, 10.05, 0, 8.24);
  soft(desk, finish.wood, 0, 0.72, 0, 4.04, 1.44, 1.03);
  box(desk, finish.cabinet, 0, 0.77, 0.52, 3.78, 1.12, 0.06);
  soft(desk, finish.top, 0, 1.51, 0, 4.22, 0.2, 1.21);
  box(desk, paper, 0, 0.74, 0.58, 1.16, 0.77, 0.06);
  for (const y of [0.57, 0.87])
    box(desk, rose, 0, y, 0.63, y > 0.7 ? 0.48 : 0.78, 0.12, 0.06);
  cyl(desk, ink, 1.46, 1.68, 0, 0.32, 0.11);
  cyl(desk, gold, 1.46, 1.83, 0, 0.26, 0.23);
  cyl(desk, ink, 1.46, 2, 0, 0.08, 0.12);
  for (let j = 0; j < 4; j++)
    box(
      desk,
      j % 2 ? paper : rose,
      -1.38,
      1.66 + j * 0.09,
      0,
      0.77,
      0.09,
      0.62,
    ).rotation.y = j * 0.11;
  for (const [c, w, d, y] of [
    [finish.trim, 3.8, 1.58, 0.01],
    [finish.sill, 3.57, 1.37, 0.03],
  ])
    box(room, c, 10.05, y, 11.42, w, 0.02, d);
  for (const k of [-1, 1])
    box(
      room,
      paper,
      10.05 + k * 0.27,
      0.06,
      11.42,
      0.8,
      0.03,
      0.16,
    ).rotation.y = -k * 0.6;
  const bot = createRobot(scene, 10.05, 7.08, {
    Reception: ["#ff94ab", "#ffed9c", "terminal"],
  });
  bot.dress(
    { name: "Reception" },
    {
      outfit: "Cardigan",
      color: "Honey",
      hat: "Headphones",
      accessory: "Bow tie",
    },
  );
  bot.p.rotation.y = 0.3;
  bot.p.position.y = 0.32;
  box(bot.head, ink, 0.81, -0.3, 0.73, 0.1, 0.11, 0.63);
  box(bot.head, ink, 0.59, -0.3, 1, 0.48, 0.11, 0.12);
  target(room, "Reception", 10.05, 1.65, 7.61, 4.23, 3.34, 2.55);
  return (agents, t, reduce) => {
    for (const { venue, lamp } of rooms)
      lamp.color.set(
        agents.some((a) => a.meeting && a.venue === venue) ? rose : 0x6fffa1,
      );
    const time = reduce ? 0 : t;
    const wave =
      !reduce &&
      (performance.now() - started.get("Reception") < 2000 ||
        (time % 6 < 1.8 &&
          agents.some((a) => a.question || completions.pending(a))));
    bot.head.rotation.y = 0.26 * Math.sin(time * 1.7);
    bot.head.rotation.z = wave ? 0.12 * Math.sin(time * 7) : 0;
    bot.body.position.y = 0.04 * Math.sin(time * 3);
    for (const eye of bot.eyes) eye.scale.y = time % 4 > 3.85 ? 0.1 : 1;
    bot.hands[0].position.set(-0.52, 1.52, 0.7);
    bot.hands[1].position.set(
      wave ? 1.04 + 0.2 * Math.sin(time * 13) : 0.51,
      wave ? 2.12 : 1.53,
      0.66,
    );
  };
}
