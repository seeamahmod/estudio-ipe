import { Link, useParams } from "react-router-dom";
import { NoonDrawing } from "../components/NoonDrawing";
import { WholePhoto } from "../components/Photo";
import { ProjectCard } from "../components/ProjectCard";
import { Checklist, ConceptNote, Eyebrow, FactRow, Tag } from "../components/ui";
import { photo } from "../data/photos";
import { projectBySlug, projects, type Project } from "../data/projects";
import { cities, days, noonShade } from "../lib/shade";
import { NotFound } from "./NotFound";

/** A wide photo runs under the title, a tall one stands beside it. Neither is cropped. */
function Opening({ project: p }: { project: Project }) {
  const { width, height } = photo(p.photo);
  const tall = height > width;
  return (
    <section className="page-top bg-white">
      <div className={`wrap grid gap-10 ${tall ? "items-center lg:grid-cols-[minmax(0,1fr)_minmax(0,560px)] lg:gap-20" : ""}`}>
        <div className={tall ? "flex flex-col items-start gap-6" : "grid items-end gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,520px)] lg:gap-16"}>
          <div className="flex flex-col items-start gap-5">
            <Tag>
              {p.kind} · {p.year}
            </Tag>
            <h1 className="t-h1">{p.name}</h1>
            <p className="t-lead font-medium text-stone">{p.place}</p>
          </div>
          <div className="flex w-full flex-col gap-8">
            <p className="t-lead text-stone">{p.intro}</p>
            <FactRow facts={p.facts} />
          </div>
        </div>
        <WholePhoto name={p.photo} alt={p.alt} priority sizes={tall ? "(width >= 1024px) 560px, 94vw" : "(width >= 1366px) 1320px, 94vw"} />
      </div>
    </section>
  );
}

/** The same roof edge at noon on three days of the year. */
function NoonShade({ project: p }: { project: Project }) {
  const { facade, roof, wall, note } = p.section;
  const city = cities.find((c) => c.id === p.section.city)!;
  return (
    <section aria-labelledby="noon" className="section-y bg-paper">
      <div className="wrap flex flex-col gap-10 lg:gap-14">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,440px)] lg:items-end lg:gap-16">
          <div className="flex flex-col gap-5">
            <Eyebrow>Noon shade</Eyebrow>
            <h2 id="noon" className="t-h2">
              The roof edge through the year
            </h2>
          </div>
          <p className="t-lead text-stone">{note}</p>
        </div>
        <ul className="grid gap-4 md:grid-cols-3 lg:gap-6">
          {days.map((d) => {
            const { height, faced, shade } = noonShade(city.lat, d.sun, facade, roof, wall);
            const result = !faced ? "The sun stands behind the house" : shade >= wall ? "The whole wall is in shade" : `${shade.toFixed(1)} m of ${wall.toFixed(1)} m in shade`;
            return (
              <li key={d.id} className="flex flex-col gap-4 rounded-card bg-white p-5 lg:p-6">
                <NoonDrawing lat={city.lat} sun={d.sun} facade={facade} roof={roof} wall={wall} small label={`${d.name}: ${result}`} />
                <div>
                  <h3 className="t-h5">{d.name}</h3>
                  <p className="text-stone">
                    {result}. Sun at {Math.round(height)}°.
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
        <p className="t-small text-stone">
          Worked out for the latitude of {city.name}, at solar noon.{" "}
          <Link to="/shade-guide" className="prose-link">
            Try it with your own roof
          </Link>
        </p>
      </div>
    </section>
  );
}

export function ProjectPage() {
  const { slug } = useParams();
  const p = projectBySlug(slug);
  if (!p) return <NotFound />;
  const at = projects.indexOf(p);
  const others = [1, 2].map((n) => projects[(at + n) % projects.length]);

  return (
    <article>
      <Opening project={p} />
      <section className="section-y bg-white">
        <div className="wrap grid gap-10 md:grid-cols-2 lg:gap-20">
          {[
            { h: "The climate", t: p.climate },
            { h: `The answer: ${p.strategy.toLowerCase()}`, t: p.shade },
          ].map((b) => (
            <div key={b.h} className="flex flex-col gap-5 border-t border-ink/14 pt-7">
              <h2 className="t-h3">{b.h}</h2>
              <p className="t-lead text-stone">{b.t}</p>
            </div>
          ))}
        </div>
      </section>
      <NoonShade project={p} />
      <section className="section-y bg-white">
        <div className="wrap grid items-start gap-10 lg:grid-cols-2 lg:gap-20">
          <div className="flex flex-col gap-6">
            <h2 className="t-h3">Materials</h2>
            <dl className="border-t border-ink/12">
              {p.materials.map((m) => (
                <div key={m.name} className="grid gap-1 border-b border-ink/12 py-5 sm:grid-cols-2 sm:gap-6">
                  <dt className="font-semibold">{m.name}</dt>
                  <dd className="text-stone">{m.why}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="flex flex-col gap-6">
            <h2 className="t-h3">Planting</h2>
            <Checklist items={p.planting} />
            <div className="mt-2 flex flex-col gap-3 rounded-card bg-paper p-6 lg:p-8">
              <h3 className="t-h5">What we would do differently</h3>
              <p className="text-stone">{p.lesson}</p>
            </div>
          </div>
        </div>
      </section>
      <section aria-label={`More photos of ${p.name}`} className="bg-white pb-20 lg:pb-30">
        <div className="wrap grid items-start gap-10 md:grid-cols-2 md:gap-6">
          {p.gallery.map((g, i) => (
            <figure key={g.photo} className={`flex flex-col gap-3 ${i ? "md:mt-20" : ""}`}>
              <WholePhoto name={g.photo} alt={g.alt} sizes="(width >= 768px) 648px, 94vw" />
              <figcaption className="text-stone">{g.caption}</figcaption>
            </figure>
          ))}
        </div>
        <div className="wrap mt-10">
          <ConceptNote>Concept content: this project, its owners and its figures are invented. Photos show other places or were made for the design.</ConceptNote>
        </div>
      </section>
      <section className="section-y bg-paper">
        <div className="wrap flex flex-col gap-10">
          <h2 className="t-h2">Next in the list</h2>
          <div className="grid gap-x-6 gap-y-12 md:grid-cols-2">
            {others.map((o) => (
              <ProjectCard key={o.slug} project={o} heading="h3" sizes="(width >= 1366px) 648px, (width >= 768px) 50vw, 94vw" />
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}
