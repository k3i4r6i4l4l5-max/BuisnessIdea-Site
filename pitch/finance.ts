import { model, slides } from "./config";
const copy = slides[4];
type Plan = { count: number; result: number; sales: number; name: string };
export function financeChart(
  plans: Plan[],
  num: (n: number) => string,
  rub: (n: number) => string,
) {
  const measures = [
    (p: Plan) => p.result,
    (p: Plan) => p.result - model.launch,
    (p: Plan) => p.sales,
  ];
  let mode = 0,
    selected = 1;
  const view = document.createElement("div");
  view.innerHTML = `<div class="measure">${copy.modes.map((label, i) => `<button data-mode="${i}">${label}</button>`).join("")}</div>
${plans.map((p, i) => `<button class="barrow appear" data-plan="${i}" title="${p.name}"><span>${p.count} заказов</span><span class="axis"><i></i></span><b data-val></b></button>`).join("")}`;
  const metrics = document.createElement("div");
  metrics.className = "metrics appear";
  metrics.setAttribute("aria-live", "polite");
  function render() {
    const values = plans.map(measures[mode]);
    const range = Math.max(1, ...values.map(Math.abs));
    view
      .querySelectorAll("button[data-mode]")
      .forEach((el, i) => el.setAttribute("aria-pressed", String(i === mode)));
    view.querySelectorAll(".barrow").forEach((el, i) => {
      const v = values[i];
      el.setAttribute("aria-pressed", String(i === selected));
      const bar = el.querySelector("i")!;
      bar.classList.toggle("negative", v < 0);
      bar.style.width = (Math.abs(v) / range) * (mode === 2 ? 98 : 49) + "%";
      const label = el.querySelector("b")!;
      label.dataset.val = String(v);
      label.textContent = mode === 2 ? num(v) + " ₽" : rub(v);
    });
    view.classList.toggle("sales", mode === 2);
    const p = plans[selected];
    const months =
      p.result > 0
        ? "≈ " + Math.ceil(model.launch / p.result) + " мес."
        : copy.noReturn;
    metrics.innerHTML = `<div>${p.name} · ${p.count} заказов<b class="${values[selected] < 0 ? "loss" : ""}">${mode === 2 ? num(p.sales) + " ₽" : rub(values[selected])}</b></div><div>${copy.payback}<b>${months}</b></div><div>${copy.fund}<b>${num(model.capital)} ₽</b></div>`;
  }
  view.querySelectorAll<HTMLButtonElement>("[data-mode]").forEach(
    (el, i) =>
      (el.onclick = () => {
        mode = i;
        render();
      }),
  );
  view.querySelectorAll<HTMLButtonElement>("[data-plan]").forEach(
    (el, i) =>
      (el.onclick = () => {
        selected = i;
        render();
      }),
  );
  render();
  return { view, metrics, render };
}
