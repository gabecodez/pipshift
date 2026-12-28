import bite from "./fx/bite.wav";
import keys from "./fx/keys.wav";
import door from "./fx/door.wav";
import bell from "./fx/bell.wav";
import snore from "./fx/snore.wav";

// All five effects are short CC0 recordings. No network access at playback.
// Pool by activity so a roomful of typists never starts dozens of loops.
const clips = { bite, keys, door, bell, snore };
const levels = { keys: 0.075, bite: 0.16, snore: 0.1, door: 0.1, bell: 0.16 };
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
    (key === "snore" ? 1.18 : key === "bite" ? 1.36 : 1.04) +
    Math.random() * 0.12;
  gain.gain.value = levels[key];
  sound.connect(gain).connect(master);
  sound.start(context.currentTime + delay);
}
