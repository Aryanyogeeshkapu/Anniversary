import { useRef } from "react";
import { useCinema, reducedMotion, revealText } from "@/lib/anim";
import { FEATURED } from "@/data/memories";

const interludes: Record<number, string> = {
  4: "this smile",
  9: "this chaos",
  14: "this is us",
};

/** Page 13 — the highlight reel. */
export function Favorites() {
  const root = useRef<HTMLElement>(null);

  useCinema(root, (g, el) => {
    el.querySelectorAll<HTMLElement>("[data-reveal]").forEach((n) => revealText(g, n));
    if (reducedMotion()) return;

    g.utils.toArray<HTMLElement>("[data-fav]", el).forEach((n, i) => {
      g.fromTo(
        n,
        { opacity: 0, scale: 0.94, y: 60, filter: "blur(12px)" },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 1.3,
          ease: "power3.out",
          scrollTrigger: { trigger: n, start: "top 88%" },
        },
      );
      g.to(n, {
        yPercent: i % 3 === 0 ? -18 : i % 3 === 1 ? -8 : -26,
        ease: "none",
        scrollTrigger: { trigger: n, start: "top bottom", end: "bottom top", scrub: 1 },
      });
    });
  });

  return (
    <section ref={root} className="relative px-5 py-40 sm:px-10">
      <header className="mx-auto mb-24 max-w-3xl text-center">
        <p className="eyebrow">Our favourite memories</p>
        <h2 data-reveal className="display mt-5 text-4xl sm:text-6xl">
          The ones I keep going back to.
        </h2>
      </header>

      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6">
        {FEATURED.map((m, i) => (
          <div key={m.id} className={i % 7 === 0 ? "col-span-2 row-span-2" : ""}>
            <figure data-fav className="relative overflow-hidden rounded-sm">
              <img
                src={m.src}
                alt={m.alt}
                loading="lazy"
                className={`w-full object-cover ${i % 7 === 0 ? "aspect-square" : "aspect-[4/5]"}`}
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{ background: "linear-gradient(180deg, transparent 55%, oklch(0.02 0 0 / 0.6))" }}
              />
              {interludes[i] && (
                <figcaption className="script absolute bottom-4 left-4 text-2xl">
                  {interludes[i]}
                </figcaption>
              )}
            </figure>
          </div>
        ))}
      </div>
    </section>
  );
}
