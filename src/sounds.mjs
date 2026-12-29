import whistle from "./fx/whistle.wav";
import arcade from "./fx/arcade.wav";
import clock from "./fx/clock.wav";
import cooler from "./fx/cooler.wav";
import espresso from "./fx/espresso.wav";
import fridge from "./fx/fridge.wav";
import fruit from "./fx/fruit.wav";
import meeting from "./fx/meeting.wav";
import paper from "./fx/paper.wav";
import pet from "./fx/pet.wav";
import screen from "./fx/screen.wav";
import sink from "./fx/sink.wav";
import weights from "./fx/weights.wav";
import drink from "./fx/drink.wav";
import hey from "./fx/hey.wav";
import yay from "./fx/yay.wav";
import step from "./fx/step.wav";
import babble from "./fx/babble.wav";
import bite from "./fx/bite.wav";
import mouse from "./fx/mouse.wav";
import keys from "./fx/keys.wav";
import door from "./fx/door.wav";
import bell from "./fx/bell.wav";
import snore from "./fx/snore.wav";

// Audio is embedded at build time. Credits and edits are in fx/README.md.
// Pool by activity so a roomful of typists never starts dozens of loops.
const clips = {
  whistle, arcade, clock, cooler, espresso, fridge, fruit, meeting, paper, pet, screen, sink, weights,
  drink,
  hey,
  yay,
  bite,
  keys,
  mouse,
  door,
  bell,
  snore,
  step,
  babble,
};
const levels = {
  whistle: 0.095, arcade: 0.088, clock: 0.07, cooler: 0.13, espresso: 0.084, fridge: 0.1,
  fruit: 0.08, meeting: 0.06, paper: 0.06, pet: 0.085, screen: 0.06, sink: 0.104, weights: 0.12,
  drink: 0.185,
  hey: 0.15,
  yay: 0.23,
  step: 0.045,
  babble: 0.028,
  call: 0.055,
  reply: 0.046,
  keys: 0.019,
  mouse: 0.035,
  bite: 0.16,
  snore: 0.078,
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
        context.decodeAudioData(bytes.buffer).then(clip => {
          if (key !== "snore") return clip;
          // Keep the pause between breaths while allowing the camera to
          // fade a snore mid-breath, just like typing and conversation.
          const cycle = context.createBuffer(1, Math.ceil(clip.sampleRate * 5.6), clip.sampleRate);
          cycle.copyToChannel(clip.getChannelData(0), 0);
          return cycle;
        }).catch(() => null),
      );
    }
  }
  if (!context) return;
  master.gain.value = on ? 1 : 0;
  if (on) context.resume().catch(() => {});
  else stopLoops();
}
export async function effect(
  key,
  interval = 0,
  delay = 0,
  volume = 1,
  variant = 0,
) {
  if (!audioEnabled() || document.hidden || context.state !== "running") return;
  if (volume < 0.005) return;
  const now = context.currentTime;
  if (now < (cooldown.get(key) || 0)) return;
  cooldown.set(key, now + interval);
  const voice = key === "call" || key === "reply";
  const clip = await buffers.get(voice ? "babble" : key);
  if (!clip || !audioEnabled() || document.hidden) return;
  const sound = context.createBufferSource(),
    gain = context.createGain();
  sound.buffer = clip;
  sound.connect(gain).connect(master);
  // Cut short calls from the regular voice, with a tiny fade at each end.
  // The babies answer in a higher register as each starts the return trip.
  if (voice) {
    const start = context.currentTime + delay;
    const manager = key === "call";
    const length = manager ? 0.44 : 0.19;
    sound.playbackRate.value = manager ? 1.04 : 1.49 + Math.random() * 0.15;
    gain.gain.setValueAtTime(0, start);
    gain.gain.linearRampToValueAtTime(levels[key] * volume, start + 0.012);
    gain.gain.setValueAtTime(levels[key] * volume, start + length - 0.03);
    gain.gain.linearRampToValueAtTime(0, start + length);
    sound.start(start, manager ? 0.2 : 1.62);
    sound.stop(start + length);
    return;
  }
  sound.playbackRate.value =
    key === "whistle" ||
    key === "yay" ||
    key === "hey" ||
    key === "drink"
      ? 1
      : key === "step"
        ? 0.88 + Math.random() * 0.28
        : (key === "bite" ? 1.36 : 1.04) + Math.random() * 0.12;
  gain.gain.value = levels[key] * volume;
  if (key === "drink") {
    // Three individually faded takes share a buffer.
    const length = clip.duration / 3;
    sound.start(context.currentTime + delay, variant * length, length);
  } else sound.start(context.currentTime + delay);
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
    source.start(0, key === "snore" ? 0 : Math.random() * clip.duration);
  };
}
export const snoring = loop("snore", () => 1);
export const typing = loop("keys", () => 2 ** (-2 / 12));
export const talking = loop("babble", () => 0.94 + Math.random() * 0.16);
export const babyTalking = loop("babble", () => 1.49 + Math.random() * 0.15);
export function stopLoops() {
  snoring(false);
  typing(false);
  talking(false);
  babyTalking(false);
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
