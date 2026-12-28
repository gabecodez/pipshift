// All geometry is in viewport pixels, after the bubble has been shifted,
// lifted, or moved by its float animation. Leave the robot's face clear.
export function leader(box, head, thought, small) {
  if (
    head.x >= box.left &&
    head.x <= box.right &&
    head.y >= box.top &&
    head.y <= box.bottom
  )
    return null;
  const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n));
  const horizontal = head.y > box.bottom || head.y < box.top;
  const inset = Math.min(
    thought ? 28 : 14,
    (horizontal ? box.right - box.left : box.bottom - box.top) / 3,
  );
  const x = horizontal
    ? clamp(head.x, box.left + inset, box.right - inset)
    : head.x < box.left
      ? box.left
      : box.right;
  const y = horizontal
    ? head.y < box.top
      ? box.top
      : box.bottom
    : clamp(head.y, box.top + inset, box.bottom - inset);
  const dx = head.x - x,
    dy = head.y - y;
  const length = Math.hypot(dx, dy);
  if (length < 5) return null;
  const reach = Math.min(
    length * 0.72,
    thought ? (small ? 26 : 42) : small ? 17 : 25,
  );
  const point = (f) => [
    Math.round(x + (dx * reach * f) / length),
    Math.round(y + (dy * reach * f) / length),
  ];
  const [tx, ty] = point(1);
  const half = small ? 6 : 9;
  // Pixel-stepped beads shrink toward the speaker.
  function bead(f, r) {
    const [cx, cy] = point(f);
    const a = Math.max(1, Math.round(r * 0.55));
    return `M${cx - a} ${cy - r}H${cx + a}V${cy - a}H${cx + r}V${cy + a}H${cx + a}V${cy + r}H${cx - a}V${cy + a}H${cx - r}V${cy - a}H${cx - a}Z`;
  }
  const path = thought
    ? bead(0.17, small ? 4 : 6) + bead(0.63, small ? 3 : 4) + bead(1, 2)
    : speechOutline(box, { x, y, tx, ty, half });
  return { x, y, tx, ty, path };
}

// Walk the perimeter clockwise, replacing a section of the speaker-facing
// edge with the two slopes of the pointer. There is no stroke across its base.
export function speechOutline(box, tip) {
  const { left, top, right, bottom } = box;
  const { x, y, tx, ty, half } = tip ?? {};
  const point = `L${tx} ${ty}`;
  return [
    `M${left} ${top}`,
    y === top ? `H${x - half}${point}L${x + half} ${top}` : "",
    `H${right}`,
    x === right ? `V${y - half}${point}L${right} ${y + half}` : "",
    `V${bottom}`,
    y === bottom ? `H${x + half}${point}L${x - half} ${bottom}` : "",
    `H${left}`,
    x === left ? `V${y + half}${point}L${left} ${y - half}` : "",
    "Z",
  ].join("");
}

// Keep the SVG behind the accessible buttons and out of their hit areas.
export function tailLayer(labels) {
  const create = (tag) =>
    document.createElementNS("http://www.w3.org/2000/svg", tag);
  const layer = create("svg");
  layer.setAttribute("aria-hidden", "true");
  layer.classList.add("bubble-tails");
  labels.before(layer);
  let count = 0;
  return {
    add(box, head, thought, small, color) {
      const line = leader(box, head, thought, small);
      if (!line && thought) return;
      const path = layer.children[count++] || layer.appendChild(create("path"));
      path.setAttribute("d", line?.path ?? speechOutline(box));
      path.setAttribute("fill", thought ? "#f1e7ff" : color);
      path.setAttribute("stroke-width", thought || small ? "2" : "3");
    },
    finish() {
      while (layer.childElementCount > count) layer.lastChild.remove();
      count = 0;
    },
  };
}
