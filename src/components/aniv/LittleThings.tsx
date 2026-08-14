import { useRef, useState } from "react";
import { useCinema, reducedMotion, revealText, isMobile } from "@/lib/anim";
import { memoriesOf, type Memory } from "@/data/memories";

const scattered = memoriesOf("little-things");

/** Page 9 — scattered photographs on a dark table, lifting on scroll. */
export function LittleThings() {
  const root = useRef<HTMLElement>(null);
  const [open, setOpen] = useState<Memory | null>(null);

  useCinema(root, (g, el) => {
    el.querySelectorAll<HTMLElement>("[data-reveal]").forEach((n) => revealText(g, n));
    if (reducedMotion()) return;

    const photos = g.utils.toArray<HTMLElement>("[data-photo]", el);
    photos.forEach((p, i) => {
      g.fromTo(
        p,
        { y: 60, rotateX: 55, opacity: 0, scale: 0.9 },
        {
          y: 0,
          rotateX: 0,
          opacity: 1,
          scale: 1,
          duration: 1.4,
          ease: "power3.out",
          delay: i * 0.06,
          scrollTrigger: { trigger: el, start: "top 60%" },
        },
      );
    });

    if (isMobile()) return;
    const onMove = (e: MouseEvent) => {
      const cx = (e.clientX / window.innerWidth - 0.5) * 2;
      const cy = (e.clientY / window.innerHeight - 0.5) * 2;
      photos.forEach((p, i) => {
        const depth = 4 + (i % 3) * 3;
        g.to(p, {
          rotateY: cx * depth,
          rotateX: -cy * depth,
          x: cx * depth * 2,
          duration: 0.9,
          ease: "power2.out",
        });
      });
    };
    el.addEventListener("mousemove", onMove);
    return () => el.removeEventListener("mousemove", onMove);
  });

  return (
    <section ref={root} className="relative px-6 py-40" style={{ perspective: "1200px" }}>
      <div className="mx-auto max-w-3xl text-center">
        <p data-reveal className="display text-2xl text-muted-foreground sm:text-3xl">
          It wasn&apos;t only the big moments.
        </p>
        <p data-reveal className="display mt-4 text-4xl sm:text-6xl">
          It was the little things.
        </p>
      </div>

      <div className="mx-auto mt-24 grid max-w-5xl grid-cols-2 gap-6 sm:grid-cols-3">
        {scattered.map((m, i) => (
          <button
            key={m.id}
            data-photo
            onClick={() => setOpen(m)}
            className="group relative overflow-hidden rounded-sm opacity-0 transition-all duration-500 will-change-transform"
            style={{
              transform: `rotate(${((i % 4) - 1.5) * 2.6}deg)`,
              transformStyle: "preserve-3d",
              marginTop: `${(i % 3) * 18}px`,
            }}
            aria-label={`Open memory: ${m.alt}`}
          >
            <img
              src={m.src}
              alt={m.alt}
              loading="lazy"
              className="aspect-square w-full object-cover brightness-[0.65] saturate-[0.85] transition-all duration-700 group-hover:scale-[1.04] group-hover:brightness-100 group-hover:saturate-100 group-focus-visible:brightness-100"
            />
            <span className="pointer-events-none absolute inset-0 ring-1 ring-white/10 ring-inset" />
          </button>
        ))}
      </div>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={open.alt}
          onClick={() => setOpen(null)}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-ink/95 p-6 backdrop-blur-xl"
        >
          <img
            src={open.src}
            alt={open.alt}
            className="max-h-[85svh] max-w-full rounded-sm object-contain shadow-2xl"
          />
          <button
            onClick={() => setOpen(null)}
            className="absolute top-6 right-6 text-xs tracking-[0.3em] text-muted-foreground uppercase hover:text-gold"
          >
            Close
          </button>
        </div>
      )}
    </section>
  );
}
