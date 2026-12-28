import { Voice } from "./src/voice.mjs";
import test from "node:test";
import assert from "node:assert/strict";

function setup() {
  const browser = {
    navigator: { language: "en-US" },
    SpeechRecognition: class {
      start() {
        browser.mic = this;
      }
      abort() {
        this.aborted = true;
      }
    },
    speechSynthesis: {
      speak(u) {
        browser.utterance = u;
      },
      cancel() {
        browser.cancelled = true;
      },
    },
    SpeechSynthesisUtterance: class {
      constructor(text) {
        this.text = text;
      }
    },
  };
  const voice = new Voice(browser),
    events = [];
  const open = (submit, mini = false) =>
    voice.start({
      submit,
      mini,
      active: () => true,
      status: (state, text) => events.push([state, text]),
      finish: (msg) => events.push(["End", msg]),
    });
  const say = (t, final = true) =>
    browser.mic.onresult({
      results: [{ 0: { transcript: t }, isFinal: final }],
    });
  return { voice, browser, open, say, events };
}
test("dictation creates a draft and ignores interim results", async () => {
  const { voice, browser, open, say, events } = setup();
  open();
  say("part", false);
  say("complete");
  await browser.mic.onend();
  assert.deepEqual(events.at(-1), ["Draft", "complete"]);
  assert.equal(browser.utterance, undefined);
  voice.stop();
});
test("mini replies have a higher pitch without changing the next adult voice", async () => {
  const { voice, browser, open, say } = setup();
  for (const mini of [true, false]) {
    open(async () => "Hi", mini);
    say("hello");
    await browser.mic.onend();
    assert.equal(browser.utterance.pitch, mini ? 1.45 : 1);
    voice.stop();
  }
});
test("voice waits for the answer, speaks it and cancels playback on stop", async () => {
  const { voice, browser, open, say } = setup();
  open(async (t) => "Answer " + t);
  say("hi");
  await browser.mic.onend();
  assert.equal(voice.mic, null);
  assert.equal(browser.utterance.text, "Answer hi");
  voice.stop();
  browser.utterance.onend();
  assert(browser.cancelled);
  assert.equal(voice.mic, null);
});
test("late results and answers cannot reach the next conversation", async () => {
  const { voice, browser, open, say } = setup();
  let sent = 0;
  open(() => sent++);
  say("old");
  voice.stop();
  await browser.mic.onend();
  assert.equal(sent, 0);
  let resolve;
  open(() => new Promise((done) => (resolve = done)));
  say("now");
  const waiting = browser.mic.onend();
  open();
  resolve("private");
  await waiting;
  assert.equal(browser.utterance, undefined);
  browser.mic.onerror({ error: "not-allowed" });
  assert.equal(voice.mic, null);
});
test("long spoken answers play in sequence and stop immediately when cancelled", async () => {
  const { voice, browser, open, say } = setup();
  const answer = "Hello! ".repeat(120);
  open(async () => answer);
  say("read");
  await browser.mic.onend();
  let result = "";
  while (voice.speaker) {
    const u = browser.utterance;
    assert(u.text.length < 160);
    result += u.text;
    u.onend();
  }
  assert.equal(result, answer);
  voice.stop();
});
