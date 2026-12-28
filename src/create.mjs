import { markPicker } from "./harness-icons.mjs";
import harnesses from "./harnesses.json";
import { api } from "./bridge.mjs";

export const displayName = (name) => (name === "Grok" ? "Grok Build" : name);

export function launchNote(mode) {
  if (mode === "chat")
    return "Chat only. Pipshift requests that the CLI disable tools.";
  if (mode === "acp")
    return "ACP chat. Permission requests are declined. Tools already allowed by the harness can still run.";
  return "CLI chat. Follow-ups include recent messages. This tool can use its configured permissions.";
}

// Only a local bridge advertises real launchable tools. The full registry
// drives the demo and explains what is missing on a real computer.
export function harnessPicker({
  select,
  form,
  input,
  submit,
  note,
  error,
  link,
  append,
  setReady,
}) {
  const providerLabel = append("label", "Orca provider", form);
  const provider = append("select", "", providerLabel);
  provider.name = "provider";
  providerLabel.hidden = true;
  select.parentElement.after(providerLabel);
  let mode,
    revision = 0;
  const all = Object.keys(harnesses);
  function fill({ tools, modes = {}, warning }) {
    if (!form.isConnected) return;
    const missing = all.filter((name) => !tools.includes(name));
    const groups = link
      ? [
          ["Chat in Pipshift", tools.filter((name) => modes[name] !== "app")],
          [
            "Open in another app",
            tools.filter((name) => modes[name] === "app"),
          ],
          ["Not found on this computer", missing],
        ]
      : [["Demo agents", tools]];
    for (const [label, names] of groups) {
      if (!names.length) continue;
      const group = append("optgroup", "", select);
      group.label = label;
      group.disabled = names === missing;
      for (const name of names)
        group.append(new Option(displayName(name), name));
    }
    if (link) {
      const details = append("details", "", form);
      append(
        "summary",
        missing.length ? "Missing a harness?" : "Connect another harness",
        details,
      );
      append(
        "p",
        "Install and sign in to the CLI, then reopen Create. For another ACP agent or a custom path, add a local profile.",
        details,
      );
      const guide = append("a", "Launch commands and setup ↗", details);
      guide.href =
        "https://gabecodez.github.io/pipshift/guide.html#launch-profiles";
      guide.target = "_blank";
      guide.rel = "noopener";
      if (warning) append("p", warning, details);
    }
    markPicker(select);
    if (!tools.length) {
      error.textContent =
        "No installed harnesses found. Check the setup instructions below.";
      return;
    }
    select.disabled = false;
    select.value = tools[0];
    select.dispatchEvent(new Event("change"));
    select.onchange = async () => {
      const id = ++revision;
      const name = select.value;
      mode = modes[name];
      const app = mode === "app";
      const orca = app && name === "Orca";
      providerLabel.hidden = !orca;
      provider.replaceChildren();
      for (const choice of form.querySelectorAll(".context-choice"))
        choice.hidden = app;
      error.textContent = "";
      setReady(!orca);
      if (!link) return;
      submit.textContent = orca
        ? "Start in Orca ↗"
        : app
          ? "Open in Windsurf ↗"
          : "Start harness";
      input.placeholder = app
        ? "Optional · Describe your task"
        : "Optional · Leave blank for a short hello";
      if (!app) {
        note.textContent =
          launchNote(mode || "chat") +
          " A blank prompt requests a greeting. Usage may cost money.";
        return;
      }
      if (!orca) {
        note.textContent =
          "Opens a temporary Task.txt in Windsurf. Send it to Cascade there. No prompt is submitted automatically.";
        return;
      }
      note.textContent =
        "Starts an agent in Orca’s active workspace with that workspace’s permissions. The prompt is passed as a CLI argument. Continue in Orca. Usage may cost money.";
      provider.disabled = true;
      try {
        const { providers } = await api(link, "providers", { harness: name });
        if (id !== revision || !form.isConnected) return;
        for (const [value, label] of Object.entries(providers))
          provider.add(new Option(label, value));
        if (!provider.options.length)
          throw Error("No installed providers reported by Orca.");
        markPicker(provider);
        provider.disabled = false;
        setReady(true);
      } catch (err) {
        if (id === revision) error.textContent = err.message;
      }
    };
    select.onchange();
  }
  if (!link) fill({ tools: all });
  else
    api(link, "tools", {})
      .then(fill)
      .catch(() => {
        error.textContent =
          "Open the local office with python3 bridge.py serve --launch to enable creation.";
      });
  return {
    get app() {
      return mode === "app";
    },
    open: () =>
      api(link, "handoff", {
        harness: select.value,
        prompt: input.value.trim(),
        ...(providerLabel.hidden ? {} : { provider: provider.value }),
      }),
  };
}
