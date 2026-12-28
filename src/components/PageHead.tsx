import type { ReactNode } from "react";
import { LeafShadow } from "./LeafShadow";
import { Eyebrow } from "./ui";

type Props = { label: string; title: string; lead?: string; children?: ReactNode; className?: string };

/** Opening of an inner page: one large line of text, with the leaf shadow behind it. */
export const PageHead = ({ label, title, lead, children, className = "bg-white pb-12 lg:pb-16" }: Props) => (
  <section className={`page-top relative ${className}`}>
    <LeafShadow />
    <div className="wrap relative grid items-end gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,440px)] lg:gap-16">
      <div className="flex flex-col gap-5">
        <Eyebrow>{label}</Eyebrow>
        <h1 className="t-h1 max-w-[820px]">{title}</h1>
      </div>
      <div className="flex flex-col items-start gap-6">
        {lead && <p className="t-lead text-stone">{lead}</p>}
        {children}
      </div>
    </div>
  </section>
);
