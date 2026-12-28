import { useEffect, useRef } from "react";
import { IpeFlower } from "../components/IpeFlower";
import { ButtonLink, Eyebrow } from "../components/ui";
import { contact } from "../data/nav";
import { gsap, prefersReducedMotion } from "../lib/motion";

/** Where the fallen flowers lie on the lower edge of the panel, and how far a passing visitor moves them. */
const flowers = [
  { at: "left-[5%] -bottom-4 size-14 md:size-16", turn: -24, slide: 26, roll: 34 },
  { at: "left-[11.500%] -bottom-3 size-9 md:size-11", turn: 60, slide: -16, roll: -42 },
  { at: "right-[8%] -bottom-5 size-15 md:size-18", turn: 12, slide: -30, roll: -28 },
  { at: "right-[15.500%] -bottom-2 size-8 md:size-10", turn: 130, slide: 18, roll: 50 },
  { at: "right-[22%] -bottom-4 size-10 max-md:hidden", turn: -70, slide: -12, roll: 30 },
];

/** Yellow ipê flowers on the edge of a panel. They shift a little as the panel passes, as if the air had moved. */
export function FallenFlowers() {
  const bed = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const moves = Array.from(bed.current!.children).map((el, i) => {
      const { slide, roll, turn } = flowers[i];
      return gsap.fromTo(el, { x: -slide, rotate: turn - roll }, { x: slide, rotate: turn + roll, ease: "none", scrollTrigger: { trigger: bed.current, start: "top bottom", end: "bottom top", scrub: 1.4 } });
    });
    return () => moves.forEach((m) => m.revert());
  }, []);
  return (
    <div ref={bed} aria-hidden="true" className="pointer-events-none absolute inset-0">
      {flowers.map((f) => (
        <span key={f.at} className={`absolute block drop-shadow-[0_5px_5px_rgb(13_31_23/0.35)] ${f.at}`} style={{ rotate: "0deg", transform: `rotate(${f.turn}deg)` }}>
          <IpeFlower className="size-full" />
        </span>
      ))}
    </div>
  );
}

type Props = { label?: string; title?: string; text?: string; section?: string };

export const Cta = ({
  label = "Start a project",
  title = "Have a plot under the sun? Let’s design its shade.",
  text = "Send us the address and a few photos. We reply within three working days with first ideas and a fee.",
  section,
}: Props) => (
  <section data-section={section} className="section-y bg-white">
    <div className="wrap">
      <div className="on-dark relative flex flex-col items-center gap-8 rounded-panel bg-jungle px-6 py-20 text-center text-white md:px-16 lg:py-24">
        <Eyebrow tone="text-sage">{label}</Eyebrow>
        <h2 className="t-cta max-w-[880px]">{title}</h2>
        <p className="t-lead max-w-[560px] text-sage">{text}</p>
        <div className="flex flex-wrap justify-center gap-3">
          <ButtonLink to="/start" tone="sun">
            Start a project
          </ButtonLink>
          <ButtonLink to="/contact" tone="outlineDark">
            {contact.email}
          </ButtonLink>
        </div>
        <FallenFlowers />
      </div>
    </div>
  </section>
);
