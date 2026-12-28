import drink from "./fx/drink.wav";
import complete from "./fx/complete.wav";
import applause from "./fx/applause.wav";
import step from "./fx/step.wav";
import babble from "./fx/babble.wav";
import bite from "./fx/bite.wav";
import keys from "./fx/keys.wav";
import door from "./fx/door.wav";
import bell from "./fx/bell.wav";
import snore from "./fx/snore.wav";

// Audio is embedded at build time. Credits and edits are in fx/README.md.
// Pool by activity so a roomful of typists never starts dozens of loops.
const clips = {
  drink,
  complete,
  applause,
  bite,
  keys,
  door,
  bell,
  snore,
  step,
  babble,
};
const levels = {
  drink: 0.185,
  complete: 0.25,
  applause: 0.52,
  step: 0.115,
  babble: 0.028,
  keys: 0.053,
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
  if (on) context.resume().catch(() => {});
  else stopLoops();
}
export async function effect(key, interval = 0, delay = 0, volume = 1) {
  if (!audioEnabled() || document.hidden || context.state !== "running") return;
  const now = context.currentTime;
  if (now < (cooldown.get(key) || 0)) return;
  cooldown.set(key, now + interval);
  const clip = await buffers.get(key);
  if (!clip || !audioEnabled() || document.hidden) return;
  const sound = context.createBufferSource(),
    gain = context.createGain();
  sound.buffer = clip;
  sound.playbackRate.value =
    key === "applause" ||
    key === "complete" ||
    key === "snore" ||
    key === "drink"
      ? 1
      : key === "step"
        ? 0.88 + Math.random() * 0.28
        : (key === "bite" ? 1.36 : 1.04) + Math.random() * 0.12;
  gain.gain.value = levels[key] * volume;
  sound.connect(gain).connect(master);
  sound.start(context.currentTime + delay);
}

// One gentle loop of each kind serves the whole room. Discard late
// decode results when the speaker finishes or the office gets muted.
function loop(key, rate) {
  let current = null;
  return async function play(volume) {
    if (!volume || !audioEnabled() || document.hidden) {
      const session = current;
      current = null;
      if (session?.source) {
        const now = context.currentTime;
        session.gain.gain.setTargetAtTime(0, now, 0.018);
        session.source.stop(now + 0.1);
      }
      return;
    }
    if (context.state !== "running") return;
    if (current) {
      if (current.volume !== volume) {
        current.volume = volume;
        current.gain?.gain.setTargetAtTime(
          levels[key] * volume,
          context.currentTime,
          0.085,
        );
      }
      return;
    }
    const session = (current = { volume });
    const clip = await buffers.get(key);
    if (!clip || session !== current) return;
    const source = (session.source = context.createBufferSource());
    const gain = (session.gain = context.createGain());
    source.buffer = clip;
    source.loop = true;
    source.playbackRate.value = rate();
    gain.gain.value = 0;
    gain.gain.setTargetAtTime(
      levels[key] * session.volume,
      context.currentTime,
      0.02,
    );
    source.connect(gain).connect(master);
    source.start(0, Math.random() * clip.duration);
  };
}
export const typing = loop("keys", () => 2 ** (-2 / 12));
export const talking = loop("babble", () => 0.94 + Math.random() * 0.16);
function stopLoops() {
  typing(false);
  talking(false);
}
document.addEventListener("visibilitychange", () => {
  if (document.hidden) stopLoops();
});
window.addEventListener("pagehide", stopLoops);

// A mobile web view can defer the context until the first local interaction.
function resumeAudio() {
  if (audioEnabled() && context.state !== "running")
    context.resume().catch(() => {});
}
for (const event of ["pointerup", "keydown", "touchend"])
  window.addEventListener(event, resumeAudio, { capture: true, passive: true });
