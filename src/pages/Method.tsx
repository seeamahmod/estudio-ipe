import { PageHead } from "../components/PageHead";
import { WholePhoto } from "../components/Photo";
import { ButtonLink, ConceptNote, Eyebrow } from "../components/ui";
import { phases, seasons } from "../data/method";
import { Cta } from "../sections/Cta";

export const MethodPage = () => (
  <>
    <PageHead label="How we work" title="Six phases, from the first compass to the first summer" lead="Every phase ends with something you can hold, and with a point where you may stop. The Portuguese names are the ones you will see on the papers." />
    <section aria-label="Phases" className="bg-white pb-20 lg:pb-30">
      <div className="wrap grid items-start gap-12 lg:grid-cols-[minmax(0,424px)_minmax(0,1fr)] lg:gap-20">
        <WholePhoto name="model-room" alt="Model maker drawing among many small card buildings" priority sizes="(width >= 1024px) 424px, 94vw" className="lg:sticky lg:top-28" />
        <ol className="flex flex-col">
          {phases.map((p, i) => (
            <li key={p.title} className={`grid gap-5 py-8 lg:py-10 ${i ? "border-t border-ink/14" : "lg:pt-0"} md:grid-cols-[72px_minmax(0,1fr)]`}>
              <span aria-hidden="true" className="font-display text-[40px] leading-none font-medium tracking-[-0.03em] text-sun">
                0{i + 1}
              </span>
              <div className="flex flex-col gap-5">
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                  <h2 className="t-h3">{p.title}</h2>
                  <p className="t-label font-medium text-stone">{p.time}</p>
                </div>
                <p lang="pt-BR" className="t-label font-medium text-bark">
                  {p.local}
                </p>
                <p className="t-lead text-stone">{p.text}</p>
                <div className="grid gap-5 rounded-item bg-paper p-5 sm:grid-cols-2 lg:p-6">
                  <div>
                    <h3 className="t-small font-semibold">You get</h3>
                    <ul className="mt-2 text-stone">
                      {p.get.map((g) => (
                        <li key={g}>{g}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="t-small font-semibold">You do</h3>
                    <p className="mt-2 text-stone">{p.you}</p>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
    <section className="section-y on-dark bg-jungle text-white">
      <div className="wrap flex flex-col gap-10 lg:gap-16">
        <div className="grid items-end gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,440px)] lg:gap-16">
          <div className="flex flex-col gap-5">
            <Eyebrow tone="text-sage">Climate method</Eyebrow>
            <h2 className="t-h2">One house, four seasons in São Paulo</h2>
          </div>
          <p className="t-lead text-sage">We test each plan against the year before we talk about its looks. This is what a good roof edge does from month to month.</p>
        </div>
        <ol className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {seasons.map((s) => (
            <li key={s.name} className="flex flex-col gap-4 border-t border-white/16 pt-6">
              <h3 className="t-h4 text-sun">{s.name}</h3>
              <p className="t-small font-medium">{s.months}</p>
              <dl className="flex flex-col gap-2 text-sage">
                <div>
                  <dt className="inline font-semibold text-white">Sun: </dt>
                  <dd className="inline">{s.sun}</dd>
                </div>
                <div>
                  <dt className="inline font-semibold text-white">Rain: </dt>
                  <dd className="inline">{s.rain}</dd>
                </div>
              </dl>
              <p>{s.house}</p>
            </li>
          ))}
        </ol>
        <ButtonLink to="/shade-guide" tone="sun" className="self-start">
          Try the shade guide
        </ButtonLink>
      </div>
    </section>
    <section className="bg-white pt-14">
      <div className="wrap">
        <ConceptNote>Concept content: phase times are examples. How long an approval takes depends on the city and on your plot.</ConceptNote>
      </div>
    </section>
    <Cta />
  </>
);
