const petal = "M50 49C42 43 33 31 34 20c1-7 6-5 9-9 4-5 10-5 14 0 3 4 8 2 9 9 1 11-8 23-16 29Z";

/** One fallen ipê flower: five ruffled lobes around a throat with fine red lines. */
export const IpeFlower = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 100 100" aria-hidden="true" className={className}>
    {[0, 72, 144, 216, 288].map((turn, i) => (
      <g key={turn} transform={`rotate(${turn} 50 50)`}>
        <path d={petal} fill={i % 2 ? "#e9bb48" : "#dfab33"} />
        <path d="M50 44V24M47 42l-5-13M53 42l5-13" stroke="#b9791b" strokeWidth="1.2" strokeLinecap="round" fill="none" opacity=".55" />
      </g>
    ))}
    <circle cx="50" cy="50" r="8.5" fill="#c4841a" />
    <ellipse cx="50" cy="51" rx="4.5" ry="4" fill="#7e4310" />
  </svg>
);
