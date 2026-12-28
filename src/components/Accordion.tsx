import { useId, useState } from "react";
import { MinusIcon, PlusIcon } from "./icons";

export type Question = { q: string; a: string };

/** Questions that open one at a time. */
export function Accordion({ items, first = 0, tone = "bg-white" }: { items: readonly Question[]; first?: number; tone?: "bg-white" | "bg-paper" }) {
  const id = useId();
  const [open, setOpen] = useState(first);
  return (
    <ul className="flex flex-col gap-3">
      {items.map((item, i) => {
        const on = open === i;
        return (
          <li key={item.q} className={`rounded-item ${tone}`}>
            <h3>
              <button
                type="button"
                id={`${id}-q${i}`}
                aria-expanded={on}
                aria-controls={`${id}-a${i}`}
                onClick={() => setOpen(on ? -1 : i)}
                className="t-h5 flex w-full items-center justify-between gap-6 rounded-item p-5 text-left max-md:text-[19px] max-md:leading-[25px] md:py-6 md:pr-6 md:pl-7"
              >
                {item.q}
                <span className={`grid size-10 shrink-0 place-items-center rounded-full transition-colors duration-300 ${on ? "bg-sun" : tone === "bg-white" ? "bg-paper" : "bg-white"}`}>
                  {on ? <MinusIcon size={16} /> : <PlusIcon size={16} />}
                </span>
              </button>
            </h3>
            <div id={`${id}-a${i}`} role="region" aria-labelledby={`${id}-q${i}`} inert={!on} className={`grid transition-[grid-template-rows,margin,visibility] duration-500 ease-out-soft ${on ? "-mt-3 grid-rows-[1fr]" : "invisible grid-rows-[0fr]"}`}>
              <div className="overflow-hidden">
                <p className="px-5 pb-6 text-stone md:pr-6 md:pl-7">{item.a}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
