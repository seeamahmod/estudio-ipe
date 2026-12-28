import { useCallback, useEffect, useRef, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { mainNav, moreNav } from "../data/nav";
import { useLenis } from "../lib/motion";
import { MenuIcon } from "./icons";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";
import { ButtonLink } from "./ui";

/** Leaves while reading down the page and comes back as soon as the visitor scrolls up. */
function useHeaderState() {
  const [state, setState] = useState({ hidden: false, raised: false });
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 6 && y > 24) return;
      setState({ hidden: y > last && y > 200, raised: y > 24 });
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return state;
}

/** The pill in the navigation rests on the current page and follows the pointer. */
function NavPill({ over }: { over: boolean }) {
  const { pathname } = useLocation();
  const list = useRef<HTMLUListElement>(null);
  const [box, setBox] = useState<{ x: number; w: number } | null>(null);
  const [hover, setHover] = useState(-1);
  const current = mainNav.findIndex((l) => pathname.startsWith(l.to));
  // On the home page the pill rests on Projects, as in the design.
  const rest = pathname === "/" ? 0 : current;
  const active = hover >= 0 ? hover : rest;

  useEffect(() => {
    const place = () => {
      const item = list.current?.children[active] as HTMLElement | undefined;
      setBox(item ? { x: item.offsetLeft, w: item.offsetWidth } : null);
    };
    place();
    document.fonts.ready.then(place);
  }, [active]);

  const text = (i: number) => {
    if (i === active) return over ? "text-ink" : "text-white";
    return over ? "text-white" : "text-ink";
  };
  const fill = over ? "bg-white" : "bg-jungle";

  return (
    <nav aria-label="Main" className={`hidden rounded-pill border px-2 py-1.5 transition-colors duration-300 lg:block ${over ? "border-white/28 bg-white/16 backdrop-blur-xl" : "border-transparent bg-paper"}`}>
      <ul ref={list} onPointerLeave={() => setHover(-1)} className="relative flex gap-1 desk:gap-2">
        {mainNav.map((l, i) => (
          <li key={l.to} onPointerEnter={() => setHover(i)} className="relative z-10">
            {!box && i === active && <span aria-hidden="true" className={`absolute inset-0 -z-10 rounded-card ${fill}`} />}
            <NavLink to={l.to} onFocus={() => setHover(i)} onBlur={() => setHover(-1)} className={`t-label block rounded-card px-4 py-2 font-medium transition-colors duration-300 ${text(i)}`}>
              {l.label}
            </NavLink>
          </li>
        ))}
        {box && (
          <li aria-hidden="true" role="presentation" className={`absolute inset-y-0 left-0 rounded-card transition-[transform,width] duration-500 ease-out-soft ${fill}`} style={{ width: box.w, transform: `translateX(${box.x}px)` }} />
        )}
      </ul>
    </nav>
  );
}

export function Header() {
  const { hidden, raised } = useHeaderState();
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const close = useCallback(() => setOpen(false), []);
  const lenis = useLenis();
  useEffect(close, [pathname, close]);

  const home = pathname === "/";
  const over = home && !raised;
  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-[transform,background-color,box-shadow] duration-500 ease-out-soft ${over ? "on-dark text-white" : "bg-white text-ink"} ${raised ? "shadow-[0_1px_0_rgb(20_32_27/0.1)]" : ""} ${hidden ? "-translate-y-full focus-within:translate-y-0" : ""}`}
      >
        <div className={`${home ? "wrap-hero" : "wrap"} grid grid-cols-[1fr_auto] items-center transition-[padding] duration-500 ease-out-soft lg:grid-cols-[1fr_auto_1fr] ${raised ? "py-3" : home ? "py-7 lg:py-11" : "py-4 lg:py-7"}`}>
          <Logo className="justify-self-start" />
          <NavPill over={over} />
          <ButtonLink to="/start" tone="sun" className="hidden justify-self-end lg:inline-flex">
            Start a project
          </ButtonLink>
          <button type="button" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)} className="grid size-12 place-items-center rounded-full bg-sun text-ink lg:hidden">
            <MenuIcon />
          </button>
        </div>
      </header>
      {open && <MobileMenu lenis={lenis} links={mainNav} more={moreNav} onClose={close} />}
    </>
  );
}
