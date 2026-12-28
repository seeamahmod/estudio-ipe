import { Link } from "react-router-dom";
import { contact, footerNav } from "../data/nav";
import { Logo } from "./Logo";

export const Footer = () => (
  <footer data-section="10" className="border-t border-ink/10 bg-white py-16 lg:py-20">
    <div className="wrap flex flex-col gap-12 lg:gap-16">
      <div className="grid grid-cols-[2fr_3fr] gap-x-6 gap-y-10 md:grid-cols-3 lg:grid-cols-[424fr_275fr_275fr_275fr]">
        <div className="col-span-2 flex flex-col items-start gap-4 md:col-span-3 lg:col-span-1">
          <Logo />
          <p className="text-stone">{contact.address}</p>
        </div>
        {footerNav.map((group) => (
          <nav key={group.title} aria-label={group.title} className="flex flex-col gap-2 lg:gap-3.5">
            <p className="t-small font-semibold text-stone">{group.title}</p>
            <ul className="flex flex-col lg:gap-3.5">
              {group.links.map((l) => (
                <li key={l.label}>
                  <Link to={l.to} className="inline-flex min-h-11 items-center lg:min-h-0">
                    <span className="link-line">{l.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="t-small flex flex-col justify-between gap-x-10 gap-y-3 border-t border-ink/10 pt-6 text-stone lg:flex-row">
        <p>© 2026 Estúdio Ipê Arquitetura Ltda.</p>
        <p className="lg:mr-auto">Concept website, not a real architecture practice. People, projects and figures are invented. Designed and developed by Seeam.</p>
        <p className="whitespace-nowrap">
          <Link to="/privacy" className="inline-block py-2 lg:py-0"><span className="link-line">Privacy</span></Link>
          {" · "}
          <Link to="/cookies" className="inline-block py-2 lg:py-0"><span className="link-line">Cookies</span></Link>
        </p>
      </div>
    </div>
  </footer>
);
