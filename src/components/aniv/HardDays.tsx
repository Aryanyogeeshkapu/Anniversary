import { useRef } from "react";
import { useCinema, reducedMotion } from "@/lib/anim";

const quietLines = [
  "There were moments when things weren't easy.",
  "She got caught at home.",
  "Again.",
  "And again.",
];

/** Page 6 — the emotional core. */
export function HardDays() {
  const root = useRef<HTMLElement>(null);

  useCinema(root, (g, el) => {
    const q = g.utils.selector(el);

    g.utils.toArray<HTMLElement>("[data-quiet]", el).forEach((line) => {
      g.fromTo(
        line,
        { opacity: 0, y: 22, filter: "blur(12px)" },
        {
          opacity: 0.85,
          y: 0,
          filter: "blur(0px)",
          duration: reducedMotion() ? 0.01 : 2,
          ease: "power2.out",
          scrollTrigger: { trigger: line, start: "top 78%" },
        },
      );
    });

    if (reducedMotion()) {
      g.set(q("[data-stay], [data-after]"), { opacity: 1, scale: 1, filter: "blur(0px)" });
      return;
    }

    const tl = g.timeline({
      scrollTrigger: { trigger: q("[data-stay-wrap]"), start: "top 70%", end: "bottom 40%", scrub: 1 },
    });
    tl.fromTo(
      q("[data-halo]"),
      { opacity: 0, scale: 0.6 },
      { opacity: 1, scale: 1, duration: 1.2, ease: "power2.out" },
    )
      .fromTo(
        q("[data-stay]"),
        { opacity: 0, scale: 0.9, filter: "blur(20px)" },
        { opacity: 1, scale: 1, filter: "blur(0px)", duration: 1.6, ease: "power3.out" },
        0.2,
      )
      .fromTo(
        q("[data-inf]"),
        { strokeDashoffset: 620, opacity: 0 },
        { strokeDashoffset: 0, opacity: 1, duration: 2, ease: "none" },
        0.4,
      );

    g.utils.toArray<HTMLElement>("[data-after]", el).forEach((line) => {
      g.fromTo(
        line,
        { opacity: 0, y: 26 },
        {
          opacity: 1,
          y: 0,
          duration: 1.6,
          ease: "power2.out",
          scrollTrigger: { trigger: line, start: "top 82%" },
        },
      );
    });
  });

  return (
    <section id="hard-days" ref={root} className="relative bg-ink/60 px-6 py-40">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 left-1/2 h-16 w-16 -translate-x-1/2 rounded-full bg-moon/70 blur-xl"
        style={{ animation: "breathe 6s ease-in-out infinite" }}
      />

      <div className="mx-auto flex max-w-3xl flex-col gap-[22vh] pt-[22vh] text-center">
        {quietLines.map((line, i) => (
          <p
            key={line}
            data-quiet
            className={`display opacity-0 ${
              i === 0 ? "text-2xl sm:text-3xl" : "text-3xl sm:text-5xl"
            } ${i > 1 ? "text-muted-foreground" : ""}`}
          >
            {line}
          </p>
        ))}

        <div data-stay-wrap className="relative flex min-h-[70vh] items-center justify-center">
          <div
            data-halo
            aria-hidden="true"
            className="pointer-events-none absolute h-[70vmin] w-[70vmin] rounded-full opacity-0"
            style={{
              background:
                "radial-gradient(circle, oklch(0.82 0.11 82 / 0.22), oklch(0.55 0.19 18 / 0.12) 40%, transparent 70%)",
              filter: "blur(20px)",
            }}
          />
          <svg
            aria-hidden="true"
            viewBox="0 0 200 100"
            className="pointer-events-none absolute w-[80vmin] opacity-70"
          >
            <path
              data-inf
              d="M100 50 C 100 20, 145 20, 145 50 S 100 80, 100 50 C 100 20, 55 20, 55 50 S 100 80, 100 50"
              fill="none"
              stroke="oklch(0.82 0.11 82)"
              strokeWidth="0.5"
              strokeDasharray="620"
            />
          </svg>
          <h2
            data-stay
            className="display relative text-5xl leading-none text-glow opacity-0 sm:text-8xl"
          >
            But she still stayed.
          </h2>
        </div>

        <div className="flex flex-col gap-8">
          <p data-after className="display text-2xl opacity-0 sm:text-4xl">
            Maybe that&apos;s what one year really means.
          </p>
          <p data-after className="font-sans text-sm tracking-[0.2em] text-muted-foreground opacity-0 uppercase">
            Not that everything was easy.
          </p>
          <p data-after className="script text-3xl text-primary opacity-0 sm:text-5xl">
            But that we kept choosing each other.
          </p>
        </div>
      </div>
    </section>
  );
}
