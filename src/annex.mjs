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
import { tableCenter, floorEnd, rowVenue, pitch, rowZ } from "./navigation.mjs";
import { completions } from "./lifecycle.mjs";
import {
  CanvasTexture,
  MeshBasicMaterial,
  Mesh,
  PlaneGeometry,
  NearestFilter,
  SRGBColorSpace,
  MeshStandardMaterial,
} from "three";

// A cutaway front and two open doorways keep both cross aisles visible.
export function buildAnnex({
  room,
  office,
  lobby,
  secondRoom,
  upgrades,
  passage,
  wing,
  finish,
  target,
  wall,
  waving,
}) {
  const glass = new MeshStandardMaterial({
    color: 0x9edffa,
    transparent: true,
    opacity: 0.3,
    depthWrite: false,
  });
  function floor(x, start, w, owner = room, end = floorEnd) {
    const d = end - start,
      mid = (start + end) / 2;
    for (const [y, h, edge, c] of [
      [-0.56, 0.28, 0, finish.base],
      [-0.34, 0.38, 0.09, finish.edge],
      [-0.14, 0.19, 0.12, finish.lip],
    ])
      box(owner, c, x, y, mid, w + edge, h, d + edge * 2);
    const rows = Math.round(d / 0.72);
    for (let i = 0; i < rows; i++) {
      box(
        owner,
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
  // Keep the approach underfoot even when only the gym is enabled.
  floor(10.05, -5.85, 4.8, passage);
  wall(10.05, -5.68, 4.8, 0, passage);
  floor(14.75, -5.85, 4.6, wing, 3.58);
  wall(14.75, -5.68, 4.6, 0, wing);
  floor(17.15, 3.58, 9.4, secondRoom);
  function partition(x, z, w, turn = 0, h = 1.85, owner = room) {
    const p = group(owner, x, 0, z);
    p.rotation.y = turn;
    box(p, finish.trim, 0, 0.21, 0, w, 0.42, 0.18);
    box(p, glass, 0, h / 2, 0, w, h, 0.1);
    box(p, finish.sill, 0, h, 0, w, 0.12, 0.2);
    for (const end of [-1, 0, 1])
      box(p, finish.post, end * (w / 2 - 0.06), h / 2, 0, 0.12, h, 0.16);
  }
  partition(14.75, 3.52, 4.6, 0, 1.24, wing);
  partition(17.15, 12.17, 9.4, 0, 0.78, secondRoom);
  const rooms = [];
  function conference(row, owner = room, base = office) {
    const venue = rowVenue(row);
    const { x, z } = tableCenter(venue);
    const first = venue === "a";
    const accent = [0x54c5b6, 0xb495eb, 0xff9883, 0x88b9fc, 0xffc553][row % 5],
      trim = [0x2d8b94, 0x75539e, 0xbc5569, 0x486bb1, 0xc58740][row % 5];
    const label = "Conference " + venue.toUpperCase();
    partition(x - 4.7, z - 0.03, 4.98, Math.PI / 2, 1.85, owner);
    if (first) partition(x + 4.7, z - 0.03, 4.98, Math.PI / 2, 1.24, owner);
    else partition(x + 4.61, z + 1.85, 8.46, Math.PI / 2, 0.76, owner);
    const p = group(owner, x, 0, z);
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
    target(p, label, 0, 1, 0, 4.6, 2, 2.2, owner);
    target(screen, label, 0, 0, 0, 5.16, 2.43, 0.4, owner);
    // Keep a clear central doorway and a full-width aisle in front of each divider.
    const divide = group(base, 0, 0, rowZ(row) - 1.57);
    for (const sign of [-1, 1]) {
      const x = sign * 4.43;
      box(divide, finish.panel, x, 1.23, 0, 6, 2.46, 0.15);
      box(divide, glass, x, 2.97, 0, 6, 1.02, 0.12);
      for (const y of [0.18, 2.46, 3.53])
        box(divide, y === 3.53 ? accent : trim, x, y, 0, 6.06, 0.16, 0.23);
      for (const dx of [-2.94, 0, 2.94])
        box(divide, finish.post, x + dx, 1.76, 0, 0.14, 3.53, 0.22);
    }
    divide.traverse((o) => (o.userData.personal = true));
    const canvas = document.createElement("canvas");
    canvas.width = 288;
    canvas.height = 60;
    const texture = new CanvasTexture(canvas);
    texture.colorSpace = SRGBColorSpace;
    texture.magFilter = NearestFilter;
    const material = new MeshBasicMaterial({ map: texture });
    const sign = new Mesh(new PlaneGeometry(4.9, 1.02), material);
    sign.userData.personal = true;
    sign.position.set(0, 0.03, 0.28);
    screen.add(sign);
    const badge = sign.clone();
    sign.position.z = 0.32;
    const backdrop = box(screen, ink, 0, 0, 0.255, 4.96, 2.23, 0.04);
    backdrop.userData.personal = true;
    badge.position.set(-4.43, 3.1, rowZ(row) - 1.41);
    badge.rotation.y = 0;
    base.add(badge);
    let previous;
    function update(section, preview, count) {
      divide.visible = !!(row && section?.start === row);
      badge.visible =
        section?.start === row &&
        (!!section.name || section.start > 0 || count > section.end) &&
        !preview;
      backdrop.visible = sign.visible =
        (upgrades.extraRooms && !preview && !!section) || row >= 2;
      if (
        (!sign.visible && !badge.visible) ||
        previous === (section?.label || "General")
      )
        return;
      previous = section?.label || "General";
      const ctx = canvas.getContext("2d");
      ctx.fillStyle = "#352d52";
      ctx.fillRect(0, 0, 288, 60);
      ctx.fillStyle = "#" + accent.toString(16).padStart(6, "0");
      ctx.fillRect(4, 4, 52, 52);
      ctx.fillStyle = "#352d52";
      ctx.font = "bold 36px monospace";
      ctx.textAlign = "center";
      ctx.fillText(venue.toUpperCase(), 30, 43, 48);
      ctx.fillStyle = "#fff8e9";
      ctx.font = "bold 29px monospace";
      ctx.fillText(
        previous.length > 15 ? previous.slice(0, 14) + "…" : previous,
        171,
        40,
        214,
      );
      texture.needsUpdate = true;
    }
    rooms.push({ venue, lamp, update });
  }
  conference(0);
  conference(1, secondRoom);
  // Reception sits between the bulletin board and the entry mat, clear of the aisle.
  const desk = group(lobby, 10.05, 0, 8.24);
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
  const matZ = floorEnd - 1.24;
  for (const [c, w, d, y] of [
    [finish.trim, 3.8, 1.58, 0.01],
    [finish.sill, 3.57, 1.37, 0.03],
  ])
    box(passage, c, 10.05, y, matZ, w, 0.02, d);
  for (const k of [-1, 1])
    box(
      passage,
      paper,
      10.05 + k * 0.27,
      0.06,
      matZ,
      0.8,
      0.03,
      0.16,
    ).rotation.y = -k * 0.6;
  const bot = createRobot(lobby, 10.05, 7.08, {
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
  target(lobby, "Reception", 10.05, 1.65, 7.61, 4.23, 3.34, 2.55);
  function animate(agents, t, reduce, sections, preview) {
    for (const [index, { venue, lamp, update }] of rooms.entries()) {
      update(sections[index], preview, sections.length);
      lamp.color.set(
        agents.some((a) => a.meeting && a.venue === venue) ? rose : 0x6fffa1,
      );
    }
    if (!lobby.visible) return;
    const time = reduce ? 0 : t;
    const clap =
      !reduce && completions.cheer && t - completions.cheer.started < 2.55;
    const wave = !clap && !reduce && waving(t);
    bot.head.rotation.x = 0;
    bot.head.rotation.y = 0.26 * Math.sin(time * 1.7);
    bot.head.rotation.z = wave ? 0.12 * Math.sin(time * 7) : 0;
    bot.body.position.y = 0.04 * Math.sin(time * 3);
    for (const eye of bot.eyes) eye.scale.y = time % 4 > 3.85 ? 0.1 : 1;
    if (clap) {
      const beat = Math.abs(Math.sin(time * 10));
      bot.head.rotation.y = 0;
      bot.head.rotation.x = 0.14 * Math.sin(time * 10);
      bot.body.position.y = 0.1 * beat;
      for (const [i, hand] of bot.hands.entries())
        hand.position.set(
          (i ? 1 : -1) * (0.18 + 0.51 * beat),
          1.55 + 0.13 * beat,
          0.82,
        );
      return;
    }
    bot.head.rotation.x = 0;
    bot.mouth.scale.y = 1;
    bot.hands[0].position.set(-0.52, 1.52, 0.7);
    bot.hands[1].position.set(
      wave ? 1.04 + 0.2 * Math.sin(time * 13) : 0.51,
      wave ? 2.12 : 1.53,
      0.66,
    );
  }
  animate.expand = (row, base) => {
    const owner = group(base);
    const start = floorEnd + (row - 2) * pitch;
    floor(14.75, start, 14.2, owner, start + pitch);
    partition(17.15, start + pitch - 0.12, 9.4, 0, 0.78, owner);
    conference(row, owner, base);
    return owner;
  };
  animate.secretary = bot;
  return animate;
}
