import { useEffect, useRef, useState } from "react";
import { NAV } from "@/data/memories";

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function Nav() {
  const [active, setActive] = useState(NAV[0]?.id ?? "begin");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const item of NAV) {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Desktop: floating indicator rail */}
      <nav
        aria-label="Chapters"
        className="fixed top-1/2 right-6 z-50 hidden -translate-y-1/2 flex-col gap-4 md:flex"
      >
        {NAV.map((item) => (
          <button
            key={item.id}
            onClick={() => scrollToId(item.id)}
            className="group flex items-center justify-end gap-3"
            aria-current={active === item.id}
          >
            <span
              className={`font-sans text-[10px] tracking-[0.25em] uppercase transition-all duration-500 ${
                active === item.id
                  ? "text-gold opacity-100"
                  : "text-muted-foreground opacity-0 group-hover:opacity-70"
              }`}
            >
              {item.label}
            </span>
            <span
              className={`h-px transition-all duration-500 ${
                active === item.id ? "w-8 bg-gold" : "w-3 bg-border group-hover:w-5"
              }`}
            />
          </button>
        ))}
      </nav>

      {/* Mobile: compact menu */}
      <div className="fixed right-4 bottom-4 z-50 md:hidden">
        {open && (
          <ul className="glass mb-3 flex flex-col gap-1 rounded-2xl p-3">
            {NAV.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => {
                    scrollToId(item.id);
                    setOpen(false);
                  }}
                  className={`w-full px-3 py-2 text-left font-sans text-[11px] tracking-[0.18em] uppercase ${
                    active === item.id ? "text-gold" : "text-muted-foreground"
                  }`}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        )}
        <button
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label="Chapters menu"
          className="glass flex h-12 w-12 items-center justify-center rounded-full text-gold"
        >
          <span className="text-sm">{open ? "×" : "☰"}</span>
        </button>
      </div>
    </>
  );
}

/** Gentle generated ambience — no external audio file, fully optional. */
export function MusicControl({ autoStart }: { autoStart: boolean }) {
  const [on, setOn] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const gainRef = useRef<GainNode | null>(null);

  const stop = () => {
    gainRef.current?.gain.linearRampToValueAtTime(0, (ctxRef.current?.currentTime ?? 0) + 1.2);
    window.setTimeout(() => {
      void ctxRef.current?.close();
      ctxRef.current = null;
      gainRef.current = null;
    }, 1400);
  };

  const start = () => {
    const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return;
    const ac = new Ctor();
    const master = ac.createGain();
    master.gain.value = 0;
    master.connect(ac.destination);
    const filter = ac.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 900;
    filter.connect(master);

    // Soft sustained chord (A minor 9) — warm, quiet, non-intrusive.
    for (const f of [110, 164.81, 220, 329.63, 493.88]) {
      const osc = ac.createOscillator();
      osc.type = "sine";
      osc.frequency.value = f;
      const g = ac.createGain();
      g.gain.value = 0.07;
      const lfo = ac.createOscillator();
      lfo.frequency.value = 0.06 + Math.random() * 0.08;
      const lfoGain = ac.createGain();
      lfoGain.gain.value = 0.045;
      lfo.connect(lfoGain).connect(g.gain);
      osc.connect(g).connect(filter);
      osc.start();
      lfo.start();
    }
    master.gain.linearRampToValueAtTime(0.16, ac.currentTime + 3);
    ctxRef.current = ac;
    gainRef.current = master;
  };

  const toggle = () => {
    if (on) stop();
    else start();
    setOn((v) => !v);
  };

  useEffect(() => {
    if (autoStart && !ctxRef.current) {
      start();
      setOn(true);
    }
    return () => {
      void ctxRef.current?.close();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoStart]);

  return (
    <button
      onClick={toggle}
      aria-label={on ? "Mute ambience" : "Play ambience"}
      className="glass fixed top-5 left-5 z-50 flex h-10 items-center gap-2 rounded-full px-4 text-[10px] tracking-[0.25em] text-muted-foreground uppercase transition-colors hover:text-gold"
    >
      <span className="flex h-3 items-end gap-[2px]">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className={`w-[2px] bg-current ${on ? "animate-pulse" : ""}`}
            style={{ height: on ? `${6 + i * 3}px` : "3px", animationDelay: `${i * 120}ms` }}
          />
        ))}
      </span>
      {on ? "Sound on" : "Sound off"}
    </button>
  );
}
