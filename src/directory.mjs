import { layout, rowVenue } from "./navigation.mjs";
import { api } from "./bridge.mjs";

// Keep the existing Agents list live. Only rebuild its headings when a
// project changes, so an incoming status update won't interrupt selection.
export function projectDirectory(parent, focus) {
  const headings = new Map();
  return (agents, rows) => {
    const { groups } = layout(agents);
    for (const [key, heading] of headings) {
      if (!groups.has(key)) {
        heading.remove();
        headings.delete(key);
      }
    }
    const fragment = [];
    for (const team of groups.values()) {
      if (groups.size > 1 || team.name) {
        let heading = headings.get(team.key);
        if (!heading) {
          heading = document.createElement("button");
          heading.className = "project-heading";
          heading.innerHTML = "<span></span><small></small>";
          headings.set(team.key, heading);
        }
        const rooms = Array.from({ length: team.end - team.start }, (_, i) =>
          rowVenue(team.start + i).toUpperCase(),
        );
        heading.onclick = () => focus(team);
        heading.querySelector("span").textContent = team.label;
        heading.querySelector("small").textContent = rooms.join(" · ") + "  ›";
        heading.title = "Focus on " + team.label;
        fragment.push(heading);
      }
      for (const a of team.people) fragment.push(rows.get(a.id));
    }
    for (const heading of headings.values())
      if (!fragment.includes(heading)) heading.remove();
    for (const [i, element] of fragment.entries()) {
      if (parent.children[i] !== element)
        parent.insertBefore(element, parent.children[i] || null);
    }
  };
}

export function projectPicker({
  agent,
  agents,
  link,
  section,
  append,
  action,
  done,
}) {
  append(
    "p",
    "Move this agent and its subagents together. This changes their seats only.",
  );
  const error = append("p", "");
  error.role = "alert";
  async function move(project = "", projectId = "") {
    try {
      if (link)
        await api(link, "actions", {
          action: "project",
          id: agent.id,
          project,
          projectId,
        });
      else {
        agent.originalProject ??= agent.project || "";
        agent.project = project || agent.originalProject;
      }
      await done();
    } catch (e) {
      error.textContent = e.message;
    }
  }
  action(section, "Automatic", () => move(), "row");
  for (const group of layout(agents).groups.values()) {
    if (group.name)
      action(section, group.label, () => move(group.name, group.id), "row");
  }
  const form = append("form", ""),
    label = append("label", "New project name", form);
  const input = append("input", "", label);
  input.maxLength = 64;
  input.required = true;
  append("button", "Move to project", form).className = "primary";
  form.onsubmit = (e) => {
    e.preventDefault();
    if (input.value.trim()) move(input.value.trim());
  };
}
