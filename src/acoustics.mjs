// Orthographic cameras change their view bounds during a pan. In projected
// coordinates the listener always sits in the center, independent of resolution.
export function proximity(x, y, magnification) {
  const d2 = x * x + y * y;
  const close = Math.min(1.32, 0.88 * Math.sqrt(magnification));
  return close / (1 + 0.96 * d2 + 0.32 * d2 * d2);
}

// Trigger at the upward crossing, once per lift. Holding a pose while the
// demo is paused must not produce a string of repeated gulps.
export function sip(holder, lift) {
  const raised = lift > 0.68;
  const start = raised && !holder.drinking;
  holder.drinking = raised;
  return start;
}
