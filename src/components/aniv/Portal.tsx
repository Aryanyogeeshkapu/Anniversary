import { useRef, useState } from "react";
import { useCinema, reducedMotion, revealText } from "@/lib/anim";

export function Portal() {
  const root = useRef<HTMLElement>(null);
  const [count, setCount] = useState(0);

  useCinema(root, (g, el) => {
    const q = g.utils.selector(el);
    const obj = { v: 0 };

    g.to(obj, {
      v: 365,
      duration: 2.6,
      ease: "power2.out",
      onUpdate: () => setCount(Math.round(obj.v)),
      scrollTrigger: { trigger: el, start: "top 65%" },
    });

    if (!reducedMotion()) {
      g.fromTo(
        q("[data-stack]"),
        { opacity: 0, y: 40, filter: "blur(14px)" },
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 1.4,
          stagger: 0.22,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 70%" },
        },
      );
      g.to(q("[data-dawn]"), {
        opacity: 1,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top center", end: "bottom top", scrub: true },
      });
    }

    const range = el.querySelector<HTMLElement>("[data-range]");
    if (range) revealText(g, range);
  });

  return (
    <section
      ref={root}
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden px-6"
    >
      <div
        data-dawn
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0"
        style={{
          background:
            "radial-gradient(80% 60% at 50% 100%, oklch(0.3 0.09 300 / 0.55), transparent 70%)",
        }}
      />
      <div className="relative z-10 text-center">
        <p data-stack className="display text-[22vw] leading-[0.8] text-glow sm:text-[16vw]">
          {count}
        </p>
        <p data-stack className="display -mt-2 text-3xl tracking-[0.3em] sm:text-5xl">
          DAYS
        </p>
        <p data-stack className="eyebrow mt-8">
          Countless memories
        </p>
        <p data-stack className="display mt-2 text-xl tracking-[0.2em] text-primary sm:text-2xl">
          ONE STORY
        </p>
        <p data-range className="mt-12 font-sans text-xs tracking-[0.3em] text-muted-foreground">
          15 August 2025 → 15 August 2026
        </p>
      </div>
    </section>
  );
}
