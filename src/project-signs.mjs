import { Vector3 } from "three";

// Keep lettering out of the low-resolution WebGL framebuffer. Project the
// ends of the mounting rail so labels follow the wall through pans and zooms.
export function projectSigns(canvas, camera) {
  const layer = document.createElement("div");
  layer.className = "project-signs";
  canvas.after(layer);
  return ({ x, y, z, width, accent, letter }) => {
    const plate = document.createElement("div");
    const tile = document.createElement("b");
    const name = document.createElement("span");
    tile.textContent = letter;
    name.dir = "auto";
    plate.style.setProperty(
      "--accent",
      "#" + accent.toString(16).padStart(6, "0"),
    );
    plate.append(tile, name);
    plate.hidden = true;
    layer.append(plate);

    const left = new Vector3(),
      right = new Vector3();
    let lastX, lastY, lastWidth;
    return (label) => {
      if (!label || camera.matrixWorld.elements[10] < 0.22) {
        if (!plate.hidden) plate.hidden = true;
        return;
      }
      if (plate.hidden) plate.hidden = false;
      if (name.textContent !== label) name.textContent = label;
      left.set(x - width / 2, y, z).project(camera);
      right.set(x + width / 2, y, z).project(camera);
      const cx = Math.round(((2 + left.x + right.x) * innerWidth) / 4);
      const cy = Math.round(((2 - left.y - right.y) * innerHeight) / 4);
      const span = Math.round(((right.x - left.x) * innerWidth) / 2);
      if (cx === lastX && cy === lastY && span === lastWidth) return;
      lastX = cx;
      lastY = cy;
      lastWidth = span;
      const slope =
        ((left.y - right.y) * innerHeight) / ((right.x - left.x) * innerWidth);
      plate.style.left = cx + "px";
      plate.style.top = cy + "px";
      plate.style.width = span + "px";
      plate.style.fontSize =
        Math.max(12, Math.min(24, Math.round(span / 7.6))) + "px";
      plate.style.transform = `translate(-50%, -50%) matrix(1,${slope},0,1,0,0)`;
      plate.classList.toggle("compact", span < 72);
    };
  };
}
