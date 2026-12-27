export const fabrics = {
  Berry: 0xe95985,
  Sky: 0x4685dc,
  Honey: 0xffbb37,
  Mint: 0x3fc99e,
  Grape: 0x9355c9,
  Ink: 0x3d3760,
};
export const options = {
  outfit: ["Original", "Hoodie", "Overalls", "Sailor", "Cardigan"],
  color: Object.keys(fabrics),
  hat: ["None", "Beanie", "Kitty ears", "Crown", "Headphones", "Ribbon"],
  accessory: ["None", "Glasses", "Bow tie", "Scarf"],
};
export function outfit(value) {
  return Object.fromEntries(
    Object.entries(options).map(([key, list]) => [
      key,
      list.includes(value?.[key]) ? value[key] : list[0],
    ]),
  );
}
let scope = "";
const cache = new Map();
export function setOffice(name) {
  if (scope !== name) {
    scope = name;
    cache.clear();
  }
}
function key(a) {
  return "pipshift.look." + JSON.stringify([scope, a.id, a.harness || a.name]);
}
export function look(a) {
  if (!cache.has(a.id)) {
    let data;
    try {
      data = JSON.parse(localStorage.getItem(key(a)));
    } catch {}
    cache.set(a.id, outfit(data));
  }
  return cache.get(a.id);
}
export function wear(a, selection) {
  const data = outfit(selection);
  cache.set(a.id, data);
  try {
    localStorage.setItem(key(a), JSON.stringify(data));
    return true;
  } catch {
    return false;
  }
}
