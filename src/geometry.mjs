import { wallSide } from "./cutaway.mjs";
import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

export const ink = 0x452e4c,
  paper = 0xfff6d9,
  rose = 0xf88e97,
  gold = 0xffc64d;

const mats = new Map(),
  cube = new T.BoxGeometry(),
  round = new T.CylinderGeometry(1, 1, 1, 12),
  ball = new T.SphereGeometry(1, 10, 7);
// Color keys share materials so static meshes can be batched. Clone before
// recoloring an individual desk, garment or robot.
export function mat(c) {
  if (typeof c === "object") return c;
  if (!mats.has(c))
    mats.set(
      c,
      new T.MeshStandardMaterial({ color: c, roughness: 1, flatShading: true }),
    );
  return mats.get(c);
}
function put(parent, o, x, y, z) {
  parent.add(o);
  o.position.set(x, y, z);
  return o;
}
export function group(p, x = 0, y = 0, z = 0) {
  return put(p, new T.Group(), x, y, z);
}
export function mesh(p, geo, c, x, y, z, w, h, d) {
  const a = put(p, new T.Mesh(geo, mat(c)), x, y, z);
  a.scale.set(w, h, d);
  a.receiveShadow = true;
  a.castShadow = true;
  return a;
}
export const box = (p, c, x, y, z, w, h, d) =>
  mesh(p, cube, c, x, y, z, w, h, d);
export const cyl = (p, c, x, y, z, r, h) => mesh(p, round, c, x, y, z, r, h, r);
export const orb = (p, c, x, y, z, w, h, d = w) =>
  mesh(p, ball, c, x, y, z, w, h, d);
export const lit = (color) => new T.MeshBasicMaterial({ color });

export function shadow(p, x, z, r, d = r) {
  for (let i = 1; i <= 3; i++) {
    const o = cyl(
      p,
      new T.MeshBasicMaterial({
        color: 0x6f344a,
        transparent: true,
        opacity: 0.085,
        depthWrite: false,
      }),
      x,
      0.009 + i * 0.002,
      z,
      r * (0.55 + i * 0.18),
      0.004,
    );
    o.scale.z *= d / r;
    o.castShadow = false;
  }
}

export function soft(p, c, x, y, z, w, h, d, r = 0.12) {
  return mesh(p, new RoundedBoxGeometry(w, h, d, 1, r), c, x, y, z, 1, 1, 1);
}

// Batch repeated geometry so the little details cost very few draw calls.
export function batch(root) {
  root.updateWorldMatrix(true, true);
  const inverse = root.matrixWorld.clone().invert();
  const batches = new Map();
  root.traverse((o) => {
    if (!o.isMesh || o.material.transparent || o.userData.personal) return;
    const key = o.geometry.uuid + o.material.uuid + (wallSide(o) || "");
    if (!batches.has(key)) batches.set(key, []);
    batches.get(key).push(o);
  });
  for (const objects of batches.values()) {
    if (objects.length < 2) continue;
    const b = new T.InstancedMesh(
      objects[0].geometry,
      objects[0].material,
      objects.length,
    );
    b.userData.wallSide = wallSide(objects[0]);
    objects.forEach((o, i) => {
      b.setMatrixAt(i, o.matrixWorld.clone().premultiply(inverse));
      o.removeFromParent();
    });
    b.castShadow = b.receiveShadow = true;
    root.add(b);
  }
}
