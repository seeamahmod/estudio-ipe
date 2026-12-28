import { PageHead } from "../components/PageHead";
import { Photo } from "../components/Photo";
import { ButtonLink, ConceptNote, SectionHead } from "../components/ui";
import { leads, others, partners, type Person } from "../data/team";

const Card = ({ person: p, sizes, tall }: { person: Person; sizes: string; tall?: boolean }) => (
  <li className="flex flex-col gap-5">
    <div className={`relative overflow-hidden rounded-card bg-paper ${tall ? "aspect-[4/5]" : "aspect-[5/6]"}`}>
      <Photo name={p.photo} alt={`Portrait of ${p.name}`} sizes={sizes} />
    </div>
    <div className="flex flex-col gap-2">
      <h3 className="t-h4">{p.name}</h3>
      <p className="t-label font-medium text-bark">{p.role}</p>
      <p className="text-stone">{p.line}</p>
      <p className="t-small text-stone">
        <span className="font-semibold text-ink">Favourite shade: </span>
        {p.shade}
      </p>
    </div>
  </li>
);

export const TeamPage = () => (
  <>
    <PageHead label="Team" title="Architects, gardeners and one band saw" lead="Two partners, six leads and eight colleagues. A partner leads every project, and you will know the rest of us by first name within a month." />
    <section aria-label="Partners" className="bg-white pb-20 lg:pb-30">
      <ul className="wrap grid gap-10 md:grid-cols-2 md:gap-6">
        {partners.map((p) => (
          <Card key={p.name} person={p} tall sizes="(width >= 1366px) 648px, (width >= 768px) 50vw, 94vw" />
        ))}
      </ul>
    </section>
    <section className="section-y bg-paper">
      <div className="wrap flex flex-col gap-10 lg:gap-16">
        <SectionHead label="Leads" title="The people who answer your calls" />
        <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {leads.map((p) => (
            <Card key={p.name} person={p} sizes="(width >= 1366px) 424px, (width >= 1024px) 32vw, (width >= 640px) 48vw, 94vw" />
          ))}
        </ul>
      </div>
    </section>
    <section className="section-y bg-white">
      <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,424px)_minmax(0,1fr)] lg:gap-20">
        <div className="flex flex-col items-start gap-6">
          <h2 className="t-h2">And at the long table</h2>
          <p className="t-lead text-stone">Eight more people draw, plant, glue and keep the calendar honest.</p>
          <ButtonLink to="/visit" tone="outline">
            Visit us
          </ButtonLink>
        </div>
        <div className="flex flex-col gap-8">
          <ul className="border-t border-ink/12">
            {others.map((o) => (
              <li key={o.name} className="t-label flex justify-between gap-6 border-b border-ink/12 py-[18px]">
                <span className="font-semibold">{o.name}</span>
                <span className="text-right text-stone">{o.role}</span>
              </li>
            ))}
          </ul>
          <ConceptNote>Concept content: these people are invented and the portraits are stock photos.</ConceptNote>
        </div>
      </div>
    </section>
  </>
);
