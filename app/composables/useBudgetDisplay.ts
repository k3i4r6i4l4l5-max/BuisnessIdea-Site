import type { Proposal } from "~/types/models";
// Only the rendered values are interpolated. The store and validation always see the current proposal.
export function useBudgetDisplay(p: Proposal, budget: number) {
  const target = computed(() => ({ fees: fees(p), media: Number(p.media) }));
  const shown = shallowRef(target.value);
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  let frame = 0;
  function snap() {
    cancelAnimationFrame(frame);
    shown.value = target.value;
  }
  reduced.addEventListener("change", snap);
  onBeforeUnmount(() => {
    cancelAnimationFrame(frame);
    reduced.removeEventListener("change", snap);
  });
  watch(target, (to) => {
    cancelAnimationFrame(frame);
    if (reduced.matches) return snap();
    const from = shown.value,
      start = performance.now();
    const duration =
      parseFloat(
        getComputedStyle(document.documentElement).getPropertyValue(
          "--af-update",
        ),
      ) || 200;
    function tick(now: number) {
      const t = Math.max(0, (now - start) / duration);
      if (t >= 1) {
        shown.value = to;
        return;
      }
      const blend = (a: number, b: number) =>
        Math.round(b + (a - b) * (1 - t) ** 3);
      shown.value = {
        fees: blend(from.fees, to.fees),
        media: blend(from.media, to.media),
      };
      frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
  });
  return computed(() => {
    const { fees, media } = shown.value;
    const total = roundMoney(fees + media),
      scale = Math.max(total, budget);
    return {
      fees,
      media,
      total,
      balance: roundMoney(budget - total),
      used: total / scale,
      agency: fees / scale,
    };
  });
}
