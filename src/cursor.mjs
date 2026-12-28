// Native bitmap cursors stay aligned with the hit point even on slow frames.
function glove(point, pressed) {
  const image = document.createElement("canvas");
  image.width = image.height = 36;
  const ctx = image.getContext("2d");
  const ink = "#382c52";
  const palette = [ink, "#fff8e9", "#dec5ed", "#ff829a"];
  const rows = [
    "....##..........",
    "...#oo#.........",
    "...#oo#.........",
    "...#oo#.........",
    "...#oo###.......",
    "...#oo#oo###....",
    "...#oo#oo#oo##..",
    ".###ooooooo#oo#.",
    "#oo#oooooooooo#.",
    "#ooooooooooooo#.",
    ".#ooooxxoxxooo#.",
    "..#oooxxxxxoos#.",
    "...#oooxxxooss#.",
    "....#oooxooss#..",
    ".....#sssss##...",
    ".....#######....",
    ".....#xxxxx#....",
    ".....#######....",
  ];
  if (!point || pressed) {
    rows.fill("", 0, 3);
    rows[3] = "....##..........";
    rows[4] = "...#oo###.......";
    if (pressed) {
      rows[3] = "";
      rows[4] = "....#####.......";
      rows[5] = "...#oo#oo###....";
    }
  }
  rows.forEach((row, y) =>
    [...row].forEach((pixel, x) => {
      const color = palette["#osx".indexOf(pixel)];
      if (!color) return;
      ctx.fillStyle = color;
      ctx.fillRect(x * 2, 2 * y, 2, 2);
    }),
  );
  return 'url("' + image.toDataURL() + '") 9 ' + (pressed ? 9 : point ? 1 : 7);
}

if (typeof document !== "undefined") {
  const root = document.documentElement.style;
  root.setProperty("--glove", glove(false, false) + ", auto");
  root.setProperty("--point", glove(true, false) + ", pointer");
  root.setProperty("--press", glove(true, true) + ", grabbing");
}
