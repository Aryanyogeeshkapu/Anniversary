import { useRef } from "react";
import { useCinema, reducedMotion } from "@/lib/anim";
import { media } from "@/data/memories";

/** Page 12 — a single rose, one petal, dissolving into memory particles. */
export function RoseTransition() {
  const root = useRef<HTMLElement>(null);

  useCinema(root, (g, el) => {
    if (reducedMotion()) return;
    const q = g.utils.selector(el);
    const st = { trigger: el, start: "top bottom", end: "bottom top", scrub: 1 } as const;

    g.fromTo(q("[data-rose]"), { scale: 1.1, opacity: 0.15 }, { scale: 1, opacity: 1, ease: "none", scrollTrigger: { ...st, end: "center center" } });
    g.to(q("[data-rose]"), {
      opacity: 0.15,
      scale: 1.25,
      filter: "blur(14px)",
      ease: "none",
      scrollTrigger: { trigger: el, start: "center center", end: "bottom top", scrub: 1 },
    });
    g.utils.toArray<HTMLElement>("[data-petal]", el).forEach((p, i) => {
      g.fromTo(
        p,
        { yPercent: -20, xPercent: 0, opacity: 0, rotate: 0 },
        {
          yPercent: 160 + i * 20,
          xPercent: (i % 2 ? 1 : -1) * (20 + i * 8),
          rotate: (i % 2 ? 1 : -1) * 220,
          opacity: 1,
          ease: "none",
          scrollTrigger: st,
        },
      );
    });
  });

  return (
    <section ref={root} className="relative flex min-h-[110svh] items-center justify-center overflow-hidden">
      <img
        data-rose
        src={media.rose}
        alt="A single rose in the dark"
        loading="lazy"
        className="max-h-[70svh] object-contain mix-blend-screen"
      />
      {Array.from({ length: 7 }).map((_, i) => (
        <span
          key={i}
          data-petal
          aria-hidden="true"
          className="pointer-events-none absolute h-2 w-3 rounded-[60%_40%_60%_40%] bg-primary/70 opacity-0"
          style={{ left: `${30 + i * 6}%`, top: "30%", filter: "blur(0.4px)" }}
        />
      ))}
      <p className="eyebrow absolute bottom-16">and then, the best of it</p>
    </section>
  );
}
