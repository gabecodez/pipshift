// Snapshots repeat on every poll. Only newly supplied text starts a bubble.
export function updateMessage(previous, agent, now) {
  const output = agent.output?.trim() || "";
  const summary = agent.summary?.trim() || "";
  const question = agent.question?.trim() || "";
  const snapshot = { output, summary };
  if (question)
    return { ...snapshot, text: question, type: "help", until: Infinity };
  if (agent.state === "idle" || agent.state === "done") return snapshot;

  const thought = summary && summary !== previous?.summary;
  const speech = output && output !== previous?.output;
  if (thought || speech) {
    const useSummary = thought && (!speech || agent.state === "thinking");
    return {
      ...snapshot,
      text: useSummary ? summary : output,
      type: useSummary ? "thinking" : "speech",
      until: now + 4,
    };
  }
  if (previous?.type === "help" || !previous?.text) return snapshot;
  const current = previous.type === "thinking" ? summary : output;
  return current === previous.text ? { ...previous, ...snapshot } : snapshot;
}

export function showMessage(message, now, onBreak) {
  return message?.type === "help" || (!onBreak && now < message?.until);
}
