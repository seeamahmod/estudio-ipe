import { Photo } from "../components/Photo";
import { ButtonLink, Eyebrow, FactList } from "../components/ui";
import { studioFacts } from "../data/home";

export const Studio = () => (
  <section data-section="07" className="section-y bg-white">
    <div className="wrap grid items-center gap-10 lg:grid-cols-[minmax(0,536fr)_minmax(0,704fr)] lg:gap-12 desk:gap-20">
      <div data-parallax="0.3" className="relative aspect-[536/640] overflow-hidden rounded-card lg:aspect-auto lg:h-[640px]">
        <Photo name="partners" alt="Helena Prado and Rafael Souza leaning over plans and a white model" sizes="(width >= 1366px) 540px, (width >= 1024px) 44vw, 94vw" />
      </div>
      <div className="flex flex-col items-start gap-7">
        <Eyebrow>The studio</Eyebrow>
        <h2 className="t-h2">Led by Helena Prado and Rafael Souza</h2>
        <p className="t-lead text-stone">Helena and Rafael founded Estúdio Ipê in Vila Madalena in 2009 after working on public schools across São Paulo. Today the studio is 16 architects, landscape designers and model makers.</p>
        <div className="w-full">
          <FactList facts={studioFacts} />
        </div>
        <ButtonLink to="/visit" tone="outline">
          Visit the studio
        </ButtonLink>
      </div>
    </div>
  </section>
);
