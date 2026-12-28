import { api } from "./bridge.mjs";

// Discovery is optional. Keep the default usable even if a CLI is offline,
// and never carry an override across a harness or Orca provider change.
export function modelPicker(link, form, after, append) {
  const box = append("div", "", form);
  box.className = "model-picker";
  box.hidden = true;
  after.after(box);
  const label = append("label", "Model", box);
  const select = append("select", "", label);
  select.name = "model";
  const load = append("button", "Load models", box);
  load.type = "button";
  const custom = append("input", "", box);
  custom.name = "modelId";
  custom.setAttribute("aria-label", "Model ID");
  custom.autocomplete = "off";
  custom.spellcheck = false;
  custom.maxLength = 200;
  const status = append("small", "", box);
  status.role = "status";
  let revision = 0;
  const other = new Option("Enter model ID…", "");
  function toggle() {
    const edit = select.selectedOptions[0] === other;
    custom.hidden = custom.disabled = !edit;
    custom.required = edit;
    if (edit) custom.focus();
  }
  select.onchange = toggle;
  function show(source, harness, provider) {
    const request = ++revision;
    box.hidden = !source;
    custom.value = "";
    custom.placeholder = ["Pi", "OpenCode", "Amp"].includes(harness)
      ? "provider/model"
      : "Exact model ID";
    select.replaceChildren(new Option("Harness default", ""));
    const acp = source === "acp";
    if (!acp) select.add(other);
    toggle();
    status.textContent = "";
    load.hidden = !acp;
    if (!source || source === "custom") return;
    async function populate() {
      load.hidden = true;
      status.textContent = "Loading models…";
      try {
        const { models } = await api(link, "models", { harness, provider });
        if (revision !== request || !box.isConnected) return;
        for (const id of models)
          select.add(new Option(id, id), acp ? null : other);
        status.textContent = models.length
          ? ""
          : acp
            ? "This session offers only the harness default."
            : "No models listed. You can enter a model ID.";
      } catch (err) {
        if (revision !== request || !box.isConnected) return;
        status.textContent = err.message;
        load.hidden = false;
      }
    }
    load.onclick = populate;
    if (acp) status.textContent = "Loading opens a temporary session without a prompt.";
    else populate();
  }
  return {
    show,
    selection() {
      if (box.hidden) return {};
      if (!custom.disabled && !custom.value.trim())
        throw Error("Enter a model ID or choose Harness default.");
      const model = custom.disabled ? select.value : custom.value.trim();
      return model ? { model } : {};
    },
  };
}
