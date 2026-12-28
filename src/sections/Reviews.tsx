import { Photo } from "../components/Photo";
import { SectionHead } from "../components/ui";
import { reviews } from "../data/home";

const Who = ({ name, role }: { name: string; role: string }) => (
  <figcaption className="flex flex-col gap-0.5">
    <span className="t-label font-semibold">{name}</span>
    <span className="t-small text-stone">{role}</span>
  </figcaption>
);

export const Reviews = () => (
  <section data-section="06" className="section-y bg-paper">
    <div className="wrap flex flex-col gap-10 lg:gap-16">
      <SectionHead label="Client words" title="What it is like to build with Estúdio Ipê" />
      <div data-stagger className="grid gap-4 lg:grid-cols-[minmax(0,872fr)_minmax(0,424fr)] lg:gap-6">
        <figure className="flex flex-col gap-6 rounded-card bg-white p-5 md:flex-row md:items-center md:gap-8 md:p-6 md:pr-10">
          <div className="relative aspect-square shrink-0 overflow-hidden rounded-tag md:aspect-auto md:h-[340px] md:w-[280px]">
            <Photo name="mariana" alt="Mariana Costa smiling on her veranda" sizes="(width >= 768px) 340px, 90vw" />
          </div>
          <div className="flex flex-col gap-6">
            <blockquote className="font-display text-[22px] leading-[1.3] font-medium tracking-[-0.02em] md:text-[24px] desk:text-[28px] desk:leading-[36px]">{reviews.lead.quote}</blockquote>
            <Who name={reviews.lead.name} role={reviews.lead.role} />
          </div>
        </figure>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-1 lg:gap-6">
          {reviews.small.map((r) => (
            <figure key={r.name} className="flex flex-col justify-center gap-4 rounded-card bg-white p-6 lg:p-7">
              <blockquote className="t-lead font-medium">{r.quote}</blockquote>
              <Who name={r.name} role={r.role} />
            </figure>
          ))}
        </div>
      </div>
    </div>
  </section>
);
