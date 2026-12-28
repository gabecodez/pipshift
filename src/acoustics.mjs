// Orthographic cameras change their view bounds during a pan. In projected
// coordinates the listener always sits in the center, independent of resolution.
export function proximity(x, y, magnification) {
  const d2 = x * x + y * y;
  const close = Math.min(1.32, 0.88 * Math.sqrt(magnification));
  return close / (1 + 0.96 * d2 + 0.32 * d2 * d2);
}

// Three lifts during the four seconds at the cooler. Pause at the lips
// long enough to finish each sip before the cup comes back down.
export function cupLift(age) {
  const phase = (age - 0.62) % 1.12;
  if (age < 0.62 || age >= 3.98) return 0;
  const rise = Math.max(0, Math.min(1, phase / 0.24, (0.95 - phase) / 0.26));
  return rise * rise * (3 - 2 * rise);
}

// Trigger at the upward crossing, once per lift. Holding a pose while the
// demo is paused must not produce a string of repeated gulps.
export function sip(holder, lift) {
  const raised = lift > 0.68;
  const start = raised && !holder.drinking;
  if (start) holder.sipIndex = ((holder.sipIndex ?? -1) + 1) % 3;
  holder.drinking = raised;
  return start;
}

// Share one clock across the room so a busy team never produces a burst
// of simultaneous clicks. Only time spent typing advances the clock.
export function mouseClicks(random = Math.random) {
  let remaining;
  return (typing, dt) => {
    if (!typing || dt <= 0) {
      remaining = undefined;
      return false;
    }
    remaining ??= 0.7 + random() * 0.9;
    remaining -= dt;
    if (remaining > 0) return false;
    remaining = 2.1 + random() * 3.4;
    return true;
  };
}
