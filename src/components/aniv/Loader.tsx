import { useEffect, useRef, useState } from "react";
import { ensureGsap } from "@/lib/anim";

export function Loader({ onEnter }: { onEnter: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const g = ensureGsap();
    const obj = { v: 0 };
    const tween = g.to(obj, {
      v: 100,
      duration: 2.2,
      ease: "power2.inOut",
      onUpdate: () => setProgress(Math.round(obj.v)),
      onComplete: () => setReady(true),
    });
    return () => {
      tween.kill();
    };
  }, []);

  const enter = () => {
    const g = ensureGsap();
    const el = root.current;
    if (!el) return onEnter();
    g.timeline({ onComplete: onEnter })
      .to(el.querySelectorAll("[data-fade]"), { opacity: 0, y: -14, duration: 0.6, stagger: 0.05 })
      .to(el, { opacity: 0, duration: 0.8, ease: "power2.inOut" }, "-=0.2");
  };

  return (
    <div
      ref={root}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink px-6 text-center"
    >
      <p data-fade className="display text-5xl tracking-[0.3em] text-glow sm:text-6xl">
        A <span className="text-primary">×</span> Y
      </p>

      <div data-fade className="mt-10 h-px w-56 overflow-hidden bg-border sm:w-72">
        <div
          className="h-full bg-gold transition-[width] duration-150 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      <p data-fade className="eyebrow mt-6">
        {ready ? "120 memories ready." : "Gathering our memories…"}
      </p>

      <button
        data-fade
        onClick={enter}
        disabled={!ready}
        className="mt-12 rounded-full border border-border px-8 py-3 font-sans text-xs tracking-[0.3em] uppercase transition-all duration-500 hover:border-gold hover:text-gold disabled:cursor-not-allowed disabled:opacity-25"
      >
        Enter our story ♫
      </button>
      <p data-fade className="mt-4 text-[10px] tracking-[0.2em] text-muted-foreground/60 uppercase">
        best with sound
      </p>
    </div>
  );
}
