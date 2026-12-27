// Keep the poster until WebGL has drawn a frame. The preview never needs a bridge.
const scene = document.querySelector(".scene");
const button = scene.querySelector("button");
const motion = matchMedia("(prefers-reduced-motion: reduce)");
let frame,
  inView = false,
  paused = false;

function update() {
  if (motion.matches) {
    paused = false;
    button.classList.remove("paused");
    button.title = "Pause animation";
    button.setAttribute("aria-label", button.title);
    frame?.remove();
    frame = null;
    button.hidden = true;
    scene.classList.remove("playing");
    return;
  }
  const active = inView && !document.hidden && !paused;
  if (!frame && active) {
    frame = document.createElement("iframe");
    frame.title = "Animated office preview";
    frame.tabIndex = -1;
    frame.setAttribute("aria-hidden", "true");
    frame.inert = true;
    frame.src = "office.html?preview";
    scene.prepend(frame);
  }
  if (frame)
    frame.contentWindow.postMessage(
      { playOffice: active },
      location.origin === "null" ? "*" : location.origin,
    );
}
window.addEventListener("message", (event) => {
  if (!frame || event.source !== frame.contentWindow) return;
  if (event.data === "office-ready") {
    scene.classList.add("playing");
    button.hidden = false;
    update();
  } else if (event.data === "office-lost") {
    scene.classList.remove("playing");
    button.hidden = true;
  }
});
button.onclick = () => {
  paused = !paused;
  const label = paused ? "Play animation" : "Pause animation";
  button.title = label;
  button.setAttribute("aria-label", label);
  button.classList.toggle("paused", paused);
  update();
};
motion.addEventListener("change", update);
document.addEventListener("visibilitychange", update);
new IntersectionObserver(([entry]) => {
  inView = entry.isIntersecting;
  update();
}).observe(scene);

// The picker uses stills from the office's fitting room, so it also works
// without WebGL. Only the full demo can request microphone permission.
const outfits = [
  ["kitty", "Blue overalls", "Pi in blue overalls, glasses and cat ears"],
  ["winter", "Mint hoodie", "Pi in a mint hoodie, beanie and red scarf"],
  [
    "studio",
    "Grape cardigan",
    "Pi in a purple cardigan, headphones and a bow tie",
  ],
  ["royal", "Sailor suit", "Pi in a navy sailor suit and a gold crown"],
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
  statusLine.textContent = "Pi says thanks!";
  resetPet = setTimeout(() => {
    pet.classList.remove("happy");
    statusLine.textContent = "Tap to pet";
  }, 1500);
};

// These screenshots use only the desktop demo. Previewing a room leaves the
// visitor's saved office design alone.
const gallery = document.querySelector(".gallery");
const rooms = gallery.querySelector(".designs");
const photo = gallery.querySelector("img");
const fullSize = gallery.querySelector("a");
for (const choice of rooms.children) {
  choice.onclick = () => {
    const file = "desktop-" + choice.dataset.room + ".png";
    photo.src = file;
    photo.alt =
      "Pipshift desktop demo with six agents in the " +
      choice.textContent.trim() +
      " office";
    fullSize.href = file;
    for (const room of rooms.children)
      room.setAttribute("aria-pressed", String(room === choice));
  };
}
rooms.hidden = false;

// Keep the repository link usable even if GitHub is offline or rate-limited.
async function showStars() {
  const repo = document.querySelector(".repo");
  try {
    const response = await fetch(
      "https://api.github.com/repos/gabecodez/pipshift",
      {
        credentials: "omit",
        referrerPolicy: "no-referrer",
      },
    );
    if (!response.ok) return;
    const { stargazers_count: total } = await response.json();
    if (!Number.isSafeInteger(total) || total < 0) return;
    const count =
      total < 10000
        ? total
        : new Intl.NumberFormat("en", { notation: "compact" }).format(total);
    repo.querySelector(".count").textContent = count;
    repo.querySelector(".stars").hidden = false;
    repo.setAttribute(
      "aria-label",
      `Pipshift on GitHub, ${total} ${total === 1 ? "star" : "stars"}`,
    );
    repo.title = repo.getAttribute("aria-label");
  } catch {
    // No count is more accurate than displaying zero for a failed request.
  }
}
showStars();
