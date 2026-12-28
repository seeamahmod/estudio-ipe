import { Link } from "react-router-dom";
import { ArrowUpRightIcon } from "../components/icons";
import { PageHead } from "../components/PageHead";
import { Photo } from "../components/Photo";
import { ButtonLink, ConceptNote } from "../components/ui";
import { servicePath, services } from "../data/services";
import { Cta } from "../sections/Cta";

export const ServicesPage = () => (
  <>
    <PageHead label="Services" title="Eight ways to work with an architecture studio" lead="From a ten page study to a house with its garden and its table. Every service has a clear start, a clear end and a fee agreed before we begin.">
      <ButtonLink to="/method" tone="outline">
        How we work
      </ButtonLink>
    </PageHead>
    <section aria-label="All services" className="bg-white pb-20 lg:pb-30">
      <div className="wrap flex flex-col gap-10">
        <ol className="border-t border-ink/12">
          {services.map((s) => (
            <li key={s.slug} className="group relative grid items-center gap-5 border-b border-ink/12 py-6 md:grid-cols-[200px_minmax(0,1fr)] md:gap-8 lg:grid-cols-[240px_minmax(0,1fr)_300px_52px] lg:py-8">
              <div className="relative aspect-[16/10] overflow-hidden rounded-item bg-paper md:aspect-[4/3]">
                <Photo name={s.photo} alt="" sizes="(width >= 768px) 260px, 94vw" className="transition-transform duration-1000 ease-out-soft group-hover:scale-105" />
              </div>
              <div className="flex flex-col gap-3">
                <h2 className="t-h3">
                  <Link to={servicePath(s)} className="after:absolute after:inset-0">
                    {s.name}
                  </Link>
                </h2>
                <p className="max-w-[560px] text-stone">{s.line}</p>
              </div>
              <dl className="t-small grid grid-cols-2 gap-4 md:col-start-2 lg:col-start-auto lg:grid-cols-1 lg:gap-3">
                <div>
                  <dt className="text-stone">Fee</dt>
                  <dd className="font-semibold">{s.fee}</dd>
                </div>
                <div>
                  <dt className="text-stone">Time</dt>
                  <dd className="font-semibold">{s.time}</dd>
                </div>
              </dl>
              <span aria-hidden="true" className="hidden size-13 place-items-center rounded-full bg-paper transition-colors duration-300 group-hover:bg-sun lg:grid">
                <ArrowUpRightIcon size={18} />
              </span>
            </li>
          ))}
        </ol>
        <ConceptNote>Concept content: services, fees and times are examples and not an offer.</ConceptNote>
      </div>
    </section>
    <Cta label="Not sure which one?" title="Tell us about the plot. We will name the service." text="Four short steps, no obligation. You see your answers together at the end." />
  </>
);
