import type { ObjectDirective } from "vue";
export function useReveal(): ObjectDirective<HTMLElement> {
  let observer: IntersectionObserver | undefined;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  function stop() {
    observer?.disconnect();
  }
  reduced.addEventListener("change", stop);
  onBeforeUnmount(() => {
    stop();
    reduced.removeEventListener("change", stop);
  });
  return {
    mounted(group) {
      if (reduced.matches || !("IntersectionObserver" in window)) return;
      observer ??= new IntersectionObserver(
        (entries) => {
          let index = 0;
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            const el = entry.target as HTMLElement;
            observer?.unobserve(el);
            el.style.animationDelay =
              "calc(" + index++ + " * var(--af-stagger))";
            el.classList.add("af-reveal");
          }
        },
        { rootMargin: "0px 0px 20px" },
      );
      for (const child of group.children) {
        observer.observe(child);
      }
    },
  };
}
