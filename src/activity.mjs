// A turn can be in progress without the agent doing anything at its keyboard.
export function inProgress(agent) {
  return ["active", "thinking", "working"].includes(agent?.state);
}

export function deskPose(agent, interrupted = false) {
  if (
    interrupted ||
    agent.question ||
    agent.meeting ||
    agent.outing ||
    agent.talkingTo != null
  )
    return "neutral";
  if (agent.state === "working") return "typing";
  if (agent.state === "thinking") return "thinking";
  return "neutral";
}
