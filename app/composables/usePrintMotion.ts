export function usePrintMotion() {
  const root = ref<HTMLElement>();
  let dispose: (() => void) | undefined;
  let stopped = false;
  onBeforeUnmount(() => {
    stopped = true;
    dispose?.();
  });
  onMounted(async () => {
    const [{ gsap }, { ScrollTrigger }] = await Promise.all([
      import("gsap"),
      import("gsap/ScrollTrigger"),
    ]);
    const el = root.value;
    if (stopped || !el) return;
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    dispose = () => mm.revert();
    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const find = gsap.utils.selector(el);
        const style = getComputedStyle(el);
        const seconds = (key: string) =>
          parseFloat(style.getPropertyValue("--af-" + key)) / 1000;
        const duration = seconds("reveal");
        const ease = "power3.out";
        const hero = el.querySelector(".hero");
        if (hero) {
          gsap.to(find(".rotor"), {
            rotation: 55,
            ease: "none",
            scrollTrigger: {
              trigger: hero,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });
          gsap.to(find(".layer-1 .sheet-print"), {
            yPercent: -8,
            ease: "none",
            scrollTrigger: {
              trigger: hero,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });
        }
        for (const row of find(".process article")) {
          const tl = gsap.timeline({
            scrollTrigger: { trigger: row, start: "top 96%", once: true },
            defaults: { duration, ease },
          });
          tl.fromTo(row, { "--extent": 0 }, { "--extent": 1 })
            .from(row.querySelector("span"), { x: -18, opacity: 0 }, 0)
            .fromTo(
              row.querySelector("div"),
              { clipPath: "inset(0 0 100% 0)" },
              { clipPath: "inset(0 0 0% 0)" },
              0.06,
            );
        }
        for (const section of find(".portfolio,.final")) {
          gsap.fromTo(
            section,
            { clipPath: "inset(0 4% 0 4% round 28px)" },
            {
              clipPath: "inset(0 0% 0 0% round 0px)",
              ease: "none",
              scrollTrigger: {
                trigger: section,
                start: "top bottom",
                end: "top 70%",
                scrub: true,
              },
            },
          );
        }
        for (const block of find(".examples article")) {
          gsap.fromTo(
            block.querySelector("div"),
            { clipPath: "inset(0 100% 0 0)" },
            {
              clipPath: "inset(0 0% 0 0)",
              duration: seconds("hero"),
              ease,
              scrollTrigger: { trigger: block, start: "top 94%", once: true },
            },
          );
        }
        for (const heading of find(".section-top h2,.editorial h2")) {
          gsap.from(heading, {
            y: 14,
            opacity: 0,
            duration,
            ease,
            scrollTrigger: { trigger: heading, start: "top 98%", once: true },
          });
        }
        document.fonts.ready.then(() => {
          if (!stopped) ScrollTrigger.refresh();
        });
      },
      el,
    );
  });
  return root;
}
