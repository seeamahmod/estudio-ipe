import { useState } from "react";
import { Link } from "react-router-dom";
import { PageHead } from "../components/PageHead";
import { Photo } from "../components/Photo";
import { ConceptNote, Tag } from "../components/ui";
import { articlePath, articles } from "../data/journal";

const topics = ["", ...new Set(articles.map((a) => a.topic))];

export function JournalPage() {
  const [topic, setTopic] = useState("");
  const [lead, ...rest] = articles;
  const shown = topic ? articles.filter((a) => a.topic === topic) : rest;
  return (
    <>
      <PageHead label="Journal" title="Notes on heat, rain and paperwork" lead="Short articles from the long table. Practical, sometimes opinionated, always checked against the sun." />
      <section aria-label="Articles" className="bg-white pb-20 lg:pb-30">
        <div className="wrap flex flex-col gap-10 lg:gap-14">
          <div role="group" aria-label="Filter articles by topic" className="flex flex-wrap gap-2">
            {topics.map((t) => (
              <button key={t} type="button" aria-pressed={topic === t} onClick={() => setTopic(t)} className={`t-label min-h-11 rounded-pill px-5 font-medium transition-colors duration-300 ${topic === t ? "bg-jungle text-white" : "bg-paper hover:bg-ink/10"}`}>
                {t || "All"}
              </button>
            ))}
          </div>
          {!topic && (
            <article className="group relative grid items-center gap-6 rounded-panel bg-paper p-4 md:p-6 lg:grid-cols-[minmax(0,560px)_minmax(0,1fr)] lg:gap-14 lg:pr-14">
              <div className="relative aspect-square overflow-hidden rounded-item">
                <Photo name={lead.photo} alt={lead.alt} priority sizes="(width >= 1024px) 560px, 92vw" />
              </div>
              <div className="flex flex-col items-start gap-5 px-2 pb-4">
                <Tag tone="bg-white">{lead.topic}</Tag>
                <h2 className="t-h2">
                  <Link to={articlePath(lead)} className="after:absolute after:inset-0">
                    {lead.title}
                  </Link>
                </h2>
                <p className="t-lead text-stone">{lead.lead}</p>
                <p className="t-small text-stone">
                  {lead.author} · {lead.date} · {lead.minutes} min
                </p>
              </div>
            </article>
          )}
          <ul className="border-t border-ink/12">
            {shown.map((a) => (
              <li key={a.slug} className="group relative grid grid-cols-[96px_minmax(0,1fr)] items-center gap-5 border-b border-ink/12 py-6 md:grid-cols-[180px_minmax(0,1fr)] md:gap-8 lg:grid-cols-[200px_minmax(0,1fr)_200px]">
                <div className="relative aspect-square self-start overflow-hidden rounded-item bg-paper md:aspect-[4/3]">
                  <Photo name={a.photo} alt="" sizes="(width >= 768px) 280px, 160px" className="transition-transform duration-1000 ease-out-soft group-hover:scale-105" />
                </div>
                <div className="flex flex-col gap-2">
                  <h2 className="t-h4">
                    <Link to={articlePath(a)} className="after:absolute after:inset-0">
                      {a.title}
                    </Link>
                  </h2>
                  <p className="max-w-[640px] text-stone max-md:hidden">{a.lead}</p>
                  <p className="t-small text-stone lg:hidden">
                    {a.topic} · {a.minutes} min
                  </p>
                </div>
                <p className="t-small text-right text-stone max-lg:hidden">
                  <span className="font-semibold text-ink">{a.topic}</span>
                  <br />
                  {a.date}
                </p>
              </li>
            ))}
          </ul>
          <ConceptNote>The authors are invented. Facts about laws, standards and plants were checked in December 2026 and may change.</ConceptNote>
        </div>
      </section>
    </>
  );
}
