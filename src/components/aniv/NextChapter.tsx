import { useRef } from "react";
import { useCinema, reducedMotion, revealText } from "@/lib/anim";
import { media } from "@/data/memories";

/** Page 17 — darkness turns into sunrise. */
export function NextChapter() {
  const root = useRef<HTMLElement>(null);

  useCinema(root, (g, el) => {
    el.querySelectorAll<HTMLElement>("[data-reveal]").forEach((n) => revealText(g, n));
    if (reducedMotion()) return;
    const q = g.utils.selector(el);

    g.fromTo(
      q("[data-dawn]"),
      { opacity: 0, scale: 1.15 },
      {
        opacity: 0.55,
        scale: 1,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top bottom", end: "center center", scrub: 1 },
      },
    );
    g.fromTo(
      q("[data-inf2]"),
      { strokeDashoffset: 1200 },
      {
        strokeDashoffset: 0,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top 60%", end: "bottom bottom", scrub: 0.8 },
      },
    );
  });

  return (
    <section ref={root} className="relative flex min-h-[110svh] items-center overflow-hidden px-6 py-32">
      <img
        data-dawn
        src={media.sunrise}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: "linear-gradient(180deg, oklch(0.05 0.01 280 / 0.85), oklch(0.05 0.01 280 / 0.5))" }}
      />

      <div className="relative z-10 mx-auto max-w-3xl text-center">
        <h2 data-reveal className="display text-5xl tracking-[0.12em] sm:text-7xl">
          CHAPTER TWO
        </h2>
        <p data-reveal className="mt-8 font-sans text-sm tracking-[0.25em] text-muted-foreground uppercase">
          365 days behind us. A lot more ahead.
        </p>

        <svg viewBox="0 0 200 100" aria-hidden="true" className="mx-auto mt-14 w-64 sm:w-96">
          <path
            data-inf2
            d="M100 50 C 100 12, 160 12, 160 50 S 100 88, 100 50 C 100 12, 40 12, 40 50 S 100 88, 100 50"
            fill="none"
            stroke="oklch(0.82 0.11 82)"
            strokeWidth="0.5"
            strokeDasharray="1200"
          />
        </svg>

        <p data-reveal className="display mt-14 text-2xl tracking-[0.3em] sm:text-3xl">
          ARYAN × YASHASVI
        </p>
        <p className="eyebrow mt-5 text-gold">15.08.2026</p>
      </div>
    </section>
  );
}
