// The detail view and the little CRT read the same bounded, plain-text
// snapshot. Never treat chat, status or reasoning as shell output.
export function monitorText(screen) {
  if (!screen || typeof screen !== "object") return "";
  const lines = [];
  if (typeof screen.input === "string" && screen.input)
    lines.push("$ " + screen.input.slice(0, 64));
  if (typeof screen.output === "string" && screen.output)
    lines.push(
      ...screen.output
        .split("\n")
        .slice(-3)
        .map((s) => s.slice(0, 64)),
    );
  if (Number.isInteger(screen.exitCode)) lines.push("exit " + screen.exitCode);
  return lines.join("\n");
}

export function monitorRows(screen) {
  const rows = [];
  const columns = 16;
  const clip = (s) => (s.length > columns ? s.slice(0, columns - 1) + "…" : s);
  if (screen.input) {
    const command = "$ " + screen.input;
    rows.push([command.slice(0, columns), "#fff4a2"]);
    if (command.length > columns)
      rows.push([clip(command.slice(columns)), "#fff4a2"]);
  }
  const ended = Number.isInteger(screen.exitCode);
  const room = 5 - rows.length - Number(ended);
  const output = (screen.output || "").split("\n").filter(Boolean).slice(-room);
  for (const line of output) {
    if (output.length === 1 && room > 1 && line.length > columns) {
      rows.push(
        [line.slice(0, columns), "#ffffff"],
        [clip(line.slice(columns)), "#ffffff"],
      );
    } else rows.push([clip(line), "#ffffff"]);
  }
  if (ended)
    rows.push([
      "exit " + screen.exitCode,
      screen.exitCode === 0 ? "#86ffe2" : "#ff998f",
    ]);
  return rows;
}

// Every sibling shares the manager's CRT, including helpers using laptops.
export function deskScreens(all, managers, slots, t, bays = []) {
  const feeds = new Map();
  function add(desk, agent) {
    if (!agent.terminal) return;
    if (!feeds.has(desk)) feeds.set(desk, []);
    feeds.get(desk).push(agent.terminal);
  }
  managers.forEach((agent, i) => add(bays[i] ?? i, agent));
  for (const a of all) if (slots.has(a.id)) add(slots.get(a.id).bay, a);
  for (const [desk, choices] of feeds)
    feeds.set(desk, choices[Math.floor(t / 4) % choices.length]);
  return feeds;
}
