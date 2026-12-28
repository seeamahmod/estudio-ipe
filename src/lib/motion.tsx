import { createContext, useContext, useEffect, useLayoutEffect, useState, type ReactNode, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);
gsap.defaults({ ease: "expo.out", duration: 1.2 });

export { gsap, ScrollTrigger };

export const prefersReducedMotion = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Smooth scroll: Lenis driven by the GSAP ticker, so ScrollTrigger and the scroll position never drift apart. */
const LenisContext = createContext<Lenis | null>(null);
export const useLenis = () => useContext(LenisContext);

export function SmoothScroll({ children }: { children: ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    document.documentElement.classList.add("fx", "fx-ready");
    const instance = new Lenis({ duration: 1.1, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true, touchMultiplier: 1.4 });
    instance.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => instance.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    setLenis(instance);
    return () => {
      gsap.ticker.remove(tick);
      instance.destroy();
      setLenis(null);
    };
  }, []);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}

/*
  Scroll effects, named after the hints on the Figma layers:
    data-parallax="0.3"   the photo drifts inside its frame
    data-scale            the photo settles from slightly enlarged to its real size
    data-reveal           rises into place once
    data-stagger          the children rise one after another
*/
const each = (root: HTMLElement, name: string, run: (el: HTMLElement) => void) => root.querySelectorAll<HTMLElement>(`[data-${name}]`).forEach(run);

const hangsFromTop = (img: HTMLElement) => parseFloat(getComputedStyle(img).objectPosition.split(" ")[1]) <= 25;

function setupPhotos(root: HTMLElement) {
  const settle = (frame: HTMLElement, from: number) => {
    const img = frame.querySelector("img");
    if (!img) return;
    gsap.fromTo(
      img,
      { scale: from, transformOrigin: hangsFromTop(img) ? "50% 0%" : "50% 50%" },
      { scale: 1, ease: "none", scrollTrigger: { trigger: frame, start: "top bottom", end: "center center", scrub: true } },
    );
  };
  each(root, "scale", (frame) => settle(frame, 1.12));
  each(root, "parallax", (frame) => {
    const img = frame.querySelector("img");
    if (!img) return;
    // A photo that hangs from its top edge shows a head there: it zooms gently instead of drifting, so the head is never cut.
    if (hangsFromTop(img)) return settle(frame, 1.08);
    const travel = () => Math.round(frame.offsetHeight * 0.18 * (1 - parseFloat(frame.dataset.parallax!)));
    const fit = () => gsap.set(img, { top: -travel(), height: frame.offsetHeight + travel() * 2 });
    fit();
    gsap.fromTo(
      img,
      { y: () => -travel() },
      { y: () => travel(), ease: "none", scrollTrigger: { trigger: frame, start: "top bottom", end: "bottom top", scrub: true, invalidateOnRefresh: true, onRefreshInit: fit } },
    );
  });
}

function setupReveals(root: HTMLElement) {
  each(root, "reveal", (el) => gsap.from(el, { y: 40, opacity: 0, scrollTrigger: { trigger: el, start: "top 90%", once: true } }));
  each(root, "stagger", (el) => gsap.from(Array.from(el.children), { y: 40, opacity: 0, stagger: 0.12, scrollTrigger: { trigger: el, start: "top 86%", once: true } }));
}

/** Wires every data-attribute effect inside `root`. Runs again when `key` (the route) changes. */
export function useScrollFx(rootRef: RefObject<HTMLElement | null>, key: string) {
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      setupPhotos(root);
      setupReveals(root);
    }, root);

    // Fonts and late photos change the layout.
    let timer = 0;
    const refresh = () => {
      clearTimeout(timer);
      timer = window.setTimeout(() => ScrollTrigger.refresh(), 150);
    };
    document.fonts.ready.then(refresh);
    const imgs = Array.from(root.querySelectorAll("img")).filter((img) => !img.complete);
    imgs.forEach((img) => img.addEventListener("load", refresh, { once: true }));

    return () => {
      clearTimeout(timer);
      imgs.forEach((img) => img.removeEventListener("load", refresh));
      ctx.revert();
    };
  }, [rootRef, key]);
}
