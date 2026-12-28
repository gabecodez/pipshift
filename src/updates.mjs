// Only compare stable major.minor.patch tags. Never execute or navigate to
// any URL returned by the release API.
export const day = 86400000;
export const releases = "https://github.com/gabecodez/pipshift/releases/latest";
const endpoint =
  "https://api.github.com/repos/gabecodez/pipshift/releases/latest";
const key = "pipshift.updates.v1";
function parts(tag) {
  if (
    typeof tag !== "string" ||
    !/^v?(0|[1-9]\d{0,8})\.(0|[1-9]\d{0,8})\.(0|[1-9]\d{0,8})$/.test(tag)
  )
    throw Error("Invalid release");
  return tag.replace(/^v/, "").split(".").map(Number);
}
export function newer(tag, installed) {
  const a = parts(tag),
    b = parts(installed);
  const i = a.findIndex((v, i) => v !== b[i]);
  return i >= 0 && a[i] > b[i];
}
export async function fetchLatest() {
  const res = await fetch(endpoint, {
    credentials: "omit",
    cache: "no-store",
    referrerPolicy: "no-referrer",
    redirect: "error",
    signal: AbortSignal.timeout(9000),
  });
  if (!res.ok) throw Error("Release unavailable");
  const release = await res.json();
  if (release.draft || release.prerelease) throw Error("Unpublished");
  return release.tag_name;
}

export function updateChecks(
  installed,
  notify,
  latest = fetchLatest,
  now = Date.now,
) {
  let prefs = {},
    pending,
    next = 0,
    visible = "";
  try {
    prefs = JSON.parse(localStorage.getItem(key)) || {};
  } catch {}
  if (typeof prefs !== "object" || Array.isArray(prefs)) prefs = {};
  function save() {
    try {
      localStorage.setItem(key, JSON.stringify(prefs));
    } catch {}
  }
  const enabled = () => prefs.auto !== false;
  function show(tag) {
    visible = tag;
    notify(tag);
  }
  async function check(manual = false) {
    if (!manual && (!enabled() || now() < next)) return;
    next = now() + day;
    // Share a request when Settings opens during the startup check.
    const request = (pending ??= latest());
    try {
      const tag = await request;
      const version = newer(tag, installed) ? tag.replace(/^v/, "") : "";
      if (prefs.later === version && prefs.until > now())
        next = Math.min(next, prefs.until);
      if (
        manual ||
        (enabled() &&
          (!version ||
            (prefs.skip !== version &&
              !(prefs.later === version && prefs.until > now()))))
      )
        show(version);
      return version;
    } catch {
      if (manual) throw Error("Couldn’t reach GitHub. Try again later.");
    } finally {
      if (request === pending) pending = null;
    }
  }
  function dismiss(skip) {
    if (skip) prefs.skip = visible;
    else {
      prefs.later = visible;
      prefs.until = now() + day;
      next = prefs.until;
      if (prefs.skip === visible) delete prefs.skip;
    }
    save();
    show("");
  }
  return {
    check,
    enabled,
    dismiss,
    get available() {
      return visible;
    },
    setEnabled(value) {
      prefs.auto = value;
      save();
      if (!value) show("");
      else {
        next = 0;
        check();
      }
    },
  };
}

export function installUpdates({ version, mobile, append, action }) {
  const desktop =
    !mobile &&
    location.origin === "http://127.0.0.1:8765" &&
    navigator.userAgent.includes(" PipshiftDesktop/1");
  const pages = !mobile && ["https://gabecodez.github.io", "https://pipshift.tech"].includes(location.origin);
  const banner = append("div", "", document.body);
  banner.id = "releaseNotice";
  banner.hidden = true;
  banner.setAttribute("role", "status");
  const updates = updateChecks(version, (tag) => {
    banner.hidden = !tag;
    render(banner);
    const settings = document.getElementById("releaseActions");
    if (settings) render(settings);
  });
  function render(parent) {
    parent.replaceChildren();
    if (!updates.available) return;
    append("b", "Pipshift " + updates.available + " is available", parent);
    const mobileURL =
      "https://github.com/gabecodez/pipshift/actions/workflows/mobile.yml";
    append(
      "p",
      desktop
        ? "Pipshift will verify the download, install it and restart. Finish any active tasks first."
        : pages
          ? "Reload the web office to use the latest deployment. Reconnect any remote bridge afterward."
          : mobile
            ? "Open the mobile preview builds on GitHub."
            : "Download the new release from GitHub. Finish active tasks before replacing your copy.",
      parent,
    );
    const actions = append("div", "", parent);
    actions.className = "item-actions";
    if (pages)
      action(actions, "Update now", () => location.reload(), "primary");
    else {
      const link = append("a", "Update now", actions);
      link.href = desktop
        ? releases + "#install-" + updates.available
        : mobile
          ? mobileURL
          : releases;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }
    action(actions, "Remind me later", () => updates.dismiss(false));
    action(actions, "Skip this version", () => updates.dismiss(true));
  }
  function settings(parent) {
    const block = append("div", "", parent);
    block.className = "releaseSettings";
    const label = append("label", "", block);
    const toggle = append("input", "", label);
    toggle.type = "checkbox";
    toggle.checked = updates.enabled();
    label.append("Check for updates automatically");
    append(
      "small",
      "Pipshift " + version + " · Checks GitHub on startup and daily.",
      block,
    );
    const check = action(block, "Check for updates", async () => {
      check.disabled = true;
      status.textContent = "Checking…";
      try {
        status.textContent = (await updates.check(true))
          ? ""
          : "You’re up to date.";
      } catch (error) {
        status.textContent = error.message;
      } finally {
        check.disabled = false;
      }
    });
    const status = append("div", "", block);
    status.setAttribute("role", "status");
    toggle.onchange = () => {
      status.textContent = "";
      updates.setEnabled(toggle.checked);
    };
    const content = append("div", "", block);
    content.id = "releaseActions";
    render(content);
    return block;
  }
  const tick = () => {
    if (!document.hidden) updates.check();
  };
  setInterval(tick, 60000);
  document.addEventListener("visibilitychange", tick);
  tick();
  return settings;
}
