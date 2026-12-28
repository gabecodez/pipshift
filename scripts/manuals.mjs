import { chromium } from "playwright";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { readFile, mkdir } from "node:fs/promises";
import { execFileSync } from "node:child_process";
import { books } from "./library.mjs";

const version = JSON.parse(await readFile("package.json")).version;
const site = "https://gabecodez.github.io/pipshift/";
const out = "docs/downloads";
await mkdir(out, {recursive:true});
const browser = await chromium.launch();
try {
  for (const [i, book] of books.entries()) {
    const page = await browser.newPage();
    await page.route(/^https?:/, request => request.abort());
    await page.emulateMedia({ media: "print", reducedMotion: "reduce" });
    await page.goto(pathToFileURL(resolve("docs", book.id + ".html")).href);
    await page.addStyleTag({path:"scripts/print.css"});
    const count = await page.evaluate(async ({book,i,site,version}) => {
      const num = n => String(n).padStart(2,"0");
      const mark = '<img src="logo.svg" alt="">';
      const parts = [];
      for (const child of document.querySelector("article").children) {
        if (child.matches("h2")) parts.push({id:child.id,name:child.textContent,html:""});
        if (!parts.length || child.matches('a[href="#top"]')) continue;
        for (const link of child.querySelectorAll("a[href]")) {
          link.href = new URL(link.getAttribute("href"), site).href;
        }
        parts.at(-1).html += child.outerHTML;
      }
      document.title = "Pipshift / " + book.title;
      document.body.style.setProperty("--accent", "var(--ps-" + book.color + ")");
      const art = {
        architecture: '<img src="office.png" alt="Pipshift as rendered by Three.js">',
        manual: '<img src="office.png" alt="The Pipshift demo office">',
        integrations: '<img src="pi-studio.png" alt="Pi"><pre>$ python3 bridge.py roster\n\n  lead   / Codex     working\n  links  / Pi        thinking</pre>',
        brand: ["kitty","winter","studio","royal"].map((name,n) =>
          `<div style="background:var(--ps-${["mint","lavender","gold","rose"][n]})"><img src="pi-${name}.png" alt="Pi in a different outfit"></div>`).join(""),
      };
      const cover = `<section class="leaf cover edition-${book.id}"><div class="window">
        <div class="bar"><img src="brand/lockup.svg" alt="Pipshift"><span>v${version} &nbsp; / &nbsp; ${num(i+1)}</span></div>
        <div class="eyebrow">PIPSHIFT &nbsp; / &nbsp; FIELD GUIDES</div>
        <h1>${book.title}</h1><p>${book.line}</p>
        <div class="art">${art[book.id]}</div>
      </div></section>`;
      function leaf(content,n,cls="") {
        return `<section class="leaf ${cls}">
          <div class="mast"><span>${mark} Pipshift</span><span>${book.title} &nbsp; / &nbsp; v${version}</span></div>
          <div class="copy">${content}</div>
          <div class="folio"><a href="${site}${book.id}.html">Read online</a>
          <a href="#contents">Contents</a><b>${num(n)} / ${num(parts.length+2)}</b></div>
        </section>`;
      }
      const toc = '<h2 id="contents">Contents</h2><div class="guide-id">Guide ' + num(i+1) +
        ' &nbsp; / &nbsp; ' + parts.length + ' chapters</div>' +
        parts.map((part,j) => `<a href="#${part.id}" class="chapter">${part.name}<span>${num(j+3)}</span></a>`).join("");
      document.body.innerHTML = cover + leaf(toc,2,"toc") + parts.map((p,j) => leaf(p.html,j+3)).join("");
      await Promise.all(Array.from(document.images,img => img.decode()));
      await document.fonts.ready;
      for (const sheet of document.querySelectorAll(".leaf:not(.cover)")) {
        const over = () => sheet.querySelector(".copy").getBoundingClientRect().bottom >
          sheet.querySelector(".folio").getBoundingClientRect().top - 12;
        if (over()) sheet.classList.add("tight");
        if (over()) sheet.classList.add("dense");
        if (over() || sheet.scrollWidth > sheet.clientWidth)
          throw Error("Page overflow in " + sheet.querySelector("h2").textContent);
      }
      if (document.querySelector(".cover p").getBoundingClientRect().bottom >=
          document.querySelector(".art").getBoundingClientRect().top) throw Error("Cover overflow");
      return parts.length + 2;
    },{book,i,site,version});
    const file = out + "/pipshift-" + book.id + ".pdf";
    await page.pdf({path:file,preferCSSPageSize:true,printBackground:true,tagged:true,outline:true});
    console.log(file, count, "pages expected");
    await page.close();
  }
} finally { await browser.close(); }
execFileSync("python3", ["scripts/kit.py"]);
