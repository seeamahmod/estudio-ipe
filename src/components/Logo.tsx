import { Link } from "react-router-dom";

export const Logo = ({ className = "" }: { className?: string }) => (
  <Link to="/" aria-label="Estúdio Ipê, home" className={`inline-flex items-center gap-2.5 font-display text-[24px] leading-[29px] font-medium tracking-[-0.02em] whitespace-nowrap ${className}`}>
    <span aria-hidden="true" className="size-7 rounded-full bg-sun" />
    Estúdio Ipê
  </Link>
);
