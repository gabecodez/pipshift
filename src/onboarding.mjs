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
    const img = append("img", "", header);
    img.src = "logo.svg";
    img.alt = "";
    const status = append("div", "", header);
    append("strong", "Step " + (step + 1) + " of 3", status);
    const track = append("div", "", status);
    track.className = "tour-track";
    for (let i = 0; i < 3; i++)
      append("span", "", track).classList.toggle("filled", i <= step);
    if (!step) {
      append(
        "p",
        local
          ? "Your local office finds supported sessions on this computer. Open a harness and start a task to see its agent walk in."
          : link
            ? "Your office is connected. Each desk shows the activity reported by your bridge."
            : phone
              ? "Explore the sample team or connect to your own office with a trusted HTTPS bridge and a Pipshift token."
              : "Start with the sample team. Their replies are scripted, so you can explore without an account.",
      );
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
            ? "Start real agents on your computer. This app can read updates and message connected inboxes."
            : "To see local agents, open the desktop app or run the bridge on your computer. You can also connect with a bridge URL and token.",
        ).className = "tour-note";
        const guide = append("a", "Setup instructions ↗");
        guide.href = "https://gabecodez.github.io/pipshift/manual.html";
        guide.target = "_blank";
        guide.rel = "noopener";
      }
    } else if (step === 1) {
      append(
        "p",
        "Pick a design. You start with a kitchen, gym, reception and one shared conference room. Use the paint roller to change them later.",
      );
      roomChoices((saved) => {
        note.textContent = saved
          ? "Saved on this device."
          : "Applied for this visit.";
      });
      const note = append("small", "");
    } else {
      append(
        "p",
        "Select a robot or open Agents. Use Chat for messages, Terminal for console commands and Details for progress, outfits and finished work.",
      );
      append(
        "p",
        "Open Inbox to answer questions. A waving agent has a result for you.",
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
    action(footer, step ? "Back" : "Skip", () =>
      step ? show(step - 1) : finish(),
    );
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
