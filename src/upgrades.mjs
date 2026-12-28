// Local offices use the bridge's settings. A standalone demo keeps its own copy.
export const amenities = {
  conference: "Conference rooms",
  kitchen: "Kitchen",
  gym: "Gym",
  reception: "Reception",
};
const storageKey = "pipshift.upgrades.v1";
export function settings(values) {
  return Object.fromEntries(
    Object.keys(amenities).map((key) => [key, values?.[key] === true]),
  );
}
export const showcaseRooms = settings(
  Object.fromEntries(Object.keys(amenities).map((key) => [key, true])),
);
export function savedUpgrades() {
  try {
    return settings(JSON.parse(localStorage.getItem(storageKey)));
  } catch {
    return settings();
  }
}
export function saveUpgrades(values) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(settings(values)));
    return true;
  } catch {
    return false;
  }
}
