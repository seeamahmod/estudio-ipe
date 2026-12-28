import { Link } from "react-router-dom";
import { PageHead } from "../components/PageHead";
import type { LegalPage as Page } from "../data/legal";

export const LegalPage = ({ page }: { page: Page }) => (
  <>
    <PageHead label="Good to know" title={page.title} lead={page.lead} />
    <div className="bg-white pb-20 lg:pb-30">
      <div className="wrap">
        <div className="border-t border-ink/12">
          {page.parts.map((part) => (
            <section key={part.h} className="grid gap-4 border-b border-ink/12 py-8 lg:grid-cols-[minmax(0,424px)_minmax(0,720px)] lg:gap-20 lg:py-10">
              <h2 className="t-h4">{part.h}</h2>
              <div className="flex flex-col gap-4 text-stone">
                {part.p.map((text) => (
                  <p key={text}>{text}</p>
                ))}
              </div>
            </section>
          ))}
        </div>
        <p className="mt-8 text-stone">
          Checked in December 2026. Questions? Use the{" "}
          <Link to="/contact" className="prose-link">
            contact page
          </Link>
          .
        </p>
      </div>
    </div>
  </>
);
