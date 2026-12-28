import { Link, useParams } from "react-router-dom";
import { WholePhoto } from "../components/Photo";
import { ButtonLink, Tag } from "../components/ui";
import { photo } from "../data/photos";
import { articleBySlug, articlePath, articles, type Block } from "../data/journal";
import { NotFound } from "./NotFound";

function Part({ block }: { block: Block }) {
  if ("h" in block) return <h2 className="t-h4 mt-6">{block.h}</h2>;
  if ("p" in block) return <p className="t-lead text-stone">{block.p}</p>;
  if ("note" in block) return <p className="t-lead border-l-4 border-sun bg-paper px-6 py-5 font-medium">{block.note}</p>;
  return (
    <ul className="t-lead flex list-disc flex-col gap-2.5 pl-6 text-stone marker:text-sun">
      {block.list.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export function ArticlePage() {
  const { slug } = useParams();
  const a = articleBySlug(slug);
  if (!a) return <NotFound />;
  const at = articles.indexOf(a);
  const more = [1, 2, 3].map((n) => articles[(at + n) % articles.length]);
  const { width, height } = photo(a.photo);

  return (
    <article>
      <header className="page-top bg-white">
        <div className={`wrap grid items-center gap-10 ${height > width ? "lg:grid-cols-[minmax(0,1fr)_minmax(0,440px)]" : "lg:grid-cols-[minmax(0,1fr)_minmax(0,600px)]"} lg:gap-16`}>
          <div className="flex flex-col items-start gap-6">
            <Tag>{a.topic}</Tag>
            <h1 className="t-h1">{a.title}</h1>
            <p className="t-lead text-stone">{a.lead}</p>
            <p className="t-small text-stone">
              <span className="font-semibold text-ink">{a.author}</span> · <time dateTime={a.iso}>{a.date}</time> · {a.minutes} min
            </p>
          </div>
          <WholePhoto name={a.photo} alt={a.alt} priority sizes="(width >= 1024px) 600px, 94vw" />
        </div>
      </header>
      <div className="bg-white py-14 lg:py-20">
        <div className="wrap">
          <div className="mx-auto flex max-w-[720px] flex-col gap-5">
            {a.body.map((block, i) => (
              <Part key={i} block={block} />
            ))}
            {a.sources && (
              <aside aria-label="Sources" className="mt-6 border-t border-ink/12 pt-6">
                <h2 className="t-small font-semibold">Read more</h2>
                <ul className="mt-2 flex flex-col gap-1">
                  {a.sources.map((s) => (
                    <li key={s.url}>
                      <a href={s.url} target="_blank" rel="noopener noreferrer" className="prose-link inline-block py-1">
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </aside>
            )}
            <ButtonLink to={a.next.to} className="mt-6 self-start max-sm:w-full">
              {a.next.label}
            </ButtonLink>
          </div>
        </div>
      </div>
      <nav aria-label="More articles" className="section-y bg-paper">
        <div className="wrap flex flex-col gap-8">
          <h2 className="t-h3">Keep reading</h2>
          <ul className="grid gap-4 md:grid-cols-3 lg:gap-6">
            {more.map((m) => (
              <li key={m.slug} className="relative flex flex-col gap-3 rounded-card bg-white p-6 transition-transform duration-500 ease-out-soft hover:-translate-y-1 lg:p-8">
                <span className="t-small font-medium text-bark">{m.topic}</span>
                <h3 className="t-h4">
                  <Link to={articlePath(m)} className="after:absolute after:inset-0">
                    {m.title}
                  </Link>
                </h3>
                <p className="t-small mt-auto text-stone">{m.minutes} min</p>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </article>
  );
}
