import { useRef, useState, type TouchEvent } from "react";
import { Link } from "react-router-dom";
import { Photo } from "../components/Photo";
import { Stepper } from "../components/Stepper";
import { ButtonLink, FactRow, SectionHead, Tag } from "../components/ui";
import { homePairs, projectPath, type Project } from "../data/projects";

type RowProps = { project: Project; flipped?: boolean; withPhoto: boolean };

/** Photo and card side by side. The second row is mirrored and its card has the full height, as in the design. */
const Row = ({ project: p, flipped = false, withPhoto }: RowProps) => (
  <article className={`group relative grid items-center gap-4 lg:gap-6 ${flipped ? "lg:grid-cols-[minmax(0,520fr)_minmax(0,776fr)]" : "lg:grid-cols-[minmax(0,776fr)_minmax(0,520fr)]"}`}>
    <div data-scale className={`relative aspect-[776/520] overflow-hidden rounded-card bg-white lg:aspect-auto lg:h-[520px] ${flipped ? "lg:order-2" : ""}`}>
      {withPhoto && <Photo name={p.photo} alt={p.alt} sizes="(width >= 1366px) 776px, (width >= 1024px) 58vw, 94vw" />}
    </div>
    <div className={`flex flex-col gap-6 rounded-card bg-white p-6 md:p-8 desk:p-10 ${flipped ? "lg:h-[520px] lg:justify-between" : ""}`}>
      <Tag>
        {p.kind} · {p.year}
      </Tag>
      <div className={flipped ? "flex grow flex-col gap-6" : "contents"}>
        <div className={flipped ? "flex flex-col gap-3.5" : "contents"}>
          <h3 className="t-h3">
            <Link to={projectPath(p)} className="after:absolute after:inset-0 after:rounded-card">
              {p.name}
            </Link>
          </h3>
          <p className="t-label font-medium text-stone">{p.place}</p>
        </div>
        <p className="text-stone">{p.line}</p>
      </div>
      <FactRow facts={p.facts} />
    </div>
  </article>
);

export function Projects() {
  const [pair, setPair] = useState(0);
  // Photos of a pair load when it is first opened.
  const [opened, setOpened] = useState<readonly number[]>([0]);
  const touch = useRef({ x: 0, y: 0 });

  const step = (index: number) => {
    setPair(index);
    setOpened((all) => (all.includes(index) ? all : [...all, index]));
  };
  const onTouchEnd = (e: TouchEvent) => {
    const { clientX, clientY } = e.changedTouches[0];
    const x = clientX - touch.current.x;
    if (Math.abs(x) < 56 || Math.abs(x) < Math.abs(clientY - touch.current.y) * 2) return;
    step((pair + (x < 0 ? 1 : -1) + homePairs.length) % homePairs.length);
  };
  const stepper = { index: pair, count: homePairs.length, what: "Pair of projects", onStep: step };

  return (
    <section data-section="03" className="section-y bg-paper">
      <div className="wrap flex flex-col gap-10 lg:gap-16">
        <SectionHead label="Selected work" title="Houses and public spaces across Brazil" width="max-w-[640px]">
          <div className="flex items-center gap-5">
            <Stepper {...stepper} className="max-lg:hidden" />
            <ButtonLink to="/projects" tone="outline">
              All 38 projects
            </ButtonLink>
          </div>
        </SectionHead>
        <div className="grid" onTouchStart={(e) => (touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY })} onTouchEnd={onTouchEnd}>
          {homePairs.map(([a, b], i) => (
            <div
              key={a.slug}
              inert={i !== pair}
              aria-hidden={i !== pair}
              className={`col-start-1 row-start-1 flex flex-col gap-10 transition-[opacity,transform,visibility] duration-700 ease-out-soft lg:gap-16 ${i === pair ? "" : "invisible translate-y-4 opacity-0"}`}
            >
              <Row project={a} withPhoto={opened.includes(i)} />
              <Row project={b} withPhoto={opened.includes(i)} flipped />
            </div>
          ))}
        </div>
        <Stepper {...stepper} className="justify-end lg:hidden" />
      </div>
    </section>
  );
}
