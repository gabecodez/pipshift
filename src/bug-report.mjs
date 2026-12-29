// Only coarse device labels leave this function. Never include a raw user
// agent, office URL, session data, or the contents of other panels.
export function environment(version, mobile, { userAgent, maxTouchPoints }) {
  const client = mobile ? "Mobile" :
    / Pipshift(Desktop|Local)\//.test(userAgent) ? "Desktop" : "Web";
  const os = /Android/.test(userAgent) ? "Android" :
    /iPhone|iPad|iPod/.test(userAgent) || (/Macintosh/.test(userAgent) && maxTouchPoints > 1) ? "iOS" :
    /Windows/.test(userAgent) ? "Windows" :
    /Macintosh/.test(userAgent) ? "macOS" :
    /CrOS/.test(userAgent) ? "ChromeOS" :
    /Linux/.test(userAgent) ? "Linux" : "";
  return ["Pipshift " + version, client, os].filter(Boolean).join(" · ");
}

export function issueLink(title, details, device) {
  if (!title.trim() || !details.trim()) return null;
  const issue = new URL("https://github.com/gabecodez/pipshift/issues/new");
  issue.searchParams.set("title", "[Bug] " + title.trim());
  issue.searchParams.set("body", details.trim() + "\n\n### Environment\n" + device);
  return issue.href;
}

export function reportBug({ panel, section, append, action, version, mobile, back }) {
  panel("Report a bug");
  const device = environment(version, mobile, navigator);
  append("small", device);
  append("p", "GitHub issues are public. Leave out keys, private messages and project details.");
  const form = append("form", "");
  const title = append("input", "", append("label", "Short summary", form));
  title.maxLength = 110;
  title.required = true;
  const details = append("textarea", "", append("label", "What went wrong?", form));
  details.rows = 5;
  details.required = true;
  details.placeholder = "What did you do, what did you expect, and what happened instead?";
  const hint = append("small", "", form);
  hint.role = "status";
  const review = append("button", "Review on GitHub ↗", form);
  review.className = "row primary";
  action(section, "Back to settings", back, "row");
  function update() {
    const url = issueLink(title.value, details.value, device);
    const tooLong = url && url.length > 2000;
    hint.textContent = tooLong
      ? "Shorten the report to fit the link. You can add more details on GitHub."
      : "Review sends your draft to GitHub. Sign in there and select Create to publish it.";
    review.disabled = !url || tooLong;
    return url;
  }
  form.oninput = update;
  form.onsubmit = event => {
    event.preventDefault();
    const url = update();
    if (!review.disabled) window.open(url, "_blank", "noopener,noreferrer");
  };
  update();
  title.focus();
}
