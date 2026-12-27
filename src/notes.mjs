// A remote office can omit the board or send malformed notes without blocking
// the rest of its roster. Keep only plain, bounded text and valid timestamps.
export function boardNotes(value) {
  if (!Array.isArray(value)) return [];
  return value
    .slice(0, 30)
    .filter(
      (n) =>
        typeof n?.id === "string" &&
        n.id &&
        n.id.length <= 128 &&
        typeof n.author === "string" &&
        n.author.trim() &&
        n.author.length <= 256 &&
        typeof n.text === "string" &&
        n.text.trim() &&
        Array.from(n.text).length <= 600 &&
        Number.isSafeInteger(n.created) &&
        n.created > 0 &&
        n.created <= 8640000000000000,
    );
}

let serial = 0;
export function demoNote(agent, text, age = 0) {
  return {
    id: "demo-" + ++serial,
    author: agent.name,
    agentId: agent.id,
    text,
    created: Date.now() - age,
  };
}
