import { useRef } from "react";
import { useCinema, reducedMotion, revealText } from "@/lib/anim";
import { memoriesOf } from "@/data/memories";

const orbiting = memoriesOf("us").slice(0, 4);

/** Page 11 — the infinity light path. */
export function InfinitySection() {
  const root = useRef<HTMLElement>(null);

  useCinema(root, (g, el) => {
    el.querySelectorAll<HTMLElement>("[data-reveal]").forEach((n) => revealText(g, n));
    if (reducedMotion()) return;
    const q = g.utils.selector(el);

    g.fromTo(
      q("[data-inf-path]"),
      { strokeDashoffset: 1200, opacity: 0.2 },
      {
        strokeDashoffset: 0,
        opacity: 1,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top 75%", end: "bottom 60%", scrub: 0.8 },
      },
    );
    g.to(q("[data-inf-glow]"), {
      opacity: 1,
      ease: "none",
      scrollTrigger: { trigger: el, start: "top 60%", end: "bottom 60%", scrub: true },
    });
    g.utils.toArray<HTMLElement>("[data-orbit]", el).forEach((n, i) => {
      g.fromTo(
        n,
        { opacity: 0, scale: 0.7 },
        {
          opacity: 1,
          scale: 1,
          duration: 1.2,
          delay: i * 0.12,
          scrollTrigger: { trigger: el, start: "top 60%" },
        },
      );
      g.to(n, {
        yPercent: i % 2 ? -30 : 30,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 1 },
      });
    });
  });

  return (
    <section ref={root} className="relative overflow-hidden px-6 py-40">
      <div className="relative mx-auto max-w-4xl">
        <div
          data-inf-glow
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0"
          style={{
            background: "radial-gradient(circle at 50% 50%, oklch(0.82 0.11 82 / 0.16), transparent 65%)",
            filter: "blur(30px)",
          }}
        />
        <svg viewBox="0 0 200 100" aria-hidden="true" className="mx-auto w-full max-w-3xl">
          <path
            data-inf-path
            d="M100 50 C 100 12, 160 12, 160 50 S 100 88, 100 50 C 100 12, 40 12, 40 50 S 100 88, 100 50"
            fill="none"
            stroke="oklch(0.82 0.11 82)"
            strokeWidth="0.45"
            strokeDasharray="1200"
          />
        </svg>

        <div className="pointer-events-none absolute inset-0 flex items-center justify-between">
          {orbiting.map((m, i) => (
            <img
              key={m.id}
              data-orbit
              src={m.src}
              alt={m.alt}
              loading="lazy"
              className="w-[18vw] max-w-[130px] rounded-sm object-cover opacity-0 shadow-xl"
              style={{ transform: `translateY(${(i % 2 ? 1 : -1) * 30}px)` }}
            />
          ))}
        </div>
      </div>

      <div className="mx-auto mt-28 max-w-3xl text-center">
        <p data-reveal className="display text-3xl sm:text-5xl">
          One year isn&apos;t the end of a story.
        </p>
        <p data-reveal className="display mt-6 text-3xl text-gold sm:text-5xl">
          It&apos;s proof that the story continued.
        </p>
        <p data-reveal className="script mt-8 text-3xl text-primary sm:text-4xl">
          And I want to keep writing it.
        </p>
      </div>
    </section>
  );
}
