// Keep the repository link usable even if GitHub is offline or rate-limited.
async function showStars() {
  const repo = document.querySelector(".repo");
  try {
    const response = await fetch(
      "https://api.github.com/repos/gabecodez/pipshift",
      {
        credentials: "omit",
        referrerPolicy: "no-referrer",
      },
    );
    if (!response.ok) return;
    const { stargazers_count: total } = await response.json();
    if (!Number.isSafeInteger(total) || total < 0) return;
    const count =
      total < 10000
        ? total
        : new Intl.NumberFormat("en", { notation: "compact" }).format(total);
    repo.querySelector(".count").textContent = count;
    repo.querySelector(".stars").hidden = false;
    repo.setAttribute(
      "aria-label",
      `Pipshift on GitHub, ${total} ${total === 1 ? "star" : "stars"}`,
    );
    repo.title = repo.getAttribute("aria-label");
  } catch {
    // No count is more accurate than displaying zero for a failed request.
  }
}
showStars();
