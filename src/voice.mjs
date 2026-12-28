// One microphone owner per tab. Invalidate callbacks before abort/cancel,
// since browsers can deliver late final results and speech end events.
export class Voice {
  constructor(browser) {
    this.browser = browser;
    this.Recognition =
      browser.SpeechRecognition || browser.webkitSpeechRecognition;
    this.synth = browser.speechSynthesis;
    this.epoch = 0;
  }
  get available() {
    return !!this.Recognition;
  }
  get duplex() {
    return (
      this.available && !!this.synth && !!this.browser.SpeechSynthesisUtterance
    );
  }
  stop(reason = "") {
    ++this.epoch;
    const { mic, speaker, finish } = this;
    this.mic = this.speaker = this.finish = null;
    clearTimeout(this.timeout);
    mic?.abort();
    if (speaker) this.synth.cancel();
    finish?.(reason);
  }
  start({ status, finish, submit, active, mini = false }) {
    this.stop();
    const token = this.epoch;
    this.finish = finish;
    const current = () => token === this.epoch && active();
    const fail = (reason) => {
      if (token === this.epoch) this.stop(reason);
    };
    const listen = () => {
      if (!current()) return;
      try {
        const mic = (this.mic = new this.Recognition());
        mic.lang = this.browser.navigator.language;
        mic.continuous = false;
        mic.interimResults = true;
        let text = "";
        const valid = () => current() && mic === this.mic;
        mic.onresult = (e) => {
          if (!valid()) return;
          const results = Array.from(e.results);
          text = results
            .filter((r) => r.isFinal)
            .map((r) => r[0].transcript)
            .join(" ")
            .trim();
          status("Listening", results.map((r) => r[0].transcript).join(" "));
        };
        mic.onerror = (e) => {
          if (valid())
            fail(
              {
                "no-speech": "No speech heard. Try again.",
                "audio-capture": "No microphone available.",
                "not-allowed": "Microphone blocked. Check browser permissions.",
                "service-not-allowed":
                  "Speech recognition is blocked in this browser.",
                network:
                  "Speech service unavailable. Check your connection or type instead.",
              }[e.error] || "Unable to hear you. Try again or type.",
            );
        };
        mic.onend = async () => {
          if (!valid()) return;
          this.mic = null;
          clearTimeout(this.timeout);
          if (!text) return fail("No speech heard. Try again.");
          if (!submit) {
            this.stop();
            return status("Draft", text);
          }
          status("Waiting", text);
          try {
            const answer = await submit(text);
            if (!current()) return;
            if (!answer) return fail("No spoken reply was returned.");
            status("Speaking");
            // Short phrases also work on speech engines with a per-utterance limit.
            const chunks = answer.match(/.{1,155}(?:\s+|$)|.{1,155}/gsu) || [];
            const speak = () => {
              if (!current()) return;
              if (!chunks.length) {
                this.timeout = setTimeout(listen, 350);
                return;
              }
              const utterance = (this.speaker =
                new this.browser.SpeechSynthesisUtterance(chunks.shift()));
              utterance.lang = this.browser.navigator.language;
              utterance.pitch = mini ? 1.45 : 1;
              utterance.onend = () => {
                if (!current() || this.speaker !== utterance) return;
                clearTimeout(this.timeout);
                this.speaker = null;
                speak();
              };
              utterance.onerror = () => {
                if (this.speaker === utterance)
                  fail("Could not play the reply. It’s in the chat.");
              };
              this.timeout = setTimeout(
                () => fail("Voice timed out. Read the reply in chat."),
                45000,
              );
              this.synth.speak(utterance);
            };
            speak();
          } catch (error) {
            fail(error.message);
          }
        };
        status("Listening");
        this.timeout = setTimeout(
          () => fail("Mic timed out. Try again."),
          60000,
        );
        mic.start();
      } catch {
        fail("Speech recognition unavailable. Try another browser or type.");
      }
    };
    listen();
  }
}
