// Choose only a build the browser identifies. Safari on Apple silicon can
// report "Intel Mac", so the Mac CPU must come from an explicit hint.
export async function platform({
  userAgent = "",
  platform = "",
  maxTouchPoints = 0,
  userAgentData,
}) {
  const os = userAgentData?.platform || platform;
  const device = os + " " + userAgent;
  if (/Android/i.test(device)) return { id: "android", mobile: true };
  if (
    /iPhone|iPad|iPod|iOS/i.test(device) ||
    (/Mac/i.test(os) && maxTouchPoints > 1)
  ) {
    return { id: "ios", mobile: true };
  }
  if (/CrOS|Chrome OS/i.test(device)) return {};
  const id = /Mac/i.test(device)
    ? "mac"
    : /Windows|Win32|Win64/i.test(device)
      ? "windows"
      : /Linux/i.test(device)
        ? "linux"
        : null;
  if (!id) return {};

  let hints;
  try {
    hints = await userAgentData?.getHighEntropyValues?.([
      "architecture",
      "bitness",
    ]);
  } catch {
    // Browser privacy settings may withhold the architecture.
  }
  if (hints?.architecture) {
    if (hints.bitness === "64" && hints.architecture === "x86")
      return { id, build: id + "-x64" };
    if (id === "mac" && hints.architecture === "arm" && hints.bitness === "64")
      return { id, build: "mac-arm64" };
  } else if (
    id !== "mac" &&
    !/arm|aarch/i.test(device) &&
    /x86_64|x64|amd64|Win64/i.test(device)
  ) {
    return { id, build: id + "-x64" };
  }
  return { id };
}

async function showDownload() {
  const { id, build, mobile } = await platform(navigator);
  if (!id) return;
  if (id === "windows") {
    for (const code of document.querySelectorAll(".install code, .terminal code"))
      code.textContent = code.textContent.replace("python3 ", "py -3 ");
    document.querySelector(".install summary").textContent = "Command Prompt";
  }
  const os = {
    mac: "Mac",
    windows: "Windows",
    linux: "Linux",
    android: "Android",
    ios: "iOS",
  }[id];
  const mark = id === "mac" || id === "ios" ? "apple" : id;
  const button = document.querySelector(".primary-download");
  const choice =
    build && document.querySelector('[data-build="' + build + '"]');
  const image = new Image(24, 24);
  image.src = "marks/" + mark + ".svg";
  image.alt = "";
  button.prepend(image);
  if (choice) {
    button.href = choice.href;
    button.title =
      "Download Pipshift for " +
      os +
      " · " +
      choice.querySelector("small").textContent;
  } else if (mobile) {
    button.querySelector("span").textContent = "Coming soon";
    button.href = "#mobile";
    button.title = "Pipshift for " + os + " is coming soon";
  } else {
    button.title = "Choose a download for " + os;
  }
  button.setAttribute("aria-label", button.title);
}
if (typeof document !== "undefined") showDownload();
