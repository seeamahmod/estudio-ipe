import { Link, useParams } from "react-router-dom";
import { Accordion } from "../components/Accordion";
import { Photo } from "../components/Photo";
import { ButtonLink, Checklist, ConceptNote, Eyebrow, FactList } from "../components/ui";
import { projectBySlug, projectPath } from "../data/projects";
import { serviceBySlug, servicePath, services } from "../data/services";
import { NotFound } from "./NotFound";

export function ServicePage() {
  const { slug } = useParams();
  const s = serviceBySlug(slug);
  if (!s) return <NotFound />;
  const project = projectBySlug(s.project)!;
  const at = services.indexOf(s);
  const next = services[(at + 1) % services.length];

  return (
    <article>
      <section className="page-top bg-white pb-20 lg:pb-30">
        <div className="wrap">
          <div className="grid items-center gap-8 rounded-panel bg-jungle p-4 text-white md:p-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,600px)] lg:gap-14 lg:pl-14">
            <div className="on-dark flex flex-col items-start gap-6 px-2 py-6 max-lg:order-2">
              <Eyebrow tone="text-sage">
                <Link to="/services" className="link-line">
                  Services
                </Link>
              </Eyebrow>
              <h1 className="t-h1">{s.name}</h1>
              <p className="t-lead text-sage">{s.line}</p>
              <ButtonLink to={`/start?kind=${s.slug}`} tone="sun">
                {s.cta}
              </ButtonLink>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-item lg:aspect-[600/560]">
              <Photo name={s.photo} alt={s.alt} priority sizes="(width >= 1366px) 800px, (width >= 1024px) 66vw, 92vw" />
            </div>
          </div>
        </div>
      </section>
      <section className="bg-white pb-20 lg:pb-30">
        <div className="wrap grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,480px)] lg:gap-20">
          <div className="flex flex-col gap-10">
            <p className="font-display text-[24px] leading-[1.35] font-medium tracking-[-0.02em] lg:text-[28px]">{s.intro}</p>
            <div className="flex flex-col gap-6">
              <h2 className="t-h3">What you get</h2>
              <Checklist items={s.includes} />
            </div>
          </div>
          <div className="flex flex-col gap-6">
            <h2 className="t-h3">Good to know</h2>
            <FactList
              facts={[
                { label: "Fee", value: s.fee },
                { label: "Time", value: s.time },
              ]}
            />
            <div className="flex flex-col gap-4 rounded-card bg-paper p-6">
              <h3 className="t-h5">Bring to the first talk</h3>
              <ul className="flex list-disc flex-col gap-1.5 pl-5 text-stone marker:text-sun">
                {s.bring.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
      <section className="section-y bg-paper">
        <div className="wrap flex flex-col gap-10 lg:gap-14">
          <h2 className="t-h2">How it goes</h2>
          <ol className="grid gap-4 md:grid-cols-3 lg:gap-6">
            {s.stages.map((stage, i) => (
              <li key={stage.title} className="flex flex-col gap-4 rounded-card bg-white p-6 lg:p-8">
                <span aria-hidden="true" className="font-display text-[40px] leading-none font-medium tracking-[-0.03em] text-sun">
                  0{i + 1}
                </span>
                <h3 className="t-h4">{stage.title}</h3>
                <p className="text-stone">{stage.text}</p>
              </li>
            ))}
          </ol>
          <p className="t-lead max-w-[720px] text-stone">
            <span className="font-semibold text-ink">Not for everyone. </span>
            {s.notFor}
          </p>
        </div>
      </section>
      <section className="section-y bg-white">
        <div className="wrap grid items-start gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="flex flex-col gap-8">
            <h2 className="t-h3">Two questions we always hear</h2>
            <Accordion items={s.questions} tone="bg-paper" />
          </div>
          <div className="flex flex-col gap-8">
            <h2 className="t-h3">See it built</h2>
            <article className="group relative flex flex-col gap-4">
              <div className="relative aspect-[4/3] overflow-hidden rounded-card bg-paper">
                <Photo name={project.photo} alt={project.alt} position={project.cardPosition} sizes="(width >= 1366px) 680px, (width >= 1024px) 50vw, 94vw" />
              </div>
              <h3 className="t-h4">
                <Link to={projectPath(project)} className="after:absolute after:inset-0">
                  {project.name}
                </Link>
              </h3>
              <p className="text-stone">{project.line}</p>
            </article>
          </div>
        </div>
        <div className="wrap mt-12 flex flex-wrap items-center justify-between gap-6 border-t border-ink/12 pt-8">
          <ConceptNote>Concept content: fees and times are examples and not an offer.</ConceptNote>
          <ButtonLink to={servicePath(next)} tone="outline">
            {next.name}
          </ButtonLink>
        </div>
      </section>
    </article>
  );
}
