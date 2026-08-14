import { useRef } from "react";
import { useCinema, reducedMotion, isMobile } from "@/lib/anim";
import { memoriesOf } from "@/data/memories";

const items = memoriesOf("beginning");

/** Page 4 — pinned horizontal memory sequence. */
export function HorizontalMemories() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useCinema(root, (g, el) => {
    if (reducedMotion()) return;
    const t = track.current;
    if (!t) return;

    const distance = () => t.scrollWidth - window.innerWidth;

    const tween = g.to(t, {
      x: () => -distance(),
      ease: "none",
      scrollTrigger: {
        trigger: el,
        start: "top top",
        end: () => `+=${distance()}`,
        scrub: 0.8,
        pin: true,
        invalidateOnRefresh: true,
        anticipatePin: 1,
      },
    });

    g.utils.toArray<HTMLElement>("[data-card]", el).forEach((card, i) => {
      g.fromTo(
        card,
        { scale: 0.82, rotate: i % 2 ? 3 : -3, opacity: 0.25, filter: "blur(10px)" },
        {
          scale: 1,
          rotate: 0,
          opacity: 1,
          filter: "blur(0px)",
          ease: "power2.out",
          scrollTrigger: {
            trigger: card,
            containerAnimation: tween,
            start: "left 92%",
            end: "center 55%",
            scrub: true,
          },
        },
      );
    });
  });

  return (
    <section
      id="memories"
      ref={root}
      className="relative min-h-[100svh] overflow-hidden"
      aria-label="The first chapter"
    >
      <div className="flex h-[100svh] items-center">
        <div ref={track} className="flex items-center gap-8 pr-[10vw] pl-[8vw] will-change-transform sm:gap-16">
          <div className="w-[70vw] shrink-0 sm:w-[34vw]">
            <p className="eyebrow">Chapter one</p>
            <h2 className="display mt-4 text-4xl leading-tight sm:text-6xl">
              The first
              <br />
              chapter.
            </h2>
            <p className="mt-6 max-w-xs font-sans text-sm text-muted-foreground">
              Every memory here floated somewhere between a notification and a night we didn&apos;t
              want to end.
            </p>
          </div>

          {items.map((m, i) => (
            <figure
              key={m.id}
              data-card
              className="relative w-[68vw] shrink-0 sm:w-[26vw]"
              style={{ marginTop: `${(i % 3) * 3 - 3}vh` }}
            >
              <div className="relative overflow-hidden rounded-sm rose-glow">
                <img
                  src={m.src}
                  alt={m.alt}
                  loading={isMobile() && i > 1 ? "lazy" : "eager"}
                  className="aspect-[3/4] w-full object-cover"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, transparent 45%, oklch(0.02 0 0 / 0.7) 100%)",
                  }}
                />
              </div>
              {m.caption && (
                <figcaption className="script mt-4 text-xl text-muted-foreground">
                  {m.caption}
                </figcaption>
              )}
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
