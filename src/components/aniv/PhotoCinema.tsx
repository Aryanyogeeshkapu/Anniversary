import { useRef } from "react";
import { useCinema, reducedMotion } from "@/lib/anim";
import { memoriesOf } from "@/data/memories";

const frames = [...memoriesOf("beautiful-days").slice(0, 2), ...memoriesOf("laughter").slice(0, 2)];

const captions = ["this smile", "this day", "this chaos", "this version of us"];

/** Page 8 — one photograph at a time, each transition different. */
export function PhotoCinema() {
  const root = useRef<HTMLElement>(null);

  useCinema(root, (g, el) => {
    if (reducedMotion()) return;

    g.utils.toArray<HTMLElement>("[data-frame]", el).forEach((frame, i) => {
      const img = frame.querySelector("img");
      const variants = [
        { from: { scale: 1.35, clipPath: "inset(20% 20% 20% 20%)" }, to: { scale: 1, clipPath: "inset(0% 0% 0% 0%)" } },
        { from: { scale: 0.8, xPercent: 12, clipPath: "inset(0% 60% 0% 0%)" }, to: { scale: 1, xPercent: 0, clipPath: "inset(0% 0% 0% 0%)" } },
        { from: { scale: 1.2, rotate: 3, clipPath: "inset(0% 0% 60% 0%)" }, to: { scale: 1, rotate: 0, clipPath: "inset(0% 0% 0% 0%)" } },
        { from: { scale: 0.9, yPercent: 10, clipPath: "circle(20% at 50% 50%)" }, to: { scale: 1, yPercent: 0, clipPath: "circle(75% at 50% 50%)" } },
      ];
      const v = variants[i % variants.length]!;
      g.fromTo(frame, v.from, {
        ...v.to,
        ease: "power2.out",
        scrollTrigger: { trigger: frame, start: "top 90%", end: "center 55%", scrub: 0.8 },
      });
      if (img) {
        g.to(img, {
          yPercent: -12,
          ease: "none",
          scrollTrigger: { trigger: frame, start: "top bottom", end: "bottom top", scrub: 1 },
        });
      }
    });
  });

  return (
    <section ref={root} className="relative py-24">
      <p className="eyebrow mb-16 text-center">Photo cinema</p>
      <div className="flex flex-col gap-[10vh]">
        {frames.map((m, i) => (
          <figure
            key={m.id}
            data-frame
            className="relative mx-auto h-[78svh] w-[92vw] overflow-hidden rounded-sm sm:w-[78vw]"
          >
            <img
              src={m.src}
              alt={m.alt}
              loading="lazy"
              className="h-[112%] w-full object-cover"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, oklch(0.02 0 0 / 0.35), transparent 35%, oklch(0.02 0 0 / 0.75))",
              }}
            />
            <figcaption className="script absolute bottom-8 left-8 text-3xl text-foreground/90 sm:text-4xl">
              {captions[i % captions.length]}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
