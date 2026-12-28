import { displayName } from "./create.mjs";
import { api } from "./bridge.mjs";

const key = "pipshift.onboarding.v1";
export function firstVisit() {
  try {
    return localStorage.getItem(key) !== "done";
  } catch {
    return true;
  }
}

export function finishSetup() {
  try {
    localStorage.setItem(key, "done");
  } catch {
    // Private browsing may limit the choice to this visit.
  }
}

// Keep setup on the same controls as the rest of the office. Nothing starts
// and no credentials are needed until the user explicitly chooses a connection.
export function startGuide({
  panel,
  append,
  action,
  section,
  link,
  roomChoices,
  onFinish,
}) {
  const local = link?.local;
  const phone = PIPSHIFT_MOBILE;
  const modal = section.closest("dialog");
  function finish(target) {
    onFinish();
    if (target) document.getElementById(target).click();
    else modal.close();
  }
  function show(step) {
    panel(
      ["Welcome to Pipshift", "Choose your office", "Meet your agents"][step],
    );
    modal.classList.add("setup-tour");
    const header = append("div", "");
    header.className = "tour-header";
    const status = append("div", "", header);
    append("strong", "Step " + (step + 1) + " of 3", status);
    const track = append("div", "", status);
    track.className = "tour-track";
    for (let i = 0; i < 3; i++)
      append("span", "", track).classList.toggle("filled", i <= step);
    action(header, "Skip", () => finish(), "skip-guide");
    const host = append("div", "");
    host.className = "guide-host";
    const portrait = append("canvas", "", host);
    portrait.width = portrait.height = 96;
    portrait.className = "pippy";
    portrait.dataset.step = step;
    portrait.setAttribute("aria-hidden", "true");
    const bubble = append("div", "", host);
    bubble.className = "guide-line";
    bubble.setAttribute("role", "status");
    append("strong", "Pippy", bubble);
    const say = message => append("p", message, bubble);
    if (!step) {
      const hello = "Hi, I’m Pippy! I run the front desk. ";
      say(hello + (local
        ? "Open a supported harness and start a task. I’ll show you where your agent sits."
        : link
          ? "Your office is connected. I’ll show you how to check on your team."
          : phone
            ? "I’ll show you around. You can try the sample team or connect to your own office."
            : "I’ll show you how to talk to your team."));
      const soundLabel = append("label", "");
      const sound = append("input", "", soundLabel);
      sound.type = "checkbox";
      const toggle = document.getElementById("sound");
      sound.checked = toggle.title === "Mute sounds";
      sound.onchange = () => toggle.click();
      soundLabel.append(" Office sounds");
      if (local) {
        const check = append("p", "Checking for installed chat tools…");
        check.className = "tour-note";
        check.role = "status";
        api(link, "tools", {})
          .then(({ tools }) => {
            check.textContent = tools.length
              ? "Found on this computer · " +
                tools.map(displayName).join(", ") +
                ". Sign in through the CLI before sending a prompt."
              : "Install and sign in to a supported harness, then open Create to check again.";
          })
          .catch((err) => {
            check.textContent = err.message;
          });
      } else if (!link) {
        append(
          "p",
          phone
            ? "Start agents on your computer. Connect here with your trusted HTTPS bridge and Pipshift token."
            : "The demo uses scripted replies. Connect a bridge or open the desktop app for live agents.",
        ).className = "tour-note";
        const guide = append("a", "Setup instructions ↗");
        guide.href = "https://pipshift.tech/manual.html";
        guide.target = "_blank";
        guide.rel = "noopener";
      }
    } else if (step === 1) {
      say("Pick a room you like. You can use the paint roller later to change the design or add rooms.");
      roomChoices((saved) => {
        note.textContent = saved
          ? "Saved on this device."
          : "Applied for this visit.";
      });
      const note = append("small", "");
    } else {
      say("Tap a robot to chat or check its work. If you lose track of someone, open Agents. You can ask me for an update at reception.");
      append(
        "p",
        "When an agent waves, open Inbox to review its work. Questions arrive there too.",
      ).className = "tour-note";
      if (!link)
        action(section, "Connect my office", () => finish("connect"), "row");
      if (!phone && (!link || local))
        action(
          section,
          local ? "Start a harness" : "Create a sample agent",
          () => finish("create"),
          "row",
        );
      append("small", "Replay this guide anytime in Settings.");
    }
    const footer = append("div", "");
    footer.className = "tour-actions";
    if (step) action(footer, "Back", () => show(step - 1));
    const next = action(
      footer,
      step === 2 ? "Enter office" : "Next",
      () => (step === 2 ? finish() : show(step + 1)),
      "primary",
    );
    next.focus({ preventScroll: true });
  }
  show(0);
}
