import { useRef } from "react";
import { useCinema, reducedMotion, revealText } from "@/lib/anim";
import { media, memoriesOf } from "@/data/memories";

const nightMemories = memoriesOf("late-nights").slice(0, 3);

/** Page 7 — the night chapter, four parallax depth layers. */
export function NightChapter() {
  const root = useRef<HTMLElement>(null);

  useCinema(root, (g, el) => {
    const q = g.utils.selector(el);
    el.querySelectorAll<HTMLElement>("[data-reveal]").forEach((n) => revealText(g, n));
    if (reducedMotion()) return;

    const st = { trigger: el, start: "top bottom", end: "bottom top", scrub: 1 } as const;

    g.to(q("[data-moon]"), { yPercent: -40, xPercent: 12, ease: "none", scrollTrigger: st });
    g.to(q("[data-stars]"), { yPercent: -12, ease: "none", scrollTrigger: st });
    g.utils.toArray<HTMLElement>("[data-float]", el).forEach((n, i) => {
      g.to(n, { yPercent: -50 - i * 18, rotate: i % 2 ? 4 : -4, ease: "none", scrollTrigger: st });
      g.fromTo(
        n,
        { opacity: 0, filter: "blur(14px)" },
        {
          opacity: 1,
          filter: "blur(0px)",
          duration: 1.6,
          scrollTrigger: { trigger: n, start: "top 90%" },
        },
      );
    });
  });

  return (
    <section
      ref={root}
      className="relative min-h-[140svh] overflow-hidden px-6 py-40"
      style={{
        background:
          "linear-gradient(180deg, oklch(0.05 0.02 280), oklch(0.09 0.05 265) 50%, oklch(0.05 0.02 280))",
      }}
    >
      <div data-stars aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-60">
        {Array.from({ length: 26 }).map((_, i) => (
          <span
            key={i}
            className="absolute h-px w-px rounded-full bg-moon"
            style={{
              top: `${(i * 37) % 100}%`,
              left: `${(i * 61) % 100}%`,
              boxShadow: "0 0 6px var(--moon)",
              opacity: 0.4 + ((i % 5) / 10),
            }}
          />
        ))}
      </div>

      <img
        data-moon
        src={media.moon}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="pointer-events-none absolute top-[12%] left-[8%] w-[55vmin] mix-blend-screen opacity-80"
      />

      <div className="relative z-10 mx-auto flex max-w-5xl flex-col gap-[18vh]">
        <p data-reveal className="display max-w-md text-3xl sm:text-5xl">
          Some memories belong to daylight.
        </p>
        <p data-reveal className="display ml-auto max-w-md text-right text-3xl sm:text-5xl">
          Some belong to the night.
        </p>
        <p data-reveal className="script mx-auto text-4xl text-gold sm:text-6xl">
          Some only belong to us.
        </p>
      </div>

      <div className="pointer-events-none relative z-[5] mx-auto mt-[-20vh] flex max-w-5xl justify-between">
        {nightMemories.map((m, i) => (
          <img
            key={m.id}
            data-float
            src={m.src}
            alt={m.alt}
            loading="lazy"
            className="w-[26vw] max-w-[220px] rounded-sm object-cover opacity-0 shadow-2xl sm:w-[16vw]"
            style={{ marginTop: `${i * 8}vh` }}
          />
        ))}
      </div>
    </section>
  );
}
