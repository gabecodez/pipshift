// Mount each 3D view on demand. A poster remains usable without WebGL.
const motion = matchMedia("(prefers-reduced-motion: reduce)");
function mountPreview(target, control, mode, label) {
  const host = document.querySelector(target);
  const button = document.querySelector(control);
  let frame, visible = false, paused = false, options = {};
  function update() {
    if (motion.matches) {
      frame?.remove();
      frame = null;
      button.hidden = true;
      host.classList.remove("playing");
      return;
    }
    const active = visible && !document.hidden && !paused;
    if (!frame && active) {
      frame = document.createElement("iframe");
      frame.title = label;
      frame.tabIndex = -1;
      frame.setAttribute("aria-hidden", "true");
      frame.inert = true;
      frame.src = "office.html?preview" + mode;
      host.prepend(frame);
    }
    frame?.contentWindow.postMessage(
      { ...options, playOffice: active },
      location.origin === "null" ? "*" : location.origin,
    );
  }
  window.addEventListener("message", (event) => {
    if (!frame || event.source !== frame.contentWindow) return;
    if (event.data === "office-ready") {
      host.classList.add("playing");
      button.hidden = false;
      update();
    } else if (event.data === "office-lost") {
      host.classList.remove("playing");
      button.hidden = true;
    }
  });
  button.onclick = () => {
    paused = !paused;
    const action = paused ? "Play" : "Pause";
    const title = action + " " + label;
    button.title = title;
    button.setAttribute("aria-label", title);
    button.classList.toggle("paused", paused);
    if (mode) button.textContent = action + (mode === "#rooms" ? " motion" : " spin");
    update();
  };
  motion.addEventListener("change", update);
  document.addEventListener("visibilitychange", update);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    update();
  }).observe(host);
  return (next) => {
    options = next;
    update();
  };
}
mountPreview(".scene", ".scene button", "", "animation");
const setOutfit = mountPreview(".turntable", ".toy .motion-toggle", "#wardrobe", "spin");
const setRoom = mountPreview(".room-stage", ".gallery .motion-toggle", "#rooms", "motion");

const outfits = [
  ["kitty", "Blue overalls", "Agent in blue overalls, glasses and cat ears"],
  ["winter", "Mint hoodie", "Agent in a mint hoodie, beanie and red scarf"],
  [
    "studio",
    "Grape cardigan",
    "Agent in a purple cardigan, headphones and a bow tie",
  ],
  ["royal", "Sailor suit", "Agent in a navy sailor suit and a gold crown"],
];
const pet = document.querySelector(".pet");
const statusLine = document.querySelector("#pet-status");
const steps = document.querySelectorAll(".step");
let outfitIndex = 0;
function changeOutfit(delta) {
  outfitIndex = (outfitIndex + delta + outfits.length) % outfits.length;
  const [key, label, description] = outfits[outfitIndex];
  const sprite = pet.querySelector("img");
  sprite.src = "pi-" + key + ".png";
  sprite.alt = description;
  setOutfit({ outfit: key });
  document.querySelector("#look").textContent = label;
  document.querySelector(".dress").href = "office.html#wardrobe-" + key;
}
steps.forEach((step, index) => {
  step.hidden = false;
  step.onclick = () => changeOutfit(index === 0 ? -1 : 1);
});
let resetPet;
pet.disabled = false;
statusLine.textContent = "Tap to pet";
pet.onclick = () => {
  clearTimeout(resetPet);
  pet.classList.remove("happy");
  // Restart the hearts even if a visitor taps twice in quick succession.
  void pet.offsetWidth;
  pet.classList.add("happy");
  statusLine.textContent = "Thanks!";
  resetPet = setTimeout(() => {
    pet.classList.remove("happy");
    statusLine.textContent = "Tap to pet";
  }, 1500);
};

// Preview choices never write to the visitor’s saved office.
const gallery = document.querySelector(".gallery");
const rooms = gallery.querySelector(".designs");
const photo = gallery.querySelector("img");

for (const choice of rooms.children) {
  choice.onclick = () => {
    const room = choice.dataset.room;
    photo.src = "room-" + room + ".png";
    photo.alt = "Agents working in the " + choice.textContent.trim() + " office";
    setRoom({ room });
    for (const room of rooms.children)
      room.setAttribute("aria-pressed", String(room === choice));
  };
}
rooms.hidden = false;

// Keep each copy control scoped to its own command, even after OS detection.
for (const copy of document.querySelectorAll("[data-copy]")) {
  const command = copy.closest(".install, .terminal").querySelector("code");
  let reset;
  copy.onclick = async () => {
    try {
      await navigator.clipboard.writeText(command.textContent);
      copy.textContent = "Copied!";
    } catch {
      const details = command.closest("details");
      if (details) details.open = true;
      const range = document.createRange();
      range.selectNodeContents(command);
      window.getSelection().removeAllRanges();
      window.getSelection().addRange(range);
      copy.textContent = "Selected";
    }
    clearTimeout(reset);
    reset = setTimeout(() => (copy.textContent = "Copy"), 2500);
  };
}
