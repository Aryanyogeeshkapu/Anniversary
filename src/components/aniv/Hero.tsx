import { useRef, useState } from "react";
import { useCinema, reducedMotion } from "@/lib/anim";

export function Hero({ started }: { started: boolean }) {
  const root = useRef<HTMLElement>(null);
  const [date, setDate] = useState("15.08.2025");

  useCinema(
    root,
    (g, el) => {
      if (!started) return;
      const q = g.utils.selector(el);
      const tl = g.timeline({ defaults: { ease: "power3.out" } });

      if (reducedMotion()) {
        g.set(q("[data-hero]"), { opacity: 1, y: 0, filter: "blur(0px)" });
        setDate("15.08.2026");
        return;
      }

      tl.to(q("[data-glow]"), { opacity: 1, duration: 2.4 })
        .fromTo(
          q("[data-name='a']"),
          { opacity: 0, filter: "blur(24px)", letterSpacing: "0.6em", y: 20 },
          { opacity: 1, filter: "blur(0px)", letterSpacing: "0.28em", y: 0, duration: 2 },
          0.6,
        )
        .fromTo(q("[data-cross]"), { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 1.2 }, "+=0.4")
        .fromTo(
          q("[data-name='y']"),
          { opacity: 0, filter: "blur(24px)", letterSpacing: "0.6em", y: 20 },
          { opacity: 1, filter: "blur(0px)", letterSpacing: "0.28em", y: 0, duration: 2 },
          "+=0.3",
        )
        .fromTo(q("[data-date]"), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 1.4 }, "+=0.6")
        .call(() => setDate("15.08.2026"), undefined, "+=1.2")
        .fromTo(q("[data-date]"), { filter: "blur(10px)" }, { filter: "blur(0px)", duration: 1 })
        .fromTo(q("[data-line1]"), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 1.4 }, "+=0.5")
        .fromTo(q("[data-line2]"), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 1.6 }, "+=0.9")
        .fromTo(q("[data-scroll]"), { opacity: 0 }, { opacity: 1, duration: 1.4 }, "+=0.6");

      // Portal opening on scroll
      g.to(q("[data-portal]"), {
        scale: 1.9,
        opacity: 0,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: 0.6 },
      });
      g.to(q("[data-hero-content]"), {
        yPercent: -18,
        opacity: 0,
        filter: "blur(12px)",
        ease: "none",
        scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: 0.6 },
      });
    },
    [started],
  );

  return (
    <section
      id="begin"
      ref={root}
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden px-6"
    >
      <div
        data-glow
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[70vmin] w-[70vmin] -translate-x-1/2 -translate-y-1/2 opacity-0"
        style={{
          background:
            "radial-gradient(circle, oklch(0.55 0.19 18 / 0.22), transparent 65%)",
          filter: "blur(30px)",
        }}
      />
      <div
        data-portal
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: "radial-gradient(circle at 50% 50%, transparent 22%, oklch(0.02 0 0) 62%)",
        }}
      />

      <div data-hero-content className="relative z-10 text-center">
        <h1 className="display flex flex-col items-center gap-2 leading-none">
          <span
            data-hero
            data-name="a"
            className="text-4xl tracking-[0.28em] opacity-0 sm:text-6xl lg:text-7xl"
          >
            ARYAN
          </span>
          <span data-hero data-cross className="text-primary text-2xl opacity-0 sm:text-3xl">
            ×
          </span>
          <span
            data-hero
            data-name="y"
            className="text-4xl tracking-[0.28em] opacity-0 sm:text-6xl lg:text-7xl"
          >
            YASHASVI
          </span>
        </h1>

        <p data-hero data-date className="eyebrow mt-10 text-gold opacity-0">
          {date}
        </p>
        <p data-hero data-line1 className="display mt-8 text-2xl opacity-0 sm:text-3xl">
          One year.
        </p>
        <p
          data-hero
          data-line2
          className="script mt-3 text-xl text-muted-foreground opacity-0 sm:text-2xl"
        >
          And somehow, it feels like the beginning.
        </p>
      </div>

      <div
        data-hero
        data-scroll
        className="absolute bottom-10 left-1/2 z-10 -translate-x-1/2 text-center opacity-0"
      >
        <span
          aria-hidden="true"
          className="mx-auto block h-2 w-2 rounded-full bg-gold"
          style={{ animation: "breathe 3.2s ease-in-out infinite", boxShadow: "0 0 22px var(--gold)" }}
        />
        <p className="eyebrow mt-4">Scroll to enter our story</p>
      </div>
    </section>
  );
}
