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
// A saved user selection takes precedence. Keep the agent's latest choice
// available underneath it, including changes received while the outfit is fixed.
function preference(a) {
  let entry = cache.get(a.id);
  const identity = a.harness || a.name;
  if (!entry || entry.identity !== identity) {
    let saved;
    try {
      saved = JSON.parse(localStorage.getItem(key(a)));
    } catch {}
    entry = { identity, manual: saved ? outfit(saved) : null };
    cache.set(a.id, entry);
  }
  return entry;
}
export function followsAgent(a) {
  return !preference(a).manual;
}
export function look(a) {
  const entry = preference(a);
  if (entry.manual) return entry.manual;
  if (!entry.auto || entry.source !== a.look) {
    entry.source = a.look;
    entry.auto = outfit(a.look);
  }
  return entry.auto;
}
export function wear(a, selection) {
  const data = selection === null ? null : outfit(selection);
  preference(a).manual = data;
  try {
    if (data) localStorage.setItem(key(a), JSON.stringify(data));
    else localStorage.removeItem(key(a));
    return true;
  } catch {
    return false;
  }
}
