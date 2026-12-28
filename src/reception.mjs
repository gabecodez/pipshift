import { differentProjects } from "./disputes.mjs";
import { completions } from "./lifecycle.mjs";
import { api } from "./bridge.mjs";
import { layout, rowVenue, venueRow } from "./navigation.mjs";
export const venues = {
  hall: "Cubicle hall",
  a: "Conference A",
  b: "Conference B",
};

export function meetingSpaces(agents, upgrades) {
  if (upgrades && !upgrades.extraRooms)
    return { hall: venues.hall, a: "Conference A · Shared" };
  const { sections } = layout(agents);
  const spaces = { ...venues };
  sections.forEach((group, row) => {
    const key = rowVenue(row);
    spaces[key] =
      "Conference " +
      key.toUpperCase() +
      (group.name ? " · " + group.label : "");
  });
  return spaces;
}
export function freeAgents(agents) {
  const invited = new Set(agents.map((a) => a.talkingTo));
  return agents.filter(
    (a) =>
      a.parentId == null &&
      !a.meeting &&
      !a.outing &&
      !a.question &&
      a.talkingTo == null &&
      !invited.has(a.id) &&
      ["working", "thinking", "active"].includes(a.state),
  );
}
function occupants(agents, venue) {
  return agents.filter((a) => a.meeting && (a.venue || "hall") === venue);
}
export function briefing(agents) {
  const count = (fn) => agents.filter(fn).length;
  const minis = count((a) => a.parentId != null);
  const help = count((a) => a.question);
  const finished = count((a) => completions.pending(a));
  const attention = [];
  if (help) attention.push(help + " waiting for help");
  if (finished) attention.push(finished + " ready for review");
  return [
    attention.join(" · ") || "Your inbox is clear.",
    agents.length -
      minis +
      " " +
      (agents.length - minis === 1 ? "manager" : "managers") +
      " · " +
      minis +
      " " +
      (minis === 1 ? "subagent" : "subagents"),
    ["working", "thinking", "active", "idle", "done"]
      .filter((state) => agents.some((a) => a.state === state))
      .map((state) => count((a) => a.state === state) + " " + state)
      .join(" · "),
  ].join("\n");
}

// The secretary summarizes existing data locally. No chat model or extra
// bridge credentials are needed. Only explicit bookings write to the office.
export function reception({
  panel,
  append,
  action,
  section,
  watch,
  roster,
  connection,
  poll,
  close,
  list,
  bulletin,
  clock,
  resume,
  upgrades,
  harnessIcon,
}) {
  function lobby() {
    panel("Meeting spaces");
    const directory = append("div", "");
    let rooms, previous;
    watch(() => {
      const agents = roster();
      const spaces = upgrades.conference
        ? meetingSpaces(agents, upgrades)
        : { hall: venues.hall };
      const signature = JSON.stringify(spaces);
      if (signature !== previous) {
        previous = signature;
        directory.replaceChildren();
        rooms = Object.entries(spaces).map(([key, label]) => {
          const button = action(directory, label, () => book(key), "row");
          return { key, status: append("small", "", button) };
        });
      }
      for (const { key, status } of rooms) {
        const people = occupants(agents, key);
        status.textContent = people.length
          ? people.map((a) => a.name).join(", ")
          : key === "hall"
            ? "Free · By the cubicles"
            : "Free · Up to 4";
      }
    });
  }
  function book(key) {
    panel(meetingSpaces(roster(), upgrades)[key]);
    if (upgrades.reception) action(section, "‹ Meeting spaces", lobby);
    const body = append("div", "");
    let previous,
      submitting = false;
    watch(() => {
      const team = roster(),
        present = occupants(team, key),
        section = upgrades.extraRooms
          ? layout(team).sections[venueRow(key)]
          : null,
        home = new Set(section?.people),
        free = freeAgents(team).sort(
          (a, b) => Number(home.has(b)) - Number(home.has(a)),
        );
      const signature = JSON.stringify([
        present.map((a) => [a.id, a.meeting]),
        free.map((a) => [a.id, a.name, a.project]),
      ]);
      if (previous === signature || submitting) return;
      previous = signature;
      const chosen = new Set(
        Array.from(body.querySelectorAll("input:checked"), (e) => e.value),
      );
      body.replaceChildren();
      const link = connection();
      const error = append("p", "", body);
      error.setAttribute("role", "alert");
      async function send(data) {
        submitting = true;
        try {
          if (present.length && data.action === "meet" && !link) {
            const host = present.find((a) => a.id === a.host) || present[0];
            const guest = team.find((a) => a.id === data.id);
            if (differentProjects(host, guest)) {
              guest.dispute = {
                id: "demo-" + clock(),
                host: host.id,
                venue: key,
                end: clock() + 22,
              };
              resume();
              close();
            } else error.textContent = "This room is booked.";
            return;
          }
          if (link) {
            await api(link, "actions", data);
            if (connection() === link) await poll(link);
          } else {
            if (data.action === "meet") {
              const meeting = "booking-" + clock();
              for (const a of [data.id, ...data.invite].map((id) =>
                team.find((a) => a.id === id),
              ))
                Object.assign(a, {
                  meeting,
                  venue: key,
                  host: data.id,
                  bookedUntil: clock() + data.seconds,
                });
              resume();
            } else for (const a of present) clearBooking(a);
          }
          if (body.isConnected) close();
        } catch (err) {
          if (link && present.length && data.action === "meet") {
            await poll(link);
            if (roster().find((a) => a.id === data.id)?.dispute) {
              close();
              return;
            }
          }
          error.textContent = err.message;
          submitting = false;
        }
      }
      if (present.length) {
        append(
          "p",
          "Meeting in progress · " + present.map((a) => a.name).join(", "),
          body,
        );
        const host = present.find((a) => a.host === a.id);
        if (host && (link || host.bookedUntil))
          action(body, "End meeting", () => {
            if (!submitting)
              send({ action: "return", id: host.id, meeting: host.meeting });
          });
        if (key === "hall" || free.length < 2) return;
      }
      append(
        "p",
        "Invite " +
          (key === "hall" ? "two or more" : "two to four") +
          " available agents for a 45-second meeting. This moves their avatars without sending prompts.",
        body,
      );
      if (free.length < 2) {
        append("p", "Waiting for at least two available agents.", body);
        return;
      }
      const selections = free.map((a, i) => {
        const label = append("label", "", body);
        label.className = "invite";
        const input = append("input", "", label);
        input.type = "checkbox";
        input.value = String(a.id);
        input.checked = chosen.size ? chosen.has(input.value) : i < 2;
        label.append(
          harnessIcon(a.harness || a.name),
          a.name + (a.project ? " · " + a.project : ""),
        );
        return input;
      });
      action(
        body,
        present.length ? "Request this room" : "Start meeting",
        () => {
          if (submitting) return;
          const ids = free
            .filter((a, i) => selections[i].checked)
            .map((a) => a.id);
          if (ids.length < 2 || (key !== "hall" && ids.length > 4)) {
            error.textContent =
              key === "hall"
                ? "Choose at least two agents."
                : "Choose two to four agents.";
            return;
          }
          send({
            action: "meet",
            id: ids[0],
            invite: ids.slice(1),
            venue: key,
            seconds: 45,
          });
        },
        "primary",
      );
    });
  }
  return { lobby, book };
}
function clearBooking(a) {
  delete a.meeting;
  delete a.host;
  delete a.venue;
  delete a.bookedUntil;
}
export function expireBookings(agents, t) {
  for (const a of agents) {
    if (a.dispute?.end <= t) delete a.dispute;
    if (
      a.bookedUntil &&
      (a.bookedUntil <= t ||
        a.question ||
        a.state === "done" ||
        !agents.some((b) => b !== a && b.meeting === a.meeting))
    )
      clearBooking(a);
  }
}
