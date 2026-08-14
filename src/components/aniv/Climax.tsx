import { useRef } from "react";
import { useCinema, reducedMotion } from "@/lib/anim";

const beats = ["365 days.", "120+ memories.", "Countless conversations.", "A lot of chaos."];

/** Page 15 — everything quiets down. */
export function Climax() {
  const root = useRef<HTMLElement>(null);

  useCinema(root, (g, el) => {
    g.utils.toArray<HTMLElement>("[data-beat]", el).forEach((n) => {
      g.fromTo(
        n,
        { opacity: 0, y: 20, filter: "blur(10px)" },
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: reducedMotion() ? 0.01 : 2.2,
          ease: "power2.out",
          scrollTrigger: { trigger: n, start: "top 80%" },
        },
      );
    });

    if (reducedMotion()) return;
    g.fromTo(
      el.querySelector("[data-name]"),
      { opacity: 0, scale: 0.86, letterSpacing: "0.5em", filter: "blur(24px)" },
      {
        opacity: 1,
        scale: 1,
        letterSpacing: "0.12em",
        filter: "blur(0px)",
        duration: 2.6,
        ease: "power3.out",
        scrollTrigger: { trigger: el.querySelector("[data-name]"), start: "top 75%" },
      },
    );
  });

  return (
    <section id="one-year" ref={root} className="relative bg-ink/70 px-6 py-40">
      <div className="mx-auto flex max-w-2xl flex-col items-center gap-[16vh] text-center">
        {beats.map((b) => (
          <p key={b} data-beat className="display text-3xl opacity-0 sm:text-5xl">
            {b}
          </p>
        ))}

        <p data-beat className="display text-3xl text-gold opacity-0 sm:text-5xl">
          And one person I still choose.
        </p>

        <h2
          data-name
          className="display text-[16vw] leading-none tracking-[0.12em] text-glow opacity-0 sm:text-[11vw]"
        >
          YASHASVI
        </h2>

        <div className="flex flex-col gap-10">
          <p data-beat className="display text-2xl opacity-0 sm:text-4xl">
            Thank you for staying.
          </p>
          <p data-beat className="font-sans text-sm tracking-[0.2em] text-muted-foreground opacity-0 uppercase">
            Even when it wasn&apos;t easy.
          </p>
          <p data-beat className="script text-3xl text-primary opacity-0 sm:text-5xl">
            Especially when it wasn&apos;t easy.
          </p>
        </div>
      </div>
    </section>
  );
}
