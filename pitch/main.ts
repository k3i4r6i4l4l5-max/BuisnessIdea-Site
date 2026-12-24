import { financeChart } from "./finance";
import Reveal from "reveal.js";
import { gsap } from "gsap";
import { slides, model as m, images, links, author, group } from "./config";
import { presenter } from "./speaker";
declare const ASSETS: {
  logo: string;
  lightLogo: string;
  art: string;
  shots: string[];
  qr: string;
};
const { logo, lightLogo, art, shots, qr } = ASSETS;
const [a, b, c, d, e, f, g, h] = slides;
const num = (n: number) => n.toLocaleString("ru-RU").replaceAll("-", "−");
const rub = (n: number) => (n > 0 ? "+" : "") + num(n) + " ₽";
const margin = m.price - m.variable,
  threshold = Math.ceil(m.fixed / margin);
const plans = m.orders.map((count, i) => ({
  count,
  name: e.scenarios[i],
  sales: count * m.price,
  result: count * margin - m.fixed,
}));
const base = plans[1],
  months = Math.ceil(m.launch / base.result);
const vars: Record<string, string> = {
  margin: num(margin) + " ₽",
  fixed: num(m.fixed) + " ₽",
  threshold: num(threshold),
  base: num(base.count),
  profit: num(base.result) + " ₽",
  months: num(months),
};
const list = (items: readonly string[]) =>
  items.map((x) => '<li class="appear">' + x + "</li>").join("");
const table = (cols: readonly string[], rows: readonly (readonly string[])[]) =>
  `<table><thead><tr>${cols.map((x) => "<th>" + x + "</th>").join("")}</tr></thead><tbody>${rows.map((row) => '<tr class="appear">' + row.map((x) => "<td>" + x + "</td>").join("") + "</tr>").join("")}</tbody></table>`;
const demo = (label: string) =>
  `<a class="action" href="${links.verifiedMvp || links.mvp}" target="_blank" rel="noopener">${label} ↗</a>`;
const tabs = images
  .map(([title], i) => `<button data-shot="${i}">${title}</button>`)
  .join("");
const costs = [m.price, m.variable, margin, m.fixed, m.launch, m.capital];
const content = [
  `<div class="hero"><h1>${logo}</h1><h3>${a.title}</h3><p>${a.subtitle}</p><h2>${a.slogan}</h2></div>${art}<div class="intro appear"><strong>${a.audience}</strong><span>${a.problem}</span></div>`,
  `<div class="product"><div><p>${b.intro}</p><ol>${list(b.steps)}</ol>${demo(b.demo)}</div><div class="preview appear"><button data-gallery aria-label="Увеличить снимок"><img src="${shots[0]}" alt="${images[0][0]}"></button><div class="tabs">${tabs}</div></div></div>`,
  `<div class="proof"><div><strong>${c.size}</strong><p>${c.observation}</p><p class="appear">${c.signal}</p></div><div><h3>${c.ready}</h3><ul>${list(c.features)}</ul></div></div><div class="limit appear">${c.limit}</div>`,
  table(d.columns, d.rows) + `<p class="note">${d.caveat}</p>`,
  `<div class="finance"><div class="big"><strong data-val="${threshold}">${threshold}</strong><h3>${e.threshold}</h3></div><div class="chart"></div></div><p class="note">${e.foot}</p>`,
  `<div class="flow">${f.flow.map((x, i) => `<div class="appear"><b>0${i + 1}</b>${x}</div>`).join("")}</div><div class="ops"><div><h3>${f.channels}</h3><ul>${list(f.sources)}</ul></div><div><h3>${f.risk}</h3><p>${f.warning}</p></div><div><h3>${f.actions}</h3><ul>${list(f.controls)}</ul></div></div>`,
  `<div class="team"><div><h3>${g.team}</h3>${g.roles.map(([role, job]) => `<div class="role appear"><b>${role}</b>${job}</div>`).join("")}</div><div><h3>${g.next}</h3><ol>${list(g.steps)}</ol></div></div><div class="ask appear">${g.ask}</div>`,
  `<div class="reserve"><div>${table(
    h.cols,
    plans.map((p) => [
      p.name,
      "" + p.count,
      num(p.sales),
      rub(p.result),
      rub(p.result - m.launch),
    ]),
  )}<div class="costs">${[h.unit, h.expenses]
    .map(
      (title, i) =>
        `<div><h3>${title}</h3>${costs
          .slice(i * 3, i * 3 + 3)
          .map((v, j) => `<p>${h.costs[i * 3 + j]} <b>${num(v)} ₽</b></p>`)
          .join("")}</div>`,
    )
    .join(
      "",
    )}</div><p>${num(margin)} × ${base.count} − ${num(m.fixed)} = ${rub(base.result)} · ${num(m.launch)} / ${num(base.result)} ≈ ${months} мес.</p><p>${h.detail}</p></div><aside>${demo(h.open)}${links.github ? '<a target="_blank" rel="noopener" href="' + links.github + '">GitHub ↗</a>' : ""}${qr ? '<img class="qr" src="' + qr + '" alt="QR-код MVP">' : ""}<button data-gallery class="thumbs">${shots.map((src) => '<img alt="" src="' + src + '">').join("")}${h.gallery} ↗</button><p>${h.limit}</p></aside></div><div class="source">${h.proof}</div>`,
];
const $ = <T extends HTMLElement = HTMLElement>(s: string) =>
  document.querySelector<T>(s)!;
const root = $(".slides");
root.innerHTML = slides
  .map(
    (slide, i) =>
      `<section style="--x:${((i % 4) - 2) * 1680 + 40}px;--y:${(Math.floor(i / 4) - 1) * 980 + 40}px" class="s${i + 1} ${[2, 5, 7].includes(i) ? "light" : ""}"><article><header>${i ? ([2, 5, 7].includes(i) ? lightLogo : logo) : "<span>" + author + " &nbsp; / &nbsp; " + group + "</span>"}<span>${slide.label}</span></header>${i ? "<h2>" + slide.title + "</h2>" : ""}${content[i]}</article></section>`,
  )
  .join("");
const graph = financeChart(plans, num, rub);
$(".chart").append(graph.view);
$(".finance").after(graph.metrics);
function scaleOverview() {
  root.style.setProperty(
    "--mini",
    String(Math.min(innerWidth / 7000, innerHeight / 2500)),
  );
}
scaleOverview();
addEventListener("resize", scaleOverview);
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const deck = new Reveal({
  width: 1600,
  height: 900,
  margin: 0,
  minScale: 0.1,
  maxScale: 4,
  controls: false,
  progress: false,
  center: false,
  hash: true,
  hashOneBasedIndex: true,
  scrollActivationWidth: 0,
  transition: reduced.matches ? "none" : "fade",
  transitionSpeed: "fast",
  keyboard: false,
  viewDistance: 9,
});
let animation: gsap.Context | undefined;
function finish() {
  animation?.revert();
  animation = undefined;
  graph.render();
  root.querySelectorAll<HTMLElement>("[data-val]").forEach((el) => {
    if (el.tagName !== "B") el.textContent = num(Number(el.dataset.val));
  });
}
let speaker: ReturnType<typeof presenter> | undefined;
const icons = {
  home: ["К началу · Home", "M5 4v16M20 5l-10 7 10 7Z"],
  overview: ["Обзор · O", "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z"],
  notes: ["Докладчик · S", "M3 4h18v13H3zM12 17v4M8 21h8M7 9h10M7 12h6"],
  full: ["Во весь экран · F", "M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6"],
  prev: ["Назад", "M20 12H4m7-7-7 7 7 7"],
  next: ["Вперёд", "M4 12h16m-7-7 7 7-7 7"],
};
const button = (key: keyof typeof icons) =>
  `<button id="${key}" aria-label="${icons[key][0]}" title="${icons[key][0]}"><svg viewBox="0 0 24 24"><path d="${icons[key][1]}"/></svg></button>`;
$("nav").innerHTML =
  button("home") +
  button("overview") +
  button("notes") +
  button("full") +
  "<output></output>" +
  button("prev") +
  button("next");
const modal = $<HTMLDialogElement>("dialog");
let current = 0;
function select(i: number) {
  current = (i + shots.length) % shots.length;
  const img = $<HTMLImageElement>(".preview img");
  img.src = shots[current];
  img.alt = images[current][0];
  document
    .querySelectorAll<HTMLElement>("[data-shot]")
    .forEach((x) =>
      x.setAttribute(
        "aria-pressed",
        String(Number(x.dataset.shot) === current),
      ),
    );
  if (modal.open) {
    $("dialog img").setAttribute("src", img.src);
    $("dialog span").textContent = img.alt;
  }
  if (!reduced.matches)
    gsap.fromTo(
      modal.open ? $("dialog img") : img,
      { opacity: 0.55 },
      { opacity: 1, duration: 0.2, overwrite: true },
    );
}
modal.innerHTML =
  '<img alt="Экран MVP"><div><button>← Назад</button><span></span><button>Далее →</button><button>Закрыть ×</button></div>';
modal
  .querySelectorAll("button")
  .forEach(
    (el, i) =>
      (el.onclick = () =>
        i === 2 ? modal.close() : select(current + (i ? 1 : -1))),
  );
function gallery() {
  modal.showModal();
  select(current);
}
document
  .querySelectorAll<HTMLElement>("[data-shot]")
  .forEach((x) => (x.onclick = () => select(Number(x.dataset.shot))));
document
  .querySelectorAll<HTMLElement>("[data-gallery]")
  .forEach((x) => (x.onclick = gallery));
const offline =
  location.protocol === "file:" &&
  !links.verifiedMvp &&
  !links.mvp.startsWith("http");
document.querySelectorAll<HTMLAnchorElement>(".action").forEach((link) => {
  if (offline) {
    link.title = "Автономный показ по снимкам";
    link.onclick = (ev) => {
      ev.preventDefault();
      gallery();
    };
  }
});
function update() {
  const i = deck.getIndices().h,
    slide = deck.getCurrentSlide()!;
  document.body.classList.toggle("paper", slide.classList.contains("light"));
  $("output").textContent = "0" + (i + 1) + " / 08";
  $<HTMLButtonElement>("#prev").disabled = i === 0;
  $<HTMLButtonElement>("#next").disabled = i === 7;
  speaker?.update(i);
  finish();
  if (reduced.matches || deck.isOverview()) return;
  animation = gsap.context(() => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    tl.from(slide.querySelector(i ? "h2" : "h1"), {
      clipPath: "inset(0 0 100% 0)",
      y: 15,
      duration: 0.44,
    }).from(
      slide.querySelectorAll(".appear"),
      { opacity: 0, y: 14, duration: 0.32, stagger: 0.042 },
      0.09,
    );
    if (!i)
      tl.from(
        ".sheet-print",
        { opacity: 0, y: 32, duration: 0.48, stagger: 0.07 },
        0.04,
      );
    if (i === 4) {
      tl.from(".axis i", { scaleX: 0, duration: 0.58, stagger: 0.055 }, 0.12);
      slide.querySelectorAll<HTMLElement>("[data-val]").forEach((el) => {
        const v = { n: 0 },
          end = Number(el.dataset.val);
        tl.to(
          v,
          {
            n: end,
            duration: 0.72,
            onUpdate() {
              if (Number(el.dataset.val) !== end || el.closest(".sales"))
                return;
              el.textContent = (el.tagName === "B" ? rub : num)(
                Math.round(v.n),
              );
            },
          },
          0,
        );
      });
    }
  }, slide);
}
const actions: Record<string, () => void> = {
  home: () => {
    deck.toggleOverview(false);
    deck.slide(0);
  },
  prev: () => deck.prev(),
  next: () => deck.next(),
  overview: () => deck.toggleOverview(),
  full: () =>
    document.fullscreenElement
      ? document.exitFullscreen()
      : document.documentElement.requestFullscreen(),
  notes: () => {
    speaker = presenter(
      speaker,
      slides.map((s) => ({
        title: s.title,
        text: s.notes.replace(/\{(\w+)\}/g, (_, key) => vars[key]),
        cue: "cue" in s ? s.cue : "",
      })),
      deck.prev,
      deck.next,
    );
    speaker?.update(deck.getIndices().h);
  },
};
for (const [id, run] of Object.entries(actions))
  $("#" + id).onclick = () => {
    run();
    $("#" + id).blur();
  };
addEventListener("keydown", (ev) => {
  if (ev.ctrlKey || ev.altKey || ev.metaKey) return;
  if (modal.open) {
    if (ev.key.startsWith("Arrow"))
      select(
        current + (ev.key === "ArrowLeft" || ev.key === "ArrowUp" ? -1 : 1),
      );
    return;
  }
  if (ev.key === "Enter" && deck.isOverview()) {
    deck.toggleOverview(false);
    return;
  }
  if (ev.code === "Space" && ev.target instanceof HTMLButtonElement) return;
  const cmd: Record<string, () => void> = {
    ArrowRight: actions.next,
    ArrowDown: actions.next,
    Space: actions.next,
    ArrowLeft: actions.prev,
    ArrowUp: actions.prev,
    Home: actions.home,
    End: () => deck.slide(7),
    KeyS: actions.notes,
    KeyO: actions.overview,
    Escape: actions.overview,
    KeyF: actions.full,
    KeyG: gallery,
    KeyM: () => $(".action").click(),
  };
  if (cmd[ev.code]) {
    ev.preventDefault();
    cmd[ev.code]();
  }
});
deck.on("slidechanged", update);
deck.on("overviewshown", () => {
  finish();
  document.body.classList.add("overviewing");
});
deck.on("overviewhidden", () => {
  document.body.classList.remove("overviewing");
  update();
});
reduced.onchange = () => {
  deck.configure({ transition: reduced.matches ? "none" : "fade" });
  update();
};
deck.initialize().then(() => {
  select(0);
  update();
});
addEventListener("beforeprint", () => {
  finish();
  modal.close();
});
addEventListener("beforeprint", () => {
  const copy = document.createElement("main");
  copy.className = "hardcopy";
  for (const section of root.children) {
    const page = document.createElement("section");
    page.className = section.className;
    page.innerHTML = section
      .querySelector("article")!
      .outerHTML.replaceAll("print-area", "pdf-area");
    copy.append(page);
  }
  document.body.append(copy);
});
addEventListener("afterprint", () =>
  document.querySelector(".hardcopy")?.remove(),
);

