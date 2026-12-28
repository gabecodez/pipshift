import { markPicker } from "./harness-icons.mjs";
import harnesses from "./harnesses.json";
import { api } from "./bridge.mjs";
import { modelPicker } from "./model-picker.mjs";

export const displayName = (name) => (name === "Grok" ? "Grok Build" : name);

export function launchNote(mode, name, build = false) {
  if (build)
    return "Can edit files in a new folder under ~/Pipshift Projects and delegate to General and Explore. Shell disabled. Files stay after closing.";
  if (mode === "cli" && name === "Codex") return "Read-only Codex session. No project edits.";
  if (mode === "chat")
    return "Chat only. File editing and subagents are disabled.";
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
  retry,
  gallery,
}) {
  const providerLabel = append("label", "Orca provider", form);
  const provider = append("select", "", providerLabel);
  provider.name = "provider";
  providerLabel.hidden = true;
  select.parentElement.after(providerLabel);
  const models = modelPicker(link, form, providerLabel, append);
  const access = append("div", "", form);
  access.className = "desk-access";
  access.hidden = true;
  access.setAttribute("role", "group");
  access.setAttribute("aria-label", "OpenCode permissions");
  select.parentElement.after(access);
  const chat = append("button", "Chat only", access);
  const build = append("button", "Build project", access);
  chat.type = build.type = "button";
  let building = false;
  function choose(value) {
    building = value && !access.hidden;
    chat.setAttribute("aria-pressed", String(!building));
    build.setAttribute("aria-pressed", String(building));
    input.required = building;
    input.placeholder = building
      ? "What should the agent build? You can ask it to delegate parts."
      : "Optional · Leave blank for a short hello";
    submit.textContent = building ? "Start project" : "Start harness";
    note.textContent = launchNote(mode || "chat", select.value, building) + " Provider fees may apply.";
  }
  chat.onclick = () => choose(false);
  build.onclick = () => choose(true);
  let mode,
    revision = 0;
  const all = Object.keys(harnesses);
  function fill({ tools, modes = {}, modelSources = {}, warning, failure }) {
    if (!form.isConnected) return;
    const missing = all.filter((name) => !tools.includes(name));
    const groups = link
      ? [
          ["Run in Pipshift", tools.filter((name) => modes[name] !== "app")],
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
      for (const name of names) {
        const option = new Option(displayName(name), name);
        option.dataset.color = harnesses[name]?.[0] || "#83c6ce";
        group.append(option);
      }
    }
    let details;
    if (link) {
      details = append("details", "", form);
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
        "https://pipshift.tech/guide.html#launch-profiles";
      guide.target = "_blank";
      guide.rel = "noopener";
      if (warning) append("p", warning, details);
    }
    markPicker(select);
    if (gallery) {
      select.selectedIndex = -1;
      gallery.fill(failure || (!tools.length ? "No installed harnesses found." : ""), details);
    }
    if (!tools.length) {
      error.textContent = failure || "No installed harnesses found. Check the setup instructions below.";
      return;
    }
    select.disabled = false;

    select.onchange = async () => {
      const id = ++revision;
      const name = select.value;
      mode = modes[name];
      const app = mode === "app";
      const orca = app && name === "Orca";
      access.hidden = !link || name !== "OpenCode" || mode !== "chat";
      building = input.required = false;
      form.querySelector(".desk-options").hidden = app;
      providerLabel.hidden = !orca;
      provider.replaceChildren();
      provider.onchange = null;
      models.show(app ? null : modelSources[name], name);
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
      if (!app) {
        choose(false);
        return;
      }
      input.placeholder = "Optional · Describe your task";
      if (!orca) {
        note.textContent =
          "Choose a model in Windsurf and send Task.txt to Cascade there. No prompt is submitted automatically.";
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
        provider.onchange = () =>
          models.show(modelSources[name], name, provider.value);
        provider.onchange();
        setReady(true);
      } catch (err) {
        if (id === revision) error.textContent = err.message;
      }
    };
    if (!gallery) {
      select.value = retry && tools.includes("OpenCode") ? "OpenCode" : tools[0];
      select.dispatchEvent(new Event("change"));
      if (retry && !access.hidden) choose(true);
    }
  }
  if (!link) fill({ tools: all });
  else
    api(link, "tools", {})
      .then(fill)
      .catch(() => {
        fill({tools: [], failure: "Open the local office with python3 bridge.py serve --launch to enable creation."});
      });
  return {
    get app() {
      return mode === "app";
    },
    selection: () => ({ ...models.selection(), ...(building ? { build: true } : {}) }),
    open: () =>
      api(link, "handoff", {
        harness: select.value,
        prompt: input.value.trim(),
        ...models.selection(),
        ...(providerLabel.hidden ? {} : { provider: provider.value }),
      }),
  };
}
