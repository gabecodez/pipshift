// A turn can be in progress without the agent doing anything at its keyboard.
export function inProgress(agent) {
  return ["active", "thinking", "working"].includes(agent?.state);
}

// The bridge can observe a short tool call starting and ending between
// browser polls. Animate it once without mutating the reported task state.
const briefCalls = new WeakMap();
export function noticeTools(previous, next, now = performance.now()) {
  const old = new Map(previous.map((agent) => [agent.id, agent]));
  for (const agent of next) {
    const prior = old.get(agent.id);
    if (!prior || !inProgress(agent) || !agent.toolEvent) continue;
    if (agent.toolEvent !== prior.toolEvent && agent.state !== "working")
      briefCalls.set(agent, now + 1100);
    else if (briefCalls.has(prior)) briefCalls.set(agent, briefCalls.get(prior));
  }
}

export function deskPose(agent, interrupted = false, now = performance.now()) {
  if (interrupted || agent.meeting || agent.outing || agent.talkingTo != null)
    return "neutral";
  if (agent.question) return "asking";
  if (agent.compacting) return "neutral";
  if (inProgress(agent) && briefCalls.get(agent) > now) return "typing";
  if (agent.state === "active") return "listening";
  if (agent.state === "working") return "typing";
  if (agent.state === "thinking")
    return agent.summary?.trim() ? "thinking" : "typing";
  return "neutral";
}
