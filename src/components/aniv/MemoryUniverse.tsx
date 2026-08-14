import { useRef } from "react";
import { useCinema, reducedMotion, revealText } from "@/lib/anim";
import { CHAPTERS, memoriesOf } from "@/data/memories";

const chapters = CHAPTERS.filter((c) => c.id !== "beginning" && c.id !== "hard-days");

/** Page 5 — the memory universe, organised into chapters with layered parallax. */
export function MemoryUniverse() {
  const root = useRef<HTMLElement>(null);

  useCinema(root, (g, el) => {
    el.querySelectorAll<HTMLElement>("[data-reveal]").forEach((n) => revealText(g, n));
    if (reducedMotion()) return;

    g.utils.toArray<HTMLElement>("[data-mem]", el).forEach((card, i) => {
      g.fromTo(
        card,
        { opacity: 0, y: 90, scale: 0.92, filter: "blur(16px)" },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          filter: "blur(0px)",
          duration: 1.4,
          ease: "power3.out",
          scrollTrigger: { trigger: card, start: "top 88%" },
        },
      );
      g.to(card, {
        yPercent: i % 2 ? -14 : -26,
        ease: "none",
        scrollTrigger: { trigger: card, start: "top bottom", end: "bottom top", scrub: 1 },
      });
    });
  });

  return (
    <section ref={root} className="relative px-5 py-32 sm:px-10">
      <header className="mx-auto mb-24 max-w-3xl text-center">
        <p className="eyebrow">The memory universe</p>
        <h2 data-reveal className="display mt-5 text-4xl sm:text-6xl">
          A year, in fragments.
        </h2>
      </header>

      <div className="mx-auto flex max-w-6xl flex-col gap-32">
        {chapters.map((chapter, ci) => (
          <div key={chapter.id} className="relative">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-16 left-1/2 h-[40vmin] w-[40vmin] -translate-x-1/2 rounded-full opacity-40"
              style={{
                background:
                  ci % 2
                    ? "radial-gradient(circle, oklch(0.55 0.19 18 / 0.2), transparent 70%)"
                    : "radial-gradient(circle, oklch(0.6 0.09 280 / 0.22), transparent 70%)",
                filter: "blur(20px)",
              }}
            />
            <div className="relative mb-10 flex items-baseline gap-4">
              <span className="eyebrow">{String(ci + 1).padStart(2, "0")}</span>
              <h3 data-reveal className="display text-3xl tracking-wide sm:text-5xl">
                {chapter.title}
              </h3>
            </div>
            <p className="script mb-10 text-xl text-muted-foreground">{chapter.line}</p>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-8">
              {memoriesOf(chapter.id).map((m, i) => (
                <figure
                  key={m.id}
                  data-mem
                  className={`relative ${i === 1 ? "sm:mt-16" : ""} ${i === 4 ? "sm:-mt-10" : ""}`}
                >
                  <div className="relative overflow-hidden rounded-sm">
                    <img
                      src={m.src}
                      alt={m.alt}
                      loading="lazy"
                      className="aspect-[4/5] w-full object-cover transition-transform duration-[1200ms] ease-out hover:scale-105"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(160deg, oklch(1 0 0 / 0.06), transparent 40%, oklch(0.02 0 0 / 0.5))",
                      }}
                    />
                  </div>
                  {m.caption && (
                    <figcaption className="mt-3 font-sans text-[10px] tracking-[0.25em] text-muted-foreground uppercase">
                      {m.caption}
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
