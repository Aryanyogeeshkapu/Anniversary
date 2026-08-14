import { useEffect, useRef, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let registered = false;

export function ensureGsap() {
  if (!registered && typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
    registered = true;
  }
  return gsap;
}

export const reducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const isMobile = () => typeof window !== "undefined" && window.innerWidth < 768;

/** Runs a GSAP context scoped to `scope`, cleaned up automatically. */
export function useCinema(
  scope: RefObject<HTMLElement | null>,
  setup: (g: typeof gsap, el: HTMLElement) => void,
  deps: unknown[] = [],
) {
  const setupRef = useRef(setup);
  setupRef.current = setup;

  useEffect(() => {
    const el = scope.current;
    if (!el) return;
    const g = ensureGsap();
    const ctx = g.context(() => setupRef.current(g, el), el);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

/** Splits an element's text into word spans (returns the spans). */
export function splitWords(el: HTMLElement): HTMLSpanElement[] {
  if (el.dataset["split"] === "true") {
    return Array.from(el.querySelectorAll<HTMLSpanElement>("[data-word]"));
  }
  const words = (el.textContent ?? "").split(/\s+/).filter(Boolean);
  el.textContent = "";
  const spans = words.map((w, i) => {
    const outer = document.createElement("span");
    outer.style.display = "inline-block";
    outer.style.overflow = "hidden";
    outer.style.verticalAlign = "top";
    const inner = document.createElement("span");
    inner.setAttribute("data-word", "");
    inner.style.display = "inline-block";
    inner.style.willChange = "transform, opacity";
    inner.textContent = w + (i < words.length - 1 ? "\u00A0" : "");
    outer.appendChild(inner);
    el.appendChild(outer);
    return inner;
  });
  el.dataset["split"] = "true";
  return spans;
}

/** Standard cinematic word reveal tied to scroll. */
export function revealText(g: typeof gsap, el: HTMLElement, opts: { start?: string } = {}) {
  const words = splitWords(el);
  if (reducedMotion()) {
    g.set(words, { opacity: 1, y: 0 });
    return;
  }
  g.fromTo(
    words,
    { yPercent: 110, opacity: 0, filter: "blur(8px)" },
    {
      yPercent: 0,
      opacity: 1,
      filter: "blur(0px)",
      duration: 1.2,
      ease: "power3.out",
      stagger: 0.055,
      scrollTrigger: { trigger: el, start: opts.start ?? "top 85%" },
    },
  );
}
