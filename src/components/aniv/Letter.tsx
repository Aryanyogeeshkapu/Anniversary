import { useRef, useState } from "react";
import { ensureGsap, reducedMotion } from "@/lib/anim";

/**
 * ─────────────────────────────────────────────
 *  EDIT THE LETTER HERE — this is your message.
 * ─────────────────────────────────────────────
 */
const LETTER_PARAGRAPHS = [
  "Yashasvi,",
  "I don't know how to fit a year into a page. So I'll just say the parts I think about the most.",
  "You stayed when it would have been easier not to. You stayed through the nights you got caught, through the silence after, through everything that made this harder than it had to be.",
  "I noticed. I still notice. Every single time.",
  "Thank you for one year of choosing me back.",
];

export function Letter() {
  const root = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);

  const openLetter = () => {
    setOpen(true);
    const el = root.current;
    if (!el || reducedMotion()) return;
    const g = ensureGsap();
    const q = g.utils.selector(el);
    g.timeline({ defaults: { ease: "power3.out" } })
      .to(q("[data-flap]"), { rotateX: -170, duration: 1.1 })
      .fromTo(q("[data-paper]"), { yPercent: 28, opacity: 0, scale: 0.94 }, { yPercent: 0, opacity: 1, scale: 1, duration: 1.3 }, "-=0.5")
      .fromTo(q("[data-para]"), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 1, stagger: 0.28 }, "-=0.6");
  };

  return (
    <section className="relative flex min-h-[100svh] items-center justify-center px-6 py-32">
      <div ref={root} className="w-full max-w-2xl text-center" style={{ perspective: "1400px" }}>
        {!open && (
          <>
            <p className="script mb-10 text-3xl text-muted-foreground sm:text-4xl">
              I kept this part for you.
            </p>
            <div className="relative mx-auto h-48 w-72 sm:h-56 sm:w-96" style={{ transformStyle: "preserve-3d" }}>
              <div className="absolute inset-0 rounded-sm border border-border bg-card shadow-2xl" />
              <div
                data-flap
                className="absolute inset-x-0 top-0 h-1/2 origin-top rounded-t-sm border border-border bg-secondary"
                style={{
                  clipPath: "polygon(0 0, 100% 0, 50% 100%)",
                  transformStyle: "preserve-3d",
                  backfaceVisibility: "hidden",
                }}
              />
              <span
                aria-hidden="true"
                className="absolute top-1/2 left-1/2 h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary"
                style={{ boxShadow: "var(--glow-rose)" }}
              />
            </div>
            <button
              onClick={openLetter}
              className="mt-12 rounded-full border border-gold/60 px-10 py-3 font-sans text-xs tracking-[0.35em] text-gold uppercase transition-all duration-500 hover:bg-gold/10"
            >
              Open
            </button>
          </>
        )}

        {open && (
          <article
            data-paper
            className="mx-auto max-w-xl rounded-sm px-8 py-14 text-left sm:px-14"
            style={{
              background: "linear-gradient(160deg, oklch(0.95 0.02 90), oklch(0.88 0.03 80))",
              color: "oklch(0.22 0.03 40)",
              boxShadow: "0 40px 100px -30px oklch(0 0 0 / 0.8)",
            }}
          >
            {LETTER_PARAGRAPHS.map((p, i) => (
              <p
                key={i}
                data-para
                className={i === 0 ? "script mb-8 text-3xl" : "mb-6 font-sans text-[15px] leading-relaxed"}
              >
                {p}
              </p>
            ))}
            <p data-para className="script mt-10 text-right text-3xl">
              — Aryan
            </p>
          </article>
        )}
      </div>
    </section>
  );
}
