// Local offices use the bridge's settings. A standalone demo keeps its own copy.
export const amenities = {
  conference: "Conference room",
  kitchen: "Kitchen",
  gym: "Gym",
  reception: "Reception",
  extraRooms: "Rooms per row",
};
const storageKey = "pipshift.upgrades.v1";
export function settings(values) {
  const result = Object.fromEntries(
    Object.keys(amenities).map((key) => [
      key,
      values?.[key] == null ? key !== "extraRooms" : values[key] === true,
    ]),
  );
  if (!result.conference) result.extraRooms = false;
  return result;
}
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
