import { noonShade, type Facade } from "../lib/shade";

type Props = { lat: number; sun: number; facade: Facade; roof: number; wall: number; label: string; /** Larger lettering for a drawing on a small card */ small?: boolean };

const W = 640;
const H = 400;
const GROUND = 340;
const WALL_X = 420;

/** A cut through roof edge and wall at noon. The shade is worked out, not sketched. */
export function NoonDrawing({ lat, sun, facade, roof, wall, label, small }: Props) {
  const { height, faced, shade } = noonShade(lat, sun, facade, roof, wall);
  const scale = Math.min(200 / wall, 300 / Math.max(roof, 0.1), 74);
  const top = GROUND - wall * scale;
  const edge = WALL_X - roof * scale;
  const slope = Math.tan((height * Math.PI) / 180);
  // Horizontal way a ray travels while it falls the full height of the wall.
  const run = Math.min((wall * scale) / slope, 400);
  const shadeY = top + shade * scale;
  const full = shade >= wall;
  const area = faced
    ? full
      ? `M${edge} ${top}H${WALL_X}V${GROUND}H${Math.min(edge + run, WALL_X)}Z`
      : `M${edge} ${top}H${WALL_X}V${shadeY}Z`
    : `M${edge} ${top}H${WALL_X}V${GROUND}H${edge - run}Z`;

  // Rays arrive from the open side (left) or from behind the house (right).
  const dir = faced ? -1 : 1;
  const rad = (height * Math.PI) / 180;
  const ray = (x: number, y: number, length: number) => `M${x} ${y}l${dir * Math.cos(rad) * length} ${-Math.sin(rad) * length}`;
  const sunX = Math.max(40, Math.min(W - 40, edge + dir * Math.cos(rad) * (top - 34) * (1 / Math.max(Math.sin(rad), 0.4))));

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label} className="w-full">
      <path d={area} className="fill-jungle/16" />
      <rect x={WALL_X} y={top} width={W - WALL_X} height={GROUND - top} className="fill-white" />
      <rect x={edge} y={top - 16} width={W - edge} height={16} rx={2} className="fill-jungle" />
      <path d={`M${WALL_X} ${top}V${GROUND}`} className="stroke-jungle" strokeWidth={6} />
      {faced && !full && <path d={`M${WALL_X} ${shadeY}V${GROUND}`} className="stroke-sun" strokeWidth={6} />}
      <path d={`M0 ${GROUND}H${W}`} className="stroke-ink" strokeWidth={2} />
      <path d={faced ? (full ? `M${edge} ${top}L${Math.min(edge + run, WALL_X)} ${GROUND}` : `M${edge} ${top}L${WALL_X} ${shadeY}`) : `M${edge} ${top}L${edge - run} ${GROUND}`} className="stroke-bark" strokeWidth={2} strokeDasharray="6 6" />
      <path d={ray(edge, top - 16, 90)} className="stroke-sun" strokeWidth={3} strokeLinecap="round" />
      <circle cx={sunX} cy={34} r={18} className="fill-sun" />
      <g className={`fill-stone font-sans ${small ? "text-[30px]" : "text-[15px] max-sm:text-[28px]"}`}>
        <text x={(edge + WALL_X) / 2} y={top - 26} textAnchor="middle">
          {roof.toFixed(1)} m
        </text>
        <text x={WALL_X + 16} y={(top + GROUND) / 2 + 5}>
          {wall.toFixed(1)} m
        </text>
        <text x={12} y={GROUND + 34}>
          {facade === "north" ? "North" : "South"}
        </text>
        <text x={W - 12} y={GROUND + 34} textAnchor="end">
          Inside
        </text>
      </g>
    </svg>
  );
}
