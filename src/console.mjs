import { monitorText } from "./monitor.mjs";
import { api } from "./bridge.mjs";

// These commands belong to the inspector. Only an explicit "ask" goes to
// the agent. The optional OS terminal never receives console input.
export function agentConsole({
  section,
  append,
  action,
  current,
  conversation,
  writable,
  busy,
  deliver,
  link,
}) {
  const a = current();
  const log = append("pre", "");
  log.className = "agent-console";
  log.role = "log";
  log.tabIndex = 0;
  log.setAttribute("aria-label", "Agent console");
  const write = (text) => {
    const follow = log.scrollHeight - log.scrollTop <= log.clientHeight + 16;
    append("span", String(text).slice(-16000) + "\n", log);
    while (log.childElementCount > 80) log.firstChild.remove();
    if (follow) log.scrollTop = log.scrollHeight;
  };
  const form = append("form", "");
  form.className = "chat-form";
  const input = append("input", "", form);
  input.setAttribute("aria-label", "Console command");
  input.maxLength = 4004;
  input.placeholder = "help";
  input.spellcheck = false;
  input.autocomplete = "off";
  const submit = append("button", "Run", form);
  submit.className = "primary";
  const note = append("small", "");
  const commands = [];
  let index = 0,
    draft = "",
    lastScreen,
    lastAnswer;
  const status = (b) =>
    [b.state, b.task, b.question].filter(Boolean).join(" · ");
  function update() {
    const b = current();
    if (!b || !log.isConnected) return;
    const screen = monitorText(b.terminal);
    if (screen && screen !== lastScreen) write(screen);
    lastScreen = screen;
    const turn = conversation(b).at(-1);
    const answer = b.failure || turn?.answer || b.output;
    const key = JSON.stringify([turn?.messageId, turn?.prompt, answer]);
    if (answer && key !== lastAnswer) write(b.name + "> " + answer);
    lastAnswer = key;
    note.textContent = !writable(b)
      ? "Read-only session. Try status, output or history."
      : !link
        ? "Demo console · ask sends a simulated message."
        : "Use ask to send a prompt. Provider charges may apply.";
  }
  write(a.name + " · Agent console\n" + status(a));
  write(
    "help  status  output  history  clear" +
      (writable(a) ? "\nask <message>" : ""),
  );
  update();
  input.onkeydown = (e) => {
    if (e.isComposing || !["ArrowUp", "ArrowDown"].includes(e.key)) return;
    e.preventDefault();
    if (index === commands.length) draft = input.value;
    index = Math.max(
      0,
      Math.min(commands.length, index + (e.key === "ArrowUp" ? -1 : 1)),
    );
    input.value = commands[index] ?? draft;
  };
  form.onsubmit = async (e) => {
    e.preventDefault();
    const b = current();
    const command = input.value.trim();
    if (!command || !b || submit.disabled) return;
    input.value = draft = "";
    commands.push(command);
    if (commands.length > 50) commands.shift();
    index = commands.length;
    write("> " + command);
    if (command === "clear") log.replaceChildren();
    else if (command === "help")
      write(
        "status · current task\noutput · latest result and terminal excerpt\nhistory · recent chat\nclear · clear this view\nask <message> · message a writable agent\n↑ ↓ · previous commands",
      );
    else if (command === "status") write(status(b));
    else if (command === "output")
      write(
        [
          monitorText(b.terminal),
          b.failure || b.output || conversation(b).at(-1)?.answer,
        ]
          .filter(Boolean)
          .join("\n") || "No output yet.",
      );
    else if (command === "history")
      write(
        conversation(b)
          .map(
            (t) =>
              "You> " + t.prompt + "\n" + b.name + "> " + (t.answer || "…"),
          )
          .join("\n") || "No messages yet.",
      );
    else if (/^ask\s+/.test(command)) {
      if (!writable(b)) return write("Read-only session.");
      if (busy(b)) return write("Wait for the current reply.");
      submit.disabled = true;
      try {
        await deliver(b, link, command.slice(4).trim());
        update();
      } catch (error) {
        write(error.message);
      } finally {
        submit.disabled = false;
      }
    } else write("Unknown console command. Type help for commands.");
  };
  if (link?.local && a.managed && !a.closed) {
    const open = action(
      section,
      "Open system terminal ↗",
      async () => {
        if (!current() || current().closed) return;
        open.disabled = true;
        try {
          await api(link, "terminal", { id: a.id });
        } catch (error) {
          write(error.message);
        } finally {
          open.disabled = false;
        }
      },
      "row",
    );
    append(
      "small",
      a.projectFolder
        ? "Opens a shell in your saved project folder with your user permissions."
        : "Opens a separate shell with your user permissions. This desk’s temporary folder is deleted when the desk closes.",
    );
  }
  input.focus({ preventScroll: true });
  return update;
}
