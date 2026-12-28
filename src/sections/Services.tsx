import { useRef, useState, type KeyboardEvent } from "react";
import { Link } from "react-router-dom";
import { Photo } from "../components/Photo";
import { ButtonLink, Checklist, Eyebrow } from "../components/ui";
import { homeServices, servicePath } from "../data/services";

export function Services() {
  const [open, setOpen] = useState(0);
  const tabs = useRef<HTMLDivElement>(null);

  const onKey = (e: KeyboardEvent) => {
    const last = homeServices.length - 1;
    const to = { ArrowRight: open === last ? 0 : open + 1, ArrowLeft: open === 0 ? last : open - 1, Home: 0, End: last }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    setOpen(to);
    (tabs.current!.children[to] as HTMLElement).focus();
  };

  return (
    <section data-section="05" className="section-y bg-white">
      <div className="wrap flex flex-col gap-10 lg:gap-16">
        <div className="flex flex-col items-center gap-5">
          <Eyebrow>What we design</Eyebrow>
          <h2 className="t-h2 max-w-[720px] text-center">Four kinds of projects, one way of working</h2>
          <div ref={tabs} role="tablist" aria-label="Kinds of projects" onKeyDown={onKey} className="grid gap-1 rounded-pill bg-paper p-1 max-sm:w-full max-sm:grid-cols-2 sm:flex">
            {homeServices.map((s, i) => (
              <button
                key={s.slug}
                type="button"
                role="tab"
                id={`tab-${s.slug}`}
                aria-selected={i === open}
                aria-controls={`panel-${s.slug}`}
                tabIndex={i === open ? 0 : -1}
                onClick={() => setOpen(i)}
                className={`t-label rounded-[22px] px-5 py-2.5 font-medium transition-colors duration-300 ${i === open ? "bg-jungle text-white" : "hover:bg-white"}`}
              >
                {s.tab}
              </button>
            ))}
          </div>
        </div>
        <div data-reveal className="grid">
          {homeServices.map((s, i) => (
            <div
              key={s.slug}
              role="tabpanel"
              id={`panel-${s.slug}`}
              aria-labelledby={`tab-${s.slug}`}
              inert={i !== open}
              aria-hidden={i !== open}
              className={`col-start-1 row-start-1 grid items-center gap-8 rounded-panel bg-paper p-4 transition-opacity duration-500 md:p-6 lg:grid-cols-[minmax(0,552fr)_minmax(0,640fr)] lg:gap-12 lg:pl-10 desk:pl-14 ${i === open ? "" : "pointer-events-none opacity-0"}`}
            >
              <div className={`flex flex-col items-start gap-6 max-lg:px-2 max-lg:pb-2 max-lg:order-2 ${i === open ? "animate-[panel-in_.6s_var(--ease-out-soft)]" : ""}`}>
                <h3 className="t-h3">
                  <Link to={servicePath(s)} className="link-line">
                    {s.name}
                  </Link>
                </h3>
                <p className="t-lead text-stone">{s.line}</p>
                <Checklist items={s.includes} />
                <ButtonLink to={`/start?kind=${s.slug}`}>{s.cta}</ButtonLink>
              </div>
              <div data-scale className="relative aspect-[640/460] w-full overflow-hidden rounded-item lg:aspect-auto lg:h-[460px]">
                <Photo name={s.photo} alt={s.alt} sizes="(width >= 1366px) 640px, (width >= 1024px) 48vw, 90vw" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
