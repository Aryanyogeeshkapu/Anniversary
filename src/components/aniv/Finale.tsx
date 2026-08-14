import { useRef } from "react";
import { useCinema, reducedMotion } from "@/lib/anim";

/** Final screen — everything becomes still. */
export function Finale() {
  const root = useRef<HTMLElement>(null);

  useCinema(root, (g, el) => {
    const q = g.utils.selector(el);
    if (reducedMotion()) {
      g.set(q("[data-final]"), { opacity: 1, y: 0 });
      return;
    }
    g.fromTo(
      q("[data-final]"),
      { opacity: 0, y: 24, filter: "blur(14px)" },
      {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        duration: 2,
        stagger: 0.5,
        ease: "power2.out",
        scrollTrigger: { trigger: el, start: "top 65%" },
      },
    );
  });

  return (
    <footer
      ref={root}
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden bg-ink px-6 text-center"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-[14%] h-10 w-10 rounded-full bg-moon/80 blur-md"
        style={{ animation: "breathe 8s ease-in-out infinite" }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[18%] h-3 w-3 rounded-full bg-primary"
        style={{ boxShadow: "var(--glow-rose)", animation: "breathe 4.5s ease-in-out infinite" }}
      />

      <h2 data-final className="display text-5xl tracking-[0.1em] text-glow opacity-0 sm:text-7xl">
        ONE YEAR.
      </h2>
      <p data-final className="display mt-8 text-2xl opacity-0 sm:text-4xl">
        Happy Anniversary, Yashasvi <span className="text-primary">❤</span>
      </p>
      <p data-final className="script mt-8 text-2xl text-muted-foreground opacity-0 sm:text-3xl">
        Forever sounds better when it&apos;s us.
      </p>
      <p data-final className="eyebrow mt-8 opacity-0">
        — Aryan
      </p>

      <p data-final className="mt-20 font-sans text-xs tracking-[0.3em] text-gold opacity-0">
        One year down. ♾ to go.
      </p>
      <span
        aria-hidden="true"
        className="mt-10 text-2xl text-muted-foreground/60"
        style={{ animation: "breathe 7s ease-in-out infinite" }}
      >
        ♾
      </span>
    </footer>
  );
}
