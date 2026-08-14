import { useRef } from "react";
import { useCinema, revealText, reducedMotion } from "@/lib/anim";

const fragments = [
  "you up?",
  "just one more hour",
  "don't go yet",
  "call me",
  "i was thinking about you",
  "goodnight ♡",
];

export function HowItStarted() {
  const root = useRef<HTMLElement>(null);

  useCinema(root, (g, el) => {
    const q = g.utils.selector(el);
    el.querySelectorAll<HTMLElement>("[data-reveal]").forEach((n) => revealText(g, n));

    if (reducedMotion()) return;

    g.fromTo(
      q("[data-frag]"),
      { opacity: 0, y: 30, filter: "blur(10px)" },
      {
        opacity: 0.55,
        y: 0,
        filter: "blur(2px)",
        duration: 1.6,
        stagger: 0.18,
        scrollTrigger: { trigger: el, start: "top 70%" },
      },
    );

    g.to(q("[data-frag]"), {
      yPercent: (i) => -20 - i * 12,
      ease: "none",
      scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 1 },
    });

    g.fromTo(
      q("[data-linepath]"),
      { strokeDashoffset: 800 },
      {
        strokeDashoffset: 0,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top 80%", end: "center center", scrub: 0.8 },
      },
    );
  });

  return (
    <section
      id="story"
      ref={root}
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden px-6 py-32"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 400 400"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[80vmin] w-[80vmin] -translate-x-1/2 -translate-y-1/2 opacity-30"
      >
        <path
          data-linepath
          d="M40 360 C 140 300, 120 160, 200 120 S 300 60, 360 40"
          fill="none"
          stroke="oklch(0.82 0.11 82)"
          strokeWidth="0.6"
          strokeDasharray="800"
        />
        <circle cx="40" cy="360" r="2" fill="oklch(0.82 0.11 82)" />
        <circle cx="360" cy="40" r="2" fill="oklch(0.55 0.19 18)" />
      </svg>

      <div className="relative z-10 mx-auto max-w-3xl">
        <h2 data-reveal className="display text-4xl leading-tight sm:text-6xl">
          It started with a screen.
        </h2>
        <p data-reveal className="mt-6 font-sans text-sm tracking-[0.2em] text-muted-foreground uppercase">
          Just an Instagram connection.
        </p>

        <div className="my-20 flex flex-wrap gap-4 sm:gap-6">
          {fragments.map((f) => (
            <span
              key={f}
              data-frag
              className="glass rounded-full px-5 py-3 font-sans text-xs text-foreground/80 opacity-0 sm:text-sm"
            >
              {f}
            </span>
          ))}
        </div>

        <p data-reveal className="display max-w-2xl text-2xl leading-snug sm:text-4xl">
          Somewhere between messages, conversations, and late nights…
        </p>
        <p data-reveal className="script mt-6 text-3xl text-primary sm:text-5xl">
          something real started.
        </p>
      </div>
    </section>
  );
}
