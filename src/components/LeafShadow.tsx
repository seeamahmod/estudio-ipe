import shadow from "../assets/leaf-shadow.webp";

/** Shadow of two palm leaves, moving slowly behind the text. Every `step` moves it a little further, like the sun does. */
export const LeafShadow = ({ step = 0, className = "" }: { step?: number; className?: string }) => (
  <div aria-hidden="true" className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
    <div className="absolute -top-10 -right-24 w-[760px] opacity-[0.075] transition-transform duration-[1800ms] ease-out-soft lg:w-[1000px]" style={{ transform: `translate3d(${step * -44}px, ${step * 26}px, 0) rotate(${step * -2.5}deg)` }}>
      <img src={shadow} alt="" width={1100} height={800} loading="lazy" decoding="async" className="sway w-full" />
    </div>
  </div>
);
