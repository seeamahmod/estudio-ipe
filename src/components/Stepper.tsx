import { ArrowLeftIcon, ArrowRightIcon } from "./icons";

type Props = { index: number; count: number; what: string; onStep: (index: number) => void; className?: string };

const arrow = "grid size-13 place-items-center rounded-full border border-ink/20 transition-colors duration-300 hover:border-ink";

/** Two round arrows and a counter. Goes round at the ends. */
export function Stepper({ index, count, what, onStep, className = "" }: Props) {
  const go = (by: 1 | -1) => onStep((index + by + count) % count);
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <p aria-live="polite" className="t-small mr-2 font-medium text-stone tabular-nums">
        <span className="sr-only">{what} </span>
        {index + 1} / {count}
      </p>
      <button type="button" aria-label={`Previous ${what.toLowerCase()}`} onClick={() => go(-1)} className={arrow}>
        <ArrowLeftIcon size={18} />
      </button>
      <button type="button" aria-label={`Next ${what.toLowerCase()}`} onClick={() => go(1)} className={arrow}>
        <ArrowRightIcon size={18} />
      </button>
    </div>
  );
}
