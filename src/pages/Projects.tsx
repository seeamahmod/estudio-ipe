import { useState } from "react";
import { SelectField } from "../components/Field";
import { PageHead } from "../components/PageHead";
import { ProjectCard } from "../components/ProjectCard";
import { Button, ConceptNote } from "../components/ui";
import { projects, strategies, types } from "../data/projects";
import { Cta } from "../sections/Cta";

const states = [...new Set(projects.map((p) => p.state))].sort();
const options = (values: readonly string[]) => values.map((v) => ({ value: v, label: v }));
const none = { type: "", state: "", strategy: "" };

/* Wide and narrow cards take turns: 7 and 5 columns, then 5 and 7. */
const spans = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-5", "lg:col-span-7"];

export function ProjectsPage() {
  const [filter, setFilter] = useState(none);
  const set = (key: keyof typeof none) => (value: string) => setFilter({ ...filter, [key]: value });
  const found = projects.filter((p) => (!filter.type || p.type === filter.type) && (!filter.state || p.state === filter.state) && (!filter.strategy || p.strategy === filter.strategy));
  const filtered = Object.values(filter).some(Boolean);

  return (
    <>
      <PageHead label="Projects" title="Ten projects and the way each one stays cool" lead="The studio counts 38 built projects. This page shows a selection of ten, from a flat in São Paulo to a school in Recife." />
      <section aria-label="All projects on this page" className="bg-white pb-20 lg:pb-30">
        <div className="wrap flex flex-col gap-10 lg:gap-14">
          <div className="grid items-end gap-4 rounded-panel bg-paper p-5 md:grid-cols-3 md:p-6 lg:grid-cols-[1fr_1fr_1fr_auto]">
            <SelectField label="Type" value={filter.type} onChange={set("type")} options={options(types)} placeholder="All types" />
            <SelectField label="State" value={filter.state} onChange={set("state")} options={options(states)} placeholder="All states" />
            <SelectField label="How it stays cool" value={filter.strategy} onChange={set("strategy")} options={options(strategies)} placeholder="All ways" />
            <p role="status" className="t-label flex h-13 items-center font-medium whitespace-nowrap max-lg:h-auto lg:min-w-[110px] lg:justify-end">
              {found.length} {found.length === 1 ? "project" : "projects"}
            </p>
          </div>
          {found.length > 0 ? (
            <div className="grid gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-y-16">
              {found.map((p, i) => (
                <ProjectCard key={p.slug} project={p} sizes="(width >= 1366px) 760px, (width >= 768px) 56vw, 94vw" className={spans[i % 4]} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-start gap-5 rounded-panel bg-paper p-8 lg:p-14">
              <h2 className="t-h3">Nothing under this roof yet</h2>
              <p className="max-w-[480px] text-stone">None of the ten projects matches all three choices. Remove one, or start again with the full list.</p>
              <Button onClick={() => setFilter(none)}>Show all ten</Button>
            </div>
          )}
          <div className="flex flex-wrap items-center justify-between gap-5">
            <ConceptNote>Concept content: these buildings, their owners and their figures are invented. The places are real.</ConceptNote>
            {filtered && found.length > 0 && (
              <Button tone="outline" arrow={false} onClick={() => setFilter(none)}>
                Clear the filters
              </Button>
            )}
          </div>
        </div>
      </section>
      <Cta />
    </>
  );
}
