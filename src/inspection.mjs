import { api } from "./bridge.mjs";
import { monitorText } from "./monitor.mjs";

export function remaining(reading) {
  if (
    !reading ||
    !Number.isSafeInteger(reading.used) ||
    !Number.isSafeInteger(reading.limit) ||
    reading.used < 0 ||
    reading.limit <= 0
  )
    return null;
  return Math.max(0, reading.limit - reading.used);
}

export function diagnostics(agent, link) {
  if (!link) return ["Demo office", "This desk uses sample data."];
  if (link.status === "Offline")
    return [
      "Office offline",
      link.error +
        " Showing the last snapshot. " +
        (link.local
          ? "Check that Pipshift or bridge.py is running."
          : "Check the bridge address, network and token."),
    ];
  if (agent.closed)
    return ["Session closed", "Review the saved result or start a new desk."];
  if (agent.disconnected)
    return [
      "Agent disconnected",
      "The agent process ended. Send a new prompt to restart the connection.",
    ];
  if (agent.failure) return ["Last turn failed", agent.failure];
  if (agent.presenceOnly)
    return [
      "Process detected",
      "Open a session in the harness to report activity.",
    ];
  if (agent.detected)
    return [
      "Read only",
      "This session reports activity. Use its original harness to send prompts.",
    ];
  if (agent.managed)
    return [
      "Local desk",
      "The bridge can see this desk. A new prompt checks provider access.",
    ];
  return [
    agent.messages ? "Inbox enabled" : "Feed only",
    "The office received a snapshot. Check your adapter if messages stop arriving.",
  ];
}

export function healthView({ link, current, section, append, action, retry }) {
  const status = append("div", "");
  status.className = "desk-health";
  const connection = append("strong", "", status);
  const detail = append("p", "", status);
  const checked = append("small", "", status);
  if (link)
    action(status, "Check connection", async (e) => {
      const button = e.currentTarget;
      button.disabled = true;
      button.textContent = "Checking…";
      try {
        await retry(link);
      } finally {
        button.disabled = false;
        button.textContent = "Check connection";
      }
    });
  const title = append("h3", "Context remaining");
  const meter = append("meter", "");
  meter.setAttribute("aria-label", "Context remaining");
  const stats = append("p", "");
  append(
    "small",
    "This is the model’s working memory for this conversation. Compaction can free up space.",
  );
  return () => {
    const b = current();
    const [label, help] = diagnostics(b, link);
    connection.textContent = label;
    detail.textContent = help;
    status.classList.toggle(
      "fault",
      !!(link?.status === "Offline" || b.failure || b.disconnected),
    );
    checked.textContent = link
      ? link.checked
        ? "Last office reply " +
          new Date(link.checked).toLocaleTimeString() +
          " · " +
          link.latency +
          " ms"
        : "Waiting for an office reply."
      : "Simulated readings";
    const left = remaining(b.context);
    meter.hidden = left === null;
    title.textContent = "Context remaining";
    if (left === null) {
      stats.textContent =
        "This harness hasn’t reported its context limit and usage.";
    } else {
      meter.max = b.context.limit;
      meter.value = left;
      title.textContent +=
        " · " + Math.floor((left / b.context.limit) * 100) + "%";
      stats.textContent =
        left.toLocaleString() +
        " of " +
        b.context.limit.toLocaleString() +
        " tokens left";
    }
  };
}

// Keep the preview in the dialog. A file name in output is never a path to open.
export function workView({ link, current, append, action, section }) {
  const a = current();
  const local = link?.local && a.managed && !a.closed;
  const task = append("strong", "");
  const text = append("p", "");
  text.className = "work-summary";
  const terminal = append("pre", "");
  terminal.className = "agent-console";
  append("h3", local ? "Desk files" : "Files");
  const hint = append(
    "small",
    local ? (a.projectFolder ? "Saved project · text previews only" : "Temporary desk · text previews only") : "",
  );
  const files = append("div", "");
  files.className = "desk-files";
  const caption = append("strong", "");
  const viewer = append("pre", "");
  viewer.className = "agent-console file-preview";
  viewer.hidden = true;
  let last,
    sequence = 0;
  async function open(file) {
    const key = ++sequence;
    caption.textContent = file.name;
    viewer.hidden = false;
    viewer.textContent = "Reading…";
    try {
      const result = local
        ? await api(link, "files", { id: a.id, name: file.name })
        : file;
      if (key !== sequence) return;
      viewer.textContent =
        (result.text ?? "Only the filename was shared.") +
        (result.truncated ? "\n… First 32 KiB shown." : "");
    } catch (e) {
      if (key === sequence) viewer.textContent = e.message;
    }
  }
  function render(rows) {
    ++sequence;
    viewer.hidden = true;
    caption.textContent = "";
    files.replaceChildren();
    if (!rows.length)
      append(
        "p",
        local ? "No previewable files yet." : "No files shared with this desk.",
        files,
      );
    for (const row of rows) action(files, row.name, () => open(row));
  }
  async function refresh() {
    const key = ++sequence;
    try {
      const result = await api(link, "files", { id: a.id });
      if (key === sequence) render(result.files);
    } catch (e) {
      if (key === sequence) files.textContent = e.message;
    }
  }
  if (local) {
    action(section, "Refresh files", refresh);
    refresh();
  }
  return () => {
    const b = current();
    task.textContent = (b.project ? b.project + " · " : "") + b.task;
    text.textContent = [b.summary, b.output, b.failure]
      .filter(Boolean)
      .join("\n");
    text.hidden = !text.textContent;
    terminal.textContent = monitorText(b.terminal);
    terminal.hidden = !terminal.textContent;
    if (local) return;
    const rows = b.files || [];
    const key = JSON.stringify(rows);
    if (key === last) return;
    last = key;
    hint.textContent = b.detected
      ? "Detected sessions share output only. Your project folder stays private."
      : link
        ? "Shared by the connected agent."
        : "Sample files";
    render(rows);
  };
}

// Copy only text the user picked into an editable draft. Sending is separate.
export function attachText(form, input, error, append, action) {
  const file = append("input", "", form);
  file.type = "file";
  file.hidden = true;
  file.setAttribute("aria-label", "Choose a text file");
  const attach = action(form, "+ File", () => file.click(), "attach-file");
  attach.title = "Add a text file to this draft";
  file.onchange = async () => {
    const chosen = file.files?.[0];
    file.value = "";
    if (!chosen) return;
    try {
      if (chosen.size > 16000)
        throw Error(
          "Choose a smaller text file. Messages hold 4,000 characters.",
        );
      const text = new TextDecoder("utf-8", { fatal: true }).decode(
        await chosen.arrayBuffer(),
      );
      if (text.includes("\0")) throw Error("Choose a text file.");
      const draft =
        input.value + (input.value ? "\n\n" : "") + chosen.name + "\n" + text;
      if (draft.length > input.maxLength)
        throw Error(
          "The file and message exceed 4,000 characters. Paste a shorter excerpt.",
        );
      input.value = draft;
      input.dispatchEvent(new Event("input"));
      input.focus();
      error.textContent = "";
    } catch (e) {
      error.textContent =
        e instanceof TypeError ? "Choose a UTF-8 text file." : e.message;
    }
  };
  return attach;
}
