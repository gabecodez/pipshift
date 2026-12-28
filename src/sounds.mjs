import step from "./fx/step.wav";
import babble from "./fx/babble.wav";
import bite from "./fx/bite.wav";
import keys from "./fx/keys.wav";
import door from "./fx/door.wav";
import bell from "./fx/bell.wav";
import snore from "./fx/snore.wav";

// Audio is embedded at build time. Credits and edits are in fx/README.md.
// Pool by activity so a roomful of typists never starts dozens of loops.
const clips = { bite, keys, door, bell, snore, step, babble };
const levels = {
  step: 0.115,
  babble: 0.064,
  keys: 0.075,
  bite: 0.16,
  snore: 0.1,
  door: 0.1,
  bell: 0.16,
};
const buffers = new Map(),
  cooldown = new Map();
let context, master;
export function audioEnabled() {
  return !!master?.gain.value;
}
export function soundOn(on) {
  if (!context && on) {
    context = new AudioContext();
    master = context.createGain();
    master.connect(context.destination);
    for (const [key, data] of Object.entries(clips)) {
      const bytes = Uint8Array.from(atob(data), (c) => c.charCodeAt(0));
      buffers.set(
        key,
        context.decodeAudioData(bytes.buffer).catch(() => null),
      );
    }
  }
  if (!context) return;
  master.gain.value = on ? 1 : 0;
  if (on) context.resume();
  else typing(false);
}
export async function effect(key, interval = 0, delay = 0) {
  if (!audioEnabled() || document.hidden) return;
  const now = context.currentTime;
  if (now < (cooldown.get(key) || 0)) return;
  cooldown.set(key, now + interval);
  const clip = await buffers.get(key);
  if (!clip || !audioEnabled() || document.hidden) return;
  const sound = context.createBufferSource(),
    gain = context.createGain();
  sound.buffer = clip;
  sound.playbackRate.value =
    key === "babble"
      ? 0.9 + Math.random() * 0.5
      : key === "step"
        ? 0.88 + Math.random() * 0.28
        : (key === "snore" ? 1.18 : key === "bite" ? 1.36 : 1.04) +
          Math.random() * 0.12;
  gain.gain.value = levels[key];
  sound.connect(gain).connect(master);
  sound.start(context.currentTime + delay);
}

// The recording has a crossfaded seam. One loop serves the whole office,
// even when several agents alternate between typing and thinking.
let keyboard = null;
export async function typing(active) {
  if (!active || !audioEnabled() || document.hidden) {
    const current = keyboard;
    keyboard = null;
    if (current?.source) {
      const now = context.currentTime;
      current.gain.gain.setTargetAtTime(0, now, 0.025);
      current.source.stop(now + 0.14);
    }
    return;
  }
  if (keyboard) return;
  const session = (keyboard = {});
  const clip = await buffers.get("keys");
  if (!clip || session !== keyboard) return;
  const source = (session.source = context.createBufferSource());
  const gain = (session.gain = context.createGain());
  source.buffer = clip;
  source.loop = true;
  gain.gain.value = 0;
  gain.gain.setTargetAtTime(levels.keys, context.currentTime, 0.03);
  source.connect(gain).connect(master);
  source.start(0, Math.random() * clip.duration);
}
document.addEventListener("visibilitychange", () => {
  if (document.hidden) typing(false);
});
window.addEventListener("pagehide", () => typing(false));
