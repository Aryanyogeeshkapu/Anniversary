import { useEffect, useRef } from "react";
import { useCinema, revealText } from "@/lib/anim";
import { VIDEOS } from "@/data/memories";

/** Page 14 — cinematic video gallery. Plays only while in view. */
export function VideoMemories() {
  const root = useRef<HTMLElement>(null);
  const refs = useRef<HTMLVideoElement[]>([]);

  useCinema(root, (g, el) => {
    el.querySelectorAll<HTMLElement>("[data-reveal]").forEach((n) => revealText(g, n));
  });

  useEffect(() => {
    if (VIDEOS.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const v = e.target as HTMLVideoElement;
          if (e.isIntersecting) void v.play().catch(() => undefined);
          else v.pause();
        }
      },
      { threshold: 0.55 },
    );
    for (const v of refs.current) if (v) observer.observe(v);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={root} className="relative px-6 py-40">
      <div className="mx-auto max-w-3xl text-center">
        <p data-reveal className="display text-3xl sm:text-5xl">
          Some memories needed motion.
        </p>
        <p data-reveal className="mt-5 font-sans text-sm text-muted-foreground">
          Because a photograph couldn&apos;t capture everything.
        </p>
      </div>

      <div className="mx-auto mt-20 grid max-w-5xl gap-10 sm:grid-cols-2">
        {VIDEOS.map((v, i) => (
          <figure key={v.id} className="overflow-hidden rounded-sm">
            <video
              ref={(node) => {
                if (node) refs.current[i] = node;
              }}
              src={v.src}
              poster={v.poster}
              muted
              loop
              playsInline
              controls
              preload="metadata"
              className="aspect-[9/16] w-full bg-ink object-cover"
            />
            <figcaption className="mt-3 font-sans text-[10px] tracking-[0.25em] text-muted-foreground uppercase">
              {v.title}
            </figcaption>
          </figure>
        ))}

        {VIDEOS.length === 0 && (
          <div className="glass col-span-full rounded-sm px-8 py-16 text-center">
            <p className="script text-2xl text-muted-foreground">
              our clips live here
            </p>
            <p className="mt-4 font-sans text-xs tracking-[0.2em] text-muted-foreground/70 uppercase">
              add them to VIDEOS in src/data/memories.ts
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
