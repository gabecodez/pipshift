import { harnessIcon } from "./harness-icons.mjs";

// The gallery and details share one form. Going back preserves both the
// task draft and a custom model if the same harness is picked again.
export function agentGallery(form, select, append, drawAvatar) {
  const dialog = form.closest("dialog");
  const heading = dialog.querySelector("h2");
  const gallery = document.createElement("div");
  gallery.className = "agent-gallery";
  const search = append("input", "", gallery);
  search.type = "search";
  search.placeholder = "Find a harness…";
  search.setAttribute("aria-label", "Find a harness");
  const message = append("p", "Checking available harnesses…", gallery);
  message.role = "status";
  const back = append("button", "‹ All agents", form);
  back.type = "button";
  back.className = "all-agents";
  form.prepend(back);
  form.before(gallery);
  let previous, scroll = 0;

  function page(choose) {
    dialog.classList.toggle("choose-agent", choose);
    form.hidden = choose;
    gallery.hidden = !choose;
    heading.textContent = choose ? "Choose an agent" : "Set up your agent";
    dialog.setAttribute("aria-label", heading.textContent);
    dialog.scrollTop = choose ? scroll : 0;
  }
  function showDetails(name) {
    scroll = dialog.scrollTop;
    page(false);
    if (select.value !== name) {
      select.value = name;
      select.dispatchEvent(new Event("change"));
    }
    back.focus({preventScroll:true});
  }
  back.onclick = () => {
    page(true);
    previous?.focus({preventScroll:true});
  };
  page(true);
  return {
    back,
    fill(hint, setup) {
      if (setup) search.after(setup);
      for (const group of select.children) {
        const block = append("div", "", gallery);
        block.className = "harness-group";
        append("h3", group.label, block);
        const grid = append("div", "", block);
        grid.className = "avatar-grid";
        for (const option of group.children) {
          const card = append("button", "", grid);
          card.type = "button";
          card.disabled = group.disabled;
          card.value = option.value;
          card.style.setProperty("--avatar", option.dataset.color);
          const sample = append("canvas", "", card);
          sample.width = sample.height = 88;
          sample.setAttribute("aria-hidden", "true");
          drawAvatar(sample, option.value);
          const label = append("span", option.textContent, card);
          label.prepend(harnessIcon(option.value));
          card.onclick = () => {
            previous = card;
            showDetails(option.value);
          };
        }
      }
      search.oninput = () => {
        const query = search.value.trim().toLowerCase();
        let total = 0;
        for (const group of gallery.querySelectorAll(".harness-group")) {
          let count = 0;
          for (const card of group.querySelectorAll("button")) {
            card.hidden = !card.textContent.toLowerCase().includes(query);
            if (!card.hidden) count++;
          }
          group.hidden = !count;
          total += count;
        }
        message.textContent = total ? hint || "" : "No matching agents.";
      };
      search.oninput();
    },
  };
}
