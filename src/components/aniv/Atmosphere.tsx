import { useEffect, useRef } from "react";
import { isMobile, reducedMotion } from "@/lib/anim";

/** Layer 1 + 2: starfield, drifting light particles, film grain. GPU-light canvas. */
export function Atmosphere() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0;
    let h = 0;
    const count = isMobile() ? 46 : 110;

    type P = { x: number; y: number; r: number; a: number; v: number; hue: number };
    let parts: P[] = [];

    const seed = () => {
      parts = Array.from({ length: count }, () => ({
        x: Math.random(),
        y: Math.random(),
        r: Math.random() * 1.5 + 0.3,
        a: Math.random() * 0.6 + 0.15,
        v: Math.random() * 0.00018 + 0.00004,
        hue: Math.random() > 0.85 ? 8 : 45,
      }));
    };

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    seed();
    resize();
    window.addEventListener("resize", resize);

    let raf = 0;
    let t = 0;
    const still = reducedMotion();

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      t += 1;
      for (const p of parts) {
        if (!still) {
          p.y -= p.v;
          if (p.y < -0.02) p.y = 1.02;
        }
        const twinkle = still ? 1 : 0.65 + Math.sin((t * 0.02 + p.x * 20) % 6.28) * 0.35;
        ctx.beginPath();
        ctx.fillStyle =
          p.hue === 8
            ? `hsla(352, 70%, 62%, ${p.a * twinkle * 0.8})`
            : `hsla(45, 40%, 92%, ${p.a * twinkle})`;
        ctx.arc(p.x * w, p.y * h, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = window.requestAnimationFrame(draw);
    };
    draw();

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 opacity-80"
      />
      <div aria-hidden="true" className="film-grain" />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[59]"
        style={{
          background:
            "radial-gradient(120% 100% at 50% 50%, transparent 55%, oklch(0.02 0 0 / 0.75) 100%)",
        }}
      />
    </>
  );
}
