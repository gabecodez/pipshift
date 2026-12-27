import {
  DataTexture,
  Group,
  Sprite,
  SpriteMaterial,
  SRGBColorSpace,
} from "three";

// One nearest-filtered pixel glyph shared by every sleeper.
function glyph() {
  const rows = [
    "01111111110",
    "13333333331",
    "12222222221",
    "01111122210",
    "00001222100",
    "00012221000",
    "00122210000",
    "01222111110",
    "13222222221",
    "12222222221",
    "01111111110",
  ];
  const palette = [
    [0, 0, 0, 0],
    [31, 71, 165, 255],
    [64, 168, 255, 255],
    [166, 231, 255, 255],
  ];
  const pixels = Array.from(rows.reverse().join("")).flatMap((i) => palette[i]);
  const texture = new DataTexture(
    new Uint8Array(pixels),
    rows[0].length,
    rows.length,
  );
  texture.colorSpace = SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

const z = glyph();
function trail(parent) {
  const group = new Group();
  parent.add(group);
  for (let i = 0; i < 3; i++) {
    const letter = new Sprite(
      new SpriteMaterial({ map: z, depthWrite: false }),
    );
    letter.renderOrder = 2; // Draw after the transparent window panes.
    letter.raycast = () => {}; // Let clicks through to the room.
    group.add(letter);
  }
  return group;
}

export function snore(worker, sleeping, t, reduce) {
  if (!sleeping || worker.hearts?.visible) {
    if (worker.snores) worker.snores.visible = false;
    return;
  }

  const marks = (worker.snores ??= trail(worker.p));
  marks.visible = true;
  // Face the viewer even while the chair is turning away from the monitor.
  marks.rotation.y = 0.64 - worker.p.rotation.y;
  marks.position.y = worker.body.position.y + 2.12;
  const cycle = reduce ? 1.55 : t % 3.5;
  const breath = Math.sin((cycle * Math.PI * 2) / 3.5);
  worker.head.rotation.x = 0.33 + 0.1 * breath;
  worker.mouth.scale.y = 1 + 1.45 * Math.max(0, breath);

  marks.children.forEach((letter, i) => {
    const f = (cycle - i * 0.55) / 2.4;
    letter.visible = f > 0 && f < 1;
    if (!letter.visible) return;
    letter.position.set(
      0.49 + 1.38 * f + 0.07 * Math.sin(f * 6),
      3.1 * f,
      0.78,
    );
    letter.scale.setScalar(0.31 + 0.38 * f);
    letter.material.opacity = Math.min(1, f * 9, (1 - f) * 2.3);
  });
}
