import { WholePhoto } from "../components/Photo";
import { PageHead } from "../components/PageHead";
import { ButtonLink, ConceptNote, FactList, SectionHead } from "../components/ui";
import { studioFacts } from "../data/home";
import { Cta } from "../sections/Cta";

const years = [
  { year: "2009", text: "Helena and Rafael leave the schools programme and rent two rooms above a bakery in Vila Madalena." },
  { year: "2013", text: "Sônia moves in with her band saw. From now on every project has a model before it has a name." },
  { year: "2018", text: "Biblioteca do Lago opens in Brasília, the first public building of the studio." },
  { year: "2021", text: "Edifício Cobogó is finished three streets away. The studio takes the ground floor next door." },
  { year: "2026", text: "Sixteen people, one long table, and a rule that nobody eats lunch in front of a screen." },
];

const habits = [
  { title: "We draw at noon", text: "On site and on paper. If a room works at noon in February, it works." },
  { title: "Models travel by bus", text: "Small enough for a lap. Clients keep them, and children move into them first." },
  { title: "Every drawing has a tree", text: "With its real width in ten years, not the width it had at the nursery." },
];

export const StudioPage = () => (
  <>
    <PageHead label="The studio" title="Sixteen people who argue about shade" lead="Architects, landscape designers and model makers share one room in Vila Madalena. The door to the terrace is open from September to May." />
    <section className="bg-white pb-20 lg:pb-30">
      <div className="wrap grid items-end gap-6 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <WholePhoto name="studio-greenhouse" alt="Studio with a long table, tall windows, shelves and many plants" priority sizes="(width >= 1366px) 780px, (width >= 768px) 60vw, 94vw" />
        <div className="flex flex-col gap-6">
          <p className="t-lead text-stone">The founders met while repairing public schools across the state of São Paulo. The budgets were small, the classrooms were hot, and a roof edge or a row of trees often did more than a new machine. That lesson became the studio.</p>
          <WholePhoto name="model-table" alt="Two model makers leaning over card models by a large window" sizes="(width >= 1366px) 520px, (width >= 768px) 40vw, 94vw" />
        </div>
      </div>
    </section>
    <section className="section-y bg-paper">
      <div className="wrap flex flex-col gap-10 lg:gap-16">
        <SectionHead label="Since 2009" title="How two rooms became one long table" />
        <ol className="grid gap-8 md:grid-cols-2 lg:grid-cols-5 lg:gap-6">
          {years.map((y) => (
            <li key={y.year} className="flex flex-col gap-3 border-t border-ink/14 pt-5">
              <span className="font-display text-[40px] leading-none font-medium tracking-[-0.03em]">{y.year}</span>
              <p className="text-stone">{y.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
    <section className="section-y bg-white">
      <div className="wrap grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,536px)] lg:gap-20">
        <div className="flex flex-col gap-10">
          <h2 className="t-h2">Three habits of the house</h2>
          <ul className="flex flex-col gap-7">
            {habits.map((h) => (
              <li key={h.title} className="flex flex-col gap-2">
                <h3 className="t-h4">{h.title}</h3>
                <p className="t-lead max-w-[560px] text-stone">{h.text}</p>
              </li>
            ))}
          </ul>
          <FactList facts={studioFacts} />
          <div className="flex flex-wrap gap-3">
            <ButtonLink to="/team">Meet the team</ButtonLink>
            <ButtonLink to="/visit" tone="outline">
              Visit the studio
            </ButtonLink>
          </div>
          <ConceptNote>Concept content: the studio, its people and its history are invented. It is not a registered practice.</ConceptNote>
        </div>
        <WholePhoto name="partners" alt="Helena Prado and Rafael Souza leaning over plans and a white model" sizes="(width >= 1024px) 536px, 94vw" />
      </div>
    </section>
    <Cta label="Come by" title="The coffee is on, the terrace is in the shade." text="Visits are on Tuesdays, Wednesdays and Thursdays. Bring a plan, a photo or only a question." />
  </>
);
