import { useRef } from "react";
import { useCinema, reducedMotion } from "@/lib/anim";
import { TIMELINE } from "@/data/memories";

/** Page 10 — the 365-day timeline with a filling light line. */
export function Timeline() {
  const root = useRef<HTMLElement>(null);

  useCinema(root, (g, el) => {
    if (reducedMotion()) return;
    const q = g.utils.selector(el);

    g.fromTo(
      q("[data-line-fill]"),
      { scaleY: 0 },
      {
        scaleY: 1,
        transformOrigin: "top center",
        ease: "none",
        scrollTrigger: { trigger: el, start: "top 60%", end: "bottom 80%", scrub: 0.6 },
      },
    );

    g.utils.toArray<HTMLElement>("[data-node]", el).forEach((node, i) => {
      g.fromTo(
        node,
        { opacity: 0, x: i % 2 ? 60 : -60, filter: "blur(10px)" },
        {
          opacity: 1,
          x: 0,
          filter: "blur(0px)",
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: { trigger: node, start: "top 85%" },
        },
      );
    });
  });

  return (
    <section id="us" ref={root} className="relative px-6 py-40">
      <header className="mb-28 text-center">
        <p className="eyebrow">The timeline</p>
        <h2 className="display mt-5 text-4xl sm:text-6xl">Day 01 → Day 365</h2>
      </header>

      <div className="relative mx-auto max-w-4xl">
        <div className="absolute top-0 left-4 h-full w-px bg-border sm:left-1/2">
          <div
            data-line-fill
            className="h-full w-px"
            style={{
              background: "linear-gradient(180deg, var(--gold), oklch(0.55 0.19 18))",
              boxShadow: "0 0 14px var(--gold)",
            }}
          />
        </div>

        <ol className="flex flex-col gap-24">
          {TIMELINE.map((t, i) => (
            <li
              key={t.day}
              data-node
              className={`relative pl-12 opacity-0 sm:w-1/2 sm:pl-0 ${
                i % 2 ? "sm:ml-auto sm:pl-14" : "sm:pr-14 sm:text-right"
              }`}
            >
              <span
                aria-hidden="true"
                className={`absolute top-2 left-[13px] h-2 w-2 rounded-full bg-gold sm:left-auto ${
                  i % 2 ? "sm:-left-1" : "sm:-right-1"
                }`}
                style={{ boxShadow: "0 0 16px var(--gold)" }}
              />
              <p className="eyebrow text-gold">{t.day}</p>
              <h3 className="display mt-3 text-2xl sm:text-4xl">{t.title}</h3>
              <p className="mt-3 font-sans text-sm text-muted-foreground">{t.text}</p>
              <img
                src={t.src}
                alt={`${t.day} — ${t.title}`}
                loading="lazy"
                className="mt-6 aspect-[16/10] w-full rounded-sm object-cover opacity-80"
              />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
