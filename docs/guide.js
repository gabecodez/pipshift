// Filter section links only, so deep links and native Find still work.
const search = document.querySelector("#search");
const topics = [...document.querySelectorAll(".topics a")].map((link) => {
  let node = document.getElementById(link.hash.slice(1));
  let text = "";
  do {
    text += " " + node.textContent;
    node = node.nextElementSibling;
  } while (node && !node.matches("h2,h3"));
  return { link, text: text.toLowerCase() };
});
search.hidden = false;
search.oninput = () => {
  const words = search.value.trim().toLowerCase().split(/\s+/);
  let count = 0;
  for (const { link, text } of topics) {
    link.hidden = !words.every((word) => text.includes(word));
    if (!link.hidden) count++;
  }
  document.querySelector("aside small").textContent = search.value
    ? count + (count === 1 ? " section" : " sections")
    : "";
};
