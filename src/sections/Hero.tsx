import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRightIcon } from "../components/icons";
import { Photo } from "../components/Photo";
import { ButtonLink, Eyebrow } from "../components/ui";
import { featured, projectPath, type Project } from "../data/projects";
import { sweepScreen } from "../lib/cobogo";
import { gsap, prefersReducedMotion } from "../lib/motion";

type Props = { active: number; onChange: (index: number) => void };

const two = (n: number) => String(n).padStart(2, "0");

/** The photo behind the hero. A new project arrives through a wave of turning cobogó blocks. */
function HeroStage({ active }: { active: number }) {
  const stage = useRef<HTMLDivElement>(null);
  const screen = useRef<HTMLDivElement>(null);
  const incoming = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(active);
  const moving = shown !== active;

  useEffect(() => {
    if (!moving) return;
    const layer = incoming.current!;
    let wave: gsap.core.Timeline | undefined;
    let dropped = false;
    const start = () => {
      if (dropped) return;
      if (prefersReducedMotion()) setShown(active);
      else wave = sweepScreen(screen.current!, layer, () => setShown(active));
    };
    const img = layer.querySelector("img")!;
    img.decode().then(start, start);
    return () => {
      dropped = true;
      wave?.kill();
      screen.current?.replaceChildren();
    };
  }, [active, moving]);

  // [parallax 0.4]: the photo leaves more slowly than the card.
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const drift = gsap.fromTo(stage.current, { y: 0 }, { y: 180, ease: "none", scrollTrigger: { trigger: stage.current!.parentElement, start: "top top", end: "bottom top", scrub: true } });
    return () => {
      drift.scrollTrigger?.kill();
      drift.kill();
    };
  }, []);

  const photo = (index: number, priority: boolean) => <Photo key={featured[index].slug} name={featured[index].hero!} small={featured[index].photo} alt={featured[index].alt} sizes="(width >= 768px) max(100vw, 164vh), 165vh" priority={priority} />;
  return (
    <div ref={stage} className="absolute inset-0">
      {photo(shown, shown === 0)}
      <div ref={incoming} className="absolute inset-0 [clip-path:inset(0_0_0_100%)]">
        {moving && photo(active, true)}
      </div>
      <div ref={screen} aria-hidden="true" className="pointer-events-none absolute inset-0" />
      <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,transparent_12%,rgb(13_31_23/0.5)_38%)] lg:hidden" />
      {/* Bottom and top shade as in the design, plus soft ones behind the menu and the switcher. */}
      <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgb(13_31_23/0.7),transparent_50%,rgb(13_31_23/0.7))]" />
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(46%_26%_at_60%_0%,rgb(13_31_23/0.4),transparent),radial-gradient(34%_56%_at_86%_72%,rgb(13_31_23/0.66),transparent)]" />
      {/* The other three photos are brighter behind the headline. */}
      <div aria-hidden="true" className={`absolute inset-0 bg-[linear-gradient(90deg,rgb(13_31_23/0.58)_30%,transparent_72%)] transition-opacity duration-1000 ${active ? "" : "opacity-0"}`} />
    </div>
  );
}

/** Rows on a desktop, a strip of four small photos on smaller screens. A chosen project opens with a second press. */
function Switcher({ active, onChange }: Props) {
  const current = featured[active];
  const item = (p: Project, i: number) => {
    const on = i === active;
    return (
      <li key={p.slug}>
        <Link
          to={projectPath(p)}
          aria-current={on ? "true" : undefined}
          onClick={(e) => {
            if (on || e.metaKey || e.ctrlKey) return;
            e.preventDefault();
            onChange(i);
          }}
          className={`group flex items-center gap-3.5 rounded-tag p-1.5 transition-colors duration-300 lg:p-2 ${on ? "border border-sun bg-white/12" : "hover:bg-white/10 max-lg:border max-lg:border-transparent"}`}
        >
          <span className="relative block h-13 w-full shrink-0 overflow-hidden rounded-[10px] lg:w-18">
            <Photo name={p.photo} alt="" sizes="(width >= 1024px) 80px, 25vw" priority={i === 0} />
          </span>
          <span className="grow max-lg:sr-only">
            <span className="block leading-[21px] font-semibold">{p.name}</span>
            <span className="t-small mt-0.5 block text-white/90">{p.short}</span>
          </span>
          {on && <ArrowUpRightIcon size={16} className="mr-2 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 max-lg:hidden" />}
        </Link>
      </li>
    );
  };
  return (
    <section aria-label="Featured projects" className="glass w-full max-w-[560px] shrink-0 rounded-card p-3 lg:w-[360px]">
      <div className="t-small flex justify-between px-2 py-1 font-medium">
        <p>Featured projects</p>
        <p aria-live="polite" className="tabular-nums text-white/70">
          <span className="sr-only">{current.name}, project </span>
          {two(active + 1)} / {two(featured.length)}
        </p>
      </div>
      <ul className="mt-2 grid grid-cols-4 gap-1 lg:flex lg:flex-col lg:gap-2">{featured.map(item)}</ul>
      <Link to={projectPath(current)} className="t-small mt-1 flex min-h-11 items-center justify-between gap-3 px-2 lg:hidden">
        <span>
          <span className="block text-base leading-[21px] font-semibold">{current.name}</span>
          <span className="text-white/80">{current.short}</span>
        </span>
        <ArrowUpRightIcon size={18} />
      </Link>
    </section>
  );
}

export const Hero = ({ active, onChange }: Props) => (
  <section data-section="01" className="on-dark bg-white p-2 text-white md:p-4">
    <div className="relative flex min-h-[clamp(640px,100svh-16px,860px)] flex-col justify-end overflow-hidden rounded-panel bg-night pt-28 pb-6 [--cut:16px] md:min-h-[clamp(700px,100svh-32px,860px)] md:pb-11 md:[--cut:32px] min-[1600px]:min-h-[clamp(860px,100svh-32px,1200px)]">
      <HeroStage active={active} />
      <div className="wrap-hero relative isolate flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end lg:gap-10">
        <div className="flex max-w-[760px] flex-col items-start gap-5 md:gap-7">
          <Eyebrow tone="text-white" className="relative before:absolute before:-inset-x-8 before:-inset-y-3.5 before:-z-10 before:rounded-full before:bg-night/95 before:blur-xl">
            Arquitetura · São Paulo · since 2009
          </Eyebrow>
          <h1 className="t-hero">Modern Brazilian homes, shaped by sun and shade</h1>
          <p className="t-lead max-w-[520px] text-white/92">We design houses, housing and public spaces that stay cool without machines, from São Paulo to the Bahia coast.</p>
          <div className="flex flex-wrap gap-3">
            <ButtonLink to="/projects" tone="sun">
              View our projects
            </ButtonLink>
            <ButtonLink to="/studio" tone="glass">
              Meet the studio
            </ButtonLink>
          </div>
        </div>
        <Switcher active={active} onChange={onChange} />
      </div>
    </div>
  </section>
);
