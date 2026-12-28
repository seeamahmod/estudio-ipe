import { useEffect, useRef } from "react";
import { Photo } from "../components/Photo";
import { Eyebrow } from "../components/ui";
import { numbers } from "../data/home";
import { closedScreen } from "../lib/cobogo";
import { prefersReducedMotion } from "../lib/motion";

/** The photo of Edifício Cobogó starts behind a closed screen whose blocks turn open. */
function ScreenPhoto() {
  const screen = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const layer = screen.current!;
    if (prefersReducedMotion() || layer.getBoundingClientRect().top < 0) return;
    const opening = closedScreen(layer);
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        seen.disconnect();
        opening.play();
      },
      { threshold: 0.35 },
    );
    seen.observe(layer);
    return () => {
      seen.disconnect();
      opening.kill();
      layer.replaceChildren();
    };
  }, []);
  return (
    <div data-parallax="0.3" className="relative aspect-[504/540] overflow-hidden rounded-card lg:aspect-auto lg:h-[540px]">
      <Photo name="cobogo" alt="Edifício Cobogó: white cobogó screens and planted balconies between street trees" sizes="(width >= 1366px) 504px, (width >= 1024px) 38vw, 94vw" />
      <div ref={screen} aria-hidden="true" className="absolute inset-0" />
    </div>
  );
}

export const Numbers = () => (
  <section data-section="04" className="section-y on-dark bg-jungle text-white">
    <div className="wrap grid items-center gap-10 lg:grid-cols-[minmax(0,504fr)_minmax(0,736fr)] lg:gap-12 desk:gap-20">
      <ScreenPhoto />
      <div className="flex flex-col gap-8 lg:gap-12">
        <Eyebrow tone="text-sage">Since 2009</Eyebrow>
        <h2 className="t-h2 max-w-[620px]">Fifteen years of building for the tropics</h2>
        <dl className="grid grid-cols-2 gap-x-4 gap-y-6 sm:gap-x-6">
          {numbers.map((n) => (
            <div key={n.value} className="flex flex-col-reverse justify-end gap-2 border-t border-white/16 pt-6">
              <dt className="t-label text-sage">{n.label}</dt>
              <dd className="font-display text-[48px] leading-none font-medium tracking-[-0.03em] text-sun md:text-[64px]">{n.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  </section>
);
