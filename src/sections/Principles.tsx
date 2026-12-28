import { useEffect, useRef } from "react";
import { SeedlingIcon, SunIcon, WindIcon } from "../components/icons";
import { LeafShadow } from "../components/LeafShadow";
import { SectionHead } from "../components/ui";
import { principles } from "../data/home";
import { gsap, prefersReducedMotion } from "../lib/motion";

type Act = (typeof principles)[number]["act"];

const icons = { sun: SunIcon, wind: WindIcon, plant: SeedlingIcon };

/** Each icon acts out its idea once, then rests as drawn. */
const acts: Record<Act, (disc: HTMLElement) => gsap.core.Timeline> = {
  // A roof slides in above the sun and throws its shade over the disc.
  sun: (disc) =>
    gsap
      .timeline()
      .fromTo(disc.querySelector("[data-shade]"), { yPercent: -100 }, { yPercent: 0, duration: 0.9, ease: "power3.inOut" })
      .to(disc.querySelector("svg"), { scale: 0.86, duration: 0.6, ease: "power2.out" }, "<0.3")
      .to(disc.querySelector("[data-shade]"), { yPercent: 100, duration: 0.9, ease: "power3.inOut" }, "+=0.6")
      .to(disc.querySelector("svg"), { scale: 1, rotate: 45, duration: 1, ease: "power2.out" }, "<0.2"),
  // Three gusts blow in one after another.
  wind: (disc) => {
    const gusts = Array.from(disc.querySelectorAll<SVGPathElement>("[data-part=gust]"));
    gusts.forEach((g) => gsap.set(g, { strokeDasharray: g.getTotalLength() + 2 }));
    return gsap.timeline().fromTo(gusts, { strokeDashoffset: (_, g: SVGPathElement) => g.getTotalLength() + 2, x: -4 }, { strokeDashoffset: 0, x: 0, duration: 1.3, stagger: 0.28, ease: "power2.inOut", clearProps: "strokeDasharray,strokeDashoffset,transform" });
  },
  // A stem comes up and opens two leaves.
  plant: (disc) =>
    gsap
      .timeline()
      .from(disc.querySelector("[data-part=stem]"), { scaleY: 0, svgOrigin: "9 15.25", duration: 0.8, ease: "power2.out" })
      .from(disc.querySelectorAll("[data-part=leaf]"), { scale: 0, svgOrigin: "9 10", duration: 1.1, stagger: 0.25, ease: "back.out(1.6)" }, "-=0.25"),
};

function Principle({ index }: { index: number }) {
  const { title, text, act } = principles[index];
  const disc = useRef<HTMLSpanElement>(null);
  const Icon = icons[act];

  useEffect(() => {
    if (prefersReducedMotion()) return;
    let play: gsap.core.Timeline | undefined;
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        seen.disconnect();
        play = acts[act](disc.current!).delay(0.15 + index * 0.25);
      },
      { threshold: 1, rootMargin: "0px 0px -12% 0px" },
    );
    seen.observe(disc.current!);
    return () => {
      seen.disconnect();
      play?.revert();
    };
  }, [act, index]);

  return (
    <li className="flex flex-col gap-5 border-t border-ink/14 pt-7">
      <div className="flex items-center justify-between">
        <span ref={disc} className="relative grid size-13 place-items-center overflow-hidden rounded-full bg-paper">
          {act === "sun" && (
            <span data-shade aria-hidden="true" className="absolute inset-0 -translate-y-full border-t-4 border-jungle bg-jungle/22" />
          )}
          <Icon size={22} strokeWidth={1.3} />
        </span>
        <span aria-hidden="true" className="font-display text-[40px] leading-none font-medium tracking-[-0.03em] text-sun">
          0{index + 1}
        </span>
      </div>
      <h3 className="t-h4">{title}</h3>
      <p className="text-stone">{text}</p>
    </li>
  );
}

export const Principles = ({ step }: { step: number }) => (
  <section data-section="02" className="section-y relative bg-white">
    <LeafShadow step={step} />
    <div className="wrap relative flex flex-col gap-12 lg:gap-16">
      <SectionHead label="How we think" title="Architecture for a hot, green and rainy country">
        <p className="t-lead max-w-[440px] text-stone">Brazilian modernism taught us that a deep roof and good air beat any air conditioner. We still design that way, with today’s materials.</p>
      </SectionHead>
      <ol className="grid gap-10 md:grid-cols-3 md:gap-6 lg:gap-8">
        {principles.map((p, i) => (
          <Principle key={p.title} index={i} />
        ))}
      </ol>
    </div>
  </section>
);
