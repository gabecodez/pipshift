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
