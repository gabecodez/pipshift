import { NoBlending } from "three";
import { wallAlpha } from "./camera.mjs";

export function wallSide(node) {
  for (let p = node; p; p = p.parent)
    if (p.userData.wallSide) return p.userData.wallSide;
}

// The same paint can be shared by a wall, a cabinet and a robot. Swap
// materials only on the wall meshes and restore the originals in full view.
export function cutaway(scene) {
  const parts = new Map();
  const copies = { north: new Map(), west: new Map(), east: new Map(), south: new Map() };
  let dirty = true, previous;
  return {
    invalidate() { dirty = true; },
    update(yaw) {
      if (!dirty && previous === yaw) return;
      if (dirty) {
        scene.traverse(node => {
          if (!node.isMesh || parts.has(node)) return;
          const side = wallSide(node);
          if (side) parts.set(node, { side, paint: node.material });
        });
        dirty = false;
      }
      previous = yaw;
      for (const side of Object.keys(copies)) {
        const amount = wallAlpha(side, yaw);
        const cache = copies[side];
        for (const [mesh, entry] of parts) {
          if (entry.side !== side) continue;
          const original = entry.paint;
          if (amount === 1) {
            mesh.material = original;
            continue;
          }
          if (!cache.has(original)) cache.set(original, original.clone());
          mesh.material = cache.get(original);
        }
        for (const [original, fade] of cache) {
          fade.color.copy(original.color);
          fade.opacity = original.opacity * amount;
          fade.transparent = true;
          fade.depthWrite = false;
          // Transparent window cutouts normally write through to the void.
          fade.visible = amount > 0 && original.blending !== NoBlending;
        }
      }
    },
  };
}
