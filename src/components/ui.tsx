import type { ButtonHTMLAttributes, ReactNode } from "react";
import { Link, type LinkProps } from "react-router-dom";
import { ArrowUpRightIcon, CheckIcon } from "./icons";

const tones = {
  sun: "bg-sun text-ink hover:bg-[color-mix(in_oklab,var(--color-sun),white_22%)]",
  jungle: "bg-jungle text-white hover:bg-[color-mix(in_oklab,var(--color-jungle),white_12%)]",
  outline: "border border-ink/20 text-ink hover:border-ink",
  outlineDark: "border border-white/30 text-white hover:border-white",
  glass: "glass text-white hover:bg-white/28",
};
type Tone = keyof typeof tones;

const button = (tone: Tone, className: string) =>
  `group/btn inline-flex h-13 shrink-0 items-center justify-center gap-2.5 rounded-pill px-6 text-base leading-[1.2] font-semibold whitespace-nowrap transition-colors duration-300 ${tones[tone]} ${className}`;

const Arrow = () => <ArrowUpRightIcon size={16} className="shrink-0 transition-transform duration-300 ease-out-soft group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />;

export const ButtonLink = ({ tone = "jungle", className = "", children, ...rest }: LinkProps & { tone?: Tone }) => (
  <Link className={button(tone, className)} {...rest}>
    {children}
    <Arrow />
  </Link>
);

export const Button = ({ tone = "jungle", className = "", arrow = true, children, type = "button", ...rest }: ButtonHTMLAttributes<HTMLButtonElement> & { tone?: Tone; arrow?: boolean }) => (
  <button type={type} className={button(tone, className)} {...rest}>
    {children}
    {arrow && <Arrow />}
  </button>
);

/** Small label with the yellow dash. */
export const Eyebrow = ({ children, tone = "text-stone", className = "" }: { children: ReactNode; tone?: string; className?: string }) => (
  <p className={`t-small flex items-center gap-2.5 font-medium tracking-[0.02em] ${tone} ${className}`}>
    <span aria-hidden="true" className="h-0.5 w-4 shrink-0 bg-sun" />
    {children}
  </p>
);

export const Tag = ({ children, tone = "bg-paper" }: { children: ReactNode; tone?: string }) => (
  <span className={`t-small inline-flex self-start rounded-tag px-3 py-1.5 font-medium text-ink ${tone}`}>{children}</span>
);

/** Section heading with the small label, and room for a paragraph or button on the right. */
export const SectionHead = ({ label, title, children, width = "max-w-[700px]" }: { label: string; title: ReactNode; children?: ReactNode; width?: string }) => (
  <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
    <div className={`flex flex-col gap-5 ${width}`}>
      <Eyebrow>{label}</Eyebrow>
      <h2 className="t-h2">{title}</h2>
    </div>
    {children}
  </div>
);

export const Checklist = ({ items, className = "gap-[18px]" }: { items: readonly string[]; className?: string }) => (
  <ul className={`flex flex-col ${className}`}>
    {items.map((item) => (
      <li key={item} className="t-label flex gap-2.5">
        <span className="-my-px grid size-6 shrink-0 place-items-center rounded-full bg-sun text-ink">
          <CheckIcon size={12} strokeWidth={2.2} />
        </span>
        {item}
      </li>
    ))}
  </ul>
);

export type Fact = { label: string; value: string };

export const FactRow = ({ facts, className = "" }: { facts: readonly Fact[]; className?: string }) => (
  <dl className={`grid grid-cols-3 gap-3 border-t border-ink/12 pt-5 sm:gap-6 ${className}`}>
    {facts.map((f) => (
      <div key={f.label} className="flex flex-col gap-1">
        <dt className="t-small text-stone">{f.label}</dt>
        <dd className="t-label font-semibold">{f.value}</dd>
      </div>
    ))}
  </dl>
);

export const FactList = ({ facts }: { facts: readonly Fact[] }) => (
  <dl className="border-t border-ink/12">
    {facts.map((f) => (
      <div key={f.label} className="t-label flex justify-between gap-6 border-b border-ink/12 py-[18px]">
        <dt className="text-stone">{f.label}</dt>
        <dd className="text-right font-semibold">{f.value}</dd>
      </div>
    ))}
  </dl>
);

/** Says plainly that people, projects or figures on the page are invented. */
export const ConceptNote = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <p className={`t-small flex max-w-[640px] gap-2.5 text-stone ${className}`}>
    <span aria-hidden="true" className="mt-[9px] h-0.5 w-4 shrink-0 bg-sun" />
    <span>{children}</span>
  </p>
);
