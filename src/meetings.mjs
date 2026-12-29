// Minis turn toward direct peers. Managers also walk to meetings, so a chain
// of invitations between managers has to agree on a single destination.
export function talkingTogether(a, b) {
  return (
    a.talkingTo === b.id ||
    b.talkingTo === a.id ||
    !!(a.meeting && a.meeting === b.meeting)
  );
}

// Build one connected component per conversation. Link each named meeting
// through its first participant to avoid comparing every pair on every frame.
export function meetingGroups(managers) {
  const seats = new Map(managers.map((a, i) => [a.id, i]));
  const meetings = new Map();
  const links = managers.map(() => []);
  function connect(i, j) {
    if (j == null || i === j || managers[j].state === "done") return;
    links[i].push(j);
    links[j].push(i);
  }
  for (const [i, a] of managers.entries()) {
    if (a.state === "done") continue;
    connect(i, seats.get(a.talkingTo));
    if (!a.meeting) continue;
    if (!meetings.has(a.meeting)) meetings.set(a.meeting, i);
    else connect(i, meetings.get(a.meeting));
  }

  const groups = [];
  for (const i of links.keys()) {
    if (groups[i]) continue;
    const members = [i];
    groups[i] = members;
    for (const seat of members) {
      for (const peer of links[seat]) {
        if (groups[peer]) continue;
        groups[peer] = members;
        members.push(peer);
      }
    }
    // A stable seat order preserves the visit key across repeated polls.
    members.sort((a, b) => a - b);
  }
  return groups;
}

// Groups gather in the aisle. In a pair, the speaker walks to the listener.
// A mutual invitation or shared meeting uses the first seat as the visitor.
export function walksToMeeting(managers, group, i) {
  if (group.length !== 2) return group.length > 2;
  const j = group[0] === i ? group[1] : group[0];
  const invites = managers[i].talkingTo === managers[j].id;
  const invited = managers[j].talkingTo === managers[i].id;
  return invites === invited ? i < j : invites;
}

// A mini can fit in front of either a chair or another mini. Have it
// visit even when the adult initiated the chat, so an adult never walks
// through the narrow space between the children and the desk.
export function miniVisits(agents) {
  const visits = new Map();
  if (!agents.some(a => a.parentId != null)) return visits;
  const groups = meetingGroups(agents);
  for (const [i, group] of groups.entries()) {
    if (group[0] !== i || group.length !== 2) continue;
    const j = group[1];
    if (agents[j].parentId == null && agents[i].parentId == null) continue;
    const visitor = agents[i].parentId == null ? j :
      agents[j].parentId == null || walksToMeeting(agents, group, i) ? i : j;
    const host = visitor === i ? j : i;
    visits.set(agents[visitor].id, agents[host].id);
  }
  return visits;
}
