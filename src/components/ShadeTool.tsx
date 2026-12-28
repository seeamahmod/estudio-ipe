import { useId, useState } from "react";
import { cities, days, noonShade, type DayId, type Facade } from "../lib/shade";
import { Choices, SelectField } from "./Field";
import { NoonDrawing } from "./NoonDrawing";

type SliderProps = { label: string; value: number; min: number; max: number; onChange: (v: number) => void };

function Slider({ label, value, min, max, onChange }: SliderProps) {
  const id = useId();
  return (
    <div className="flex flex-col gap-2">
      <div className="t-small flex justify-between font-medium">
        <label htmlFor={id}>{label}</label>
        <output htmlFor={id} className="tabular-nums">
          {value.toFixed(1)} m
        </output>
      </div>
      <input id={id} type="range" min={min} max={max} step={0.1} value={value} aria-valuetext={`${value.toFixed(1)} metres`} onChange={(e) => onChange(Number(e.target.value))} className="h-11 w-full cursor-pointer accent-jungle" />
    </div>
  );
}

const facades = [
  { value: "north", label: "North wall" },
  { value: "south", label: "South wall" },
];
const dayOptions = days.map((d) => ({ value: d.id, label: d.name }));

/** Sentence under the drawing. It says what the numbers mean for the room behind the wall. */
function advice(faced: boolean, shade: number, wall: number, day: DayId) {
  const share = shade / wall;
  if (!faced) return "At noon the sun stands on the other side of the house. This wall only gets light from the sky.";
  if (share >= 1) return day === "june" ? "Even the low winter sun stays outside. Good in a hot place, a little sad in a cool one." : "The whole wall is in shade at noon. The windows can be large.";
  if (day === "june") return "The winter sun reaches in under the roof and warms the floor.";
  return share > 0.7 ? "Only the foot of the wall gets sun. A planted strip will take care of it." : "A good part of the wall is in the sun. Try a deeper roof, or plan a screen.";
}

export function ShadeTool() {
  const [city, setCity] = useState<string>("sao-paulo");
  const [facade, setFacade] = useState<Facade>("north");
  const [day, setDay] = useState<DayId>("march");
  const [roof, setRoof] = useState(1.2);
  const [wall, setWall] = useState(3);

  const place = cities.find((c) => c.id === city)!;
  const date = days.find((d) => d.id === day)!;
  const { height, faced, shade } = noonShade(place.lat, date.sun, facade, roof, wall);
  const result = faced ? `${shade.toFixed(1)} m of ${wall.toFixed(1)} m` : "All of it";

  return (
    <div className="grid gap-4 rounded-panel bg-paper p-4 md:p-6 lg:grid-cols-[minmax(0,460px)_minmax(0,1fr)] lg:gap-10">
      <div className="flex flex-col gap-6 p-2 lg:p-6">
        <SelectField label="Place" value={city} onChange={setCity} options={cities.map((c) => ({ value: c.id, label: c.name }))} />
        <Choices label="Side of the house" name="facade" value={facade} onChange={(v) => setFacade(v as Facade)} options={facades} />
        <Choices label="Day of the year" name="day" value={day} onChange={(v) => setDay(v as DayId)} options={dayOptions} />
        <Slider label="How far the roof reaches out" value={roof} min={0} max={4} onChange={setRoof} />
        <Slider label="Height of the wall" value={wall} min={2.2} max={5} onChange={setWall} />
      </div>
      <div className="flex flex-col justify-between gap-6 rounded-item bg-white p-5 lg:p-8">
        <NoonDrawing lat={place.lat} sun={date.sun} facade={facade} roof={roof} wall={wall} label={`Cut through a roof edge and a wall in ${place.name} at noon on ${date.name}`} />
        <div aria-live="polite" className="grid gap-5 border-t border-ink/12 pt-5 sm:grid-cols-[auto_auto_minmax(0,1fr)] sm:gap-8">
          <div>
            <p className="t-small text-stone">Wall in shade</p>
            <p className="t-h4 whitespace-nowrap">{result}</p>
          </div>
          <div>
            <p className="t-small text-stone">Noon sun</p>
            <p className="t-h4">{Math.round(height)}°</p>
          </div>
          <p className="text-stone">{advice(faced, shade, wall, day)}</p>
        </div>
      </div>
    </div>
  );
}
