// Gregorian Easter, Anonymous Gregorian algorithm (Meeus/Jones/Butcher).
function easter(year) {
  const a = year % 19,
    b = Math.floor(year / 100),
    c = year % 100;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - Math.floor(b / 4) - g + 15) % 30;
  const l = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - h - (c % 4)) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  return new Date(year, 2, 22 + h + l - 7 * m);
}

// Look back for 25 Kislev rather than assuming Kislev always has 30 days.
// Advance at 6 pm local time so the office never needs location access.
const hebrew = new Intl.DateTimeFormat("en-US-u-ca-hebrew", {
  day: "numeric",
  month: "long",
  timeZone: "UTC",
});
function candles(date) {
  const day = date.getDate() + Number(date.getHours() >= 18);
  for (let i = 0; i < 8; i++) {
    const stamp = Date.UTC(date.getFullYear(), date.getMonth(), day - i);
    const parts = hebrew.formatToParts(stamp);
    if (
      parts.some((p) => p.type === "month" && p.value === "Kislev") &&
      parts.some((p) => p.type === "day" && p.value === "25")
    )
      return i + 1;
  }
  return 0;
}

export function holidays(date) {
  const month = date.getMonth() + 1,
    day = date.getDate();
  let wall = "",
    lights = 0;
  if (month === 1 && date.getDay() === 1 && day >= 15 && day <= 21)
    wall = "king";
  if (month === 3 && day === 17) wall = "shamrock";
  if (month === 3 || month === 4) {
    const sunday = easter(date.getFullYear());
    if (sunday.getMonth() + 1 === month && sunday.getDate() === day)
      wall = "easter";
  }
  if (month === 7 && day === 4) wall = "flag";
  if (month === 10 && day === 31) wall = "luther";
  if (month >= 11 || month === 1) lights = candles(date);
  if (lights) wall = "hanukkah";
  return { christmas: month === 12, wall, lights };
}
