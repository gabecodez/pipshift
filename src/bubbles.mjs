const segmenter =
  typeof Intl.Segmenter === "function"
    ? new Intl.Segmenter(undefined, { granularity: "grapheme" })
    : null;

// Only animate the bounded preview. Keep the whole message available for inspection.
function dialogue(snapshot, text, type, now, previous) {
  const extending = previous?.type === type && text.startsWith(previous.text);
  const start = extending ? visibleLength(previous, now) : 0;
  const tail = text.slice(start);
  const glyphs = segmenter ? segmenter.segment(tail) : tail;
  const steps = [];
  let at = now,
    end = start;
  for (const part of glyphs) {
    const glyph = part.segment ?? part;
    end += glyph.length;
    steps.push({ at, end });
    if (steps.length === 128) break;
    at +=
      (type === "thinking" ? 0.058 : 0.044) *
      (steps.length <= 2 ? 1 : Math.min(1, 65 / Math.min(128, text.length)));
    if (/[.!?…。！？]/u.test(glyph)) at += 0.15;
    else if (/[,;:，]/u.test(glyph)) at += 0.08;
  }
  return {
    ...snapshot,
    text,
    type,
    steps,
    until: type === "help" ? Infinity : Math.max(now + 4, at + 2.5),
  };
}

export function visibleLength(message, now, reduce = false) {
  const { steps, text } = message;
  if (reduce || now >= steps[steps.length - 1].at) return text.length;
  let end = 0;
  for (const step of steps) {
    if (step.at > now) break;
    end = step.end;
  }
  return end;
}

export function typeBubble(bubble, message, now, reduce) {
  const end = visibleLength(message, now, reduce);
  const span = bubble.firstChild;
  if (span.firstChild.length === end) return;
  span.firstChild.data = message.text.slice(0, end);
  span.lastChild.textContent = message.text.slice(end);
}

// Snapshots repeat on every poll. Only newly supplied text starts a bubble.
export function updateMessage(previous, agent, now) {
  const reply = agent.conversation?.at(-1);
  const replyId = reply?.answer ? reply.messageId : previous?.replyId;
  const message = taskMessage(previous, agent, now);
  if (!agent.question && reply?.answer && previous?.replyId !== replyId) {
    return dialogue(
      {
        output: message.output,
        summary: message.summary,
        replyId,
        direct: true,
      },
      reply.answer,
      "speech",
      now,
    );
  }
  if (
    previous?.direct &&
    !agent.question &&
    now < previous.until &&
    previous.output === message.output &&
    previous.summary === message.summary
  )
    return previous;
  return replyId ? { ...message, replyId } : message;
}

function taskMessage(previous, agent, now) {
  const output = agent.output?.trim() || "";
  const summary = agent.summary?.trim() || "";
  const question = agent.question?.trim() || "";
  const snapshot = { output, summary };
  if (question) {
    if (previous?.type === "help" && previous.text === question)
      return { ...previous, ...snapshot };
    return dialogue(snapshot, question, "help", now, previous);
  }
  if (agent.state === "idle" && !agent.demoChat) return snapshot;

  // A persistent cloud reveals only the harness-supplied public summary.
  if (agent.state === "thinking" && summary) {
    const text = summary;
    if (previous?.type === "thinking" && previous.text === text)
      return { ...previous, ...snapshot, until: Infinity };
    return {
      ...dialogue(snapshot, text, "thinking", now, previous),
      until: Infinity,
    };
  }
  const thinking = agent.state == null;
  const thought = thinking && summary && summary !== previous?.summary;
  const speech = output && output !== previous?.output;
  if (thought || speech) {
    const useSummary = thought && (!speech || agent.state === "thinking");
    return dialogue(
      snapshot,
      useSummary ? summary : output,
      useSummary ? "thinking" : "speech",
      now,
      previous,
    );
  }
  if (
    previous?.type === "help" ||
    !previous?.text ||
    (previous.type === "thinking" && !thinking)
  )
    return snapshot;
  const current = previous.type === "thinking" ? summary : output;
  return current === previous.text ? { ...previous, ...snapshot } : snapshot;
}

export function showMessage(message, now, onBreak) {
  return message?.type === "help" || (!onBreak && now < message?.until);
}
