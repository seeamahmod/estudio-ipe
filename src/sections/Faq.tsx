import { Accordion } from "../components/Accordion";
import { Eyebrow } from "../components/ui";
import { homeQuestions } from "../data/faq";

export const Faq = () => (
  <section data-section="08" className="section-y bg-paper">
    <div className="wrap flex flex-col gap-10 lg:gap-16">
      <div className="flex flex-col items-center gap-5">
        <Eyebrow>FAQ</Eyebrow>
        <h2 className="t-h2 max-w-[760px] text-center">Questions about working with an architect in Brazil</h2>
      </div>
      <div className="mx-auto w-full max-w-[864px]">
        <Accordion items={homeQuestions} />
      </div>
    </div>
  </section>
);
