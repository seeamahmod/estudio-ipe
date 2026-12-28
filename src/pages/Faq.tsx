import { Accordion } from "../components/Accordion";
import { PageHead } from "../components/PageHead";
import { ConceptNote } from "../components/ui";
import { faqGroups } from "../data/faq";
import { Cta } from "../sections/Cta";

const anchor = (title: string) => title.toLowerCase().replace(/[^a-z]+/g, "-");

export const FaqPage = () => (
  <>
    <PageHead label="Questions" title="Straight answers about building in Brazil" lead="Money, permits, heat and rain. If your question is missing, write to us and it may end up here." />
    <div className="bg-paper py-16 lg:py-24">
      <div className="wrap grid items-start gap-10 lg:grid-cols-[minmax(0,300px)_minmax(0,1fr)] lg:gap-20">
        <nav aria-label="Question groups" className="lg:sticky lg:top-28">
          <ul className="flex flex-wrap gap-2 lg:flex-col lg:gap-0 lg:border-t lg:border-ink/12">
            {faqGroups.map((g) => (
              <li key={g.title} className="lg:border-b lg:border-ink/12">
                <a href={`#${anchor(g.title)}`} className="t-label flex min-h-11 items-center font-medium max-lg:rounded-pill max-lg:bg-white max-lg:px-5 lg:py-3.5">
                  <span className="link-line">{g.title}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex flex-col gap-14">
          {faqGroups.map((g, i) => (
            <section key={g.title} id={anchor(g.title)} aria-labelledby={`${anchor(g.title)}-title`} className="flex flex-col gap-6">
              <h2 id={`${anchor(g.title)}-title`} className="t-h3">
                {g.title}
              </h2>
              <Accordion items={g.items} first={i ? -1 : 0} />
            </section>
          ))}
          <ConceptNote>General information, checked in December 2026. It is not legal advice, and the studio is a concept.</ConceptNote>
        </div>
      </div>
    </div>
    <Cta />
  </>
);
