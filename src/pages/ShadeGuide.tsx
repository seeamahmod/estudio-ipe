import { useState } from "react";
import { PageHead } from "../components/PageHead";
import { Photo } from "../components/Photo";
import { ShadeTool } from "../components/ShadeTool";
import { ConceptNote, SectionHead, Tag } from "../components/ui";
import { layers, plants } from "../data/plants";
import { Cta } from "../sections/Cta";

const sides = [
  { side: "North", sun: "High in summer, low in winter", use: "A deep roof. It closes in December and opens in June." },
  { side: "East", sun: "Low, in the cool of the morning", use: "Light trees or shutters. Many people like this sun at breakfast." },
  { side: "South", sun: "Little in São Paulo, more in summer further north", use: "A short roof edge against rain. The best side for a large quiet window." },
  { side: "West", sun: "Low, at the hottest time of the day", use: "Cobogó, vertical slats, a climber on wires or a dense tree. No roof is deep enough here." },
];

export function ShadeGuidePage() {
  const [layer, setLayer] = useState<string>("");
  const shown = plants.filter((p) => !layer || p.layer === layer);
  return (
    <>
      <PageHead label="Plants and shade guide" title="How much shade does your roof throw?" lead="Move the roof, change the month and see where the noon sun stops. Below it: which side needs what, and nine plants that help." />
      <section aria-label="Noon shade calculator" className="bg-white pb-20 lg:pb-30">
        <div className="wrap flex flex-col gap-6">
          <ShadeTool />
          <ConceptNote>The drawing uses the height of the sun at solar noon for a wall that faces exactly north or south. Trees, hills and neighbours are not included. It is a first idea, not a calculation for a permit.</ConceptNote>
        </div>
      </section>
      <section className="section-y bg-paper">
        <div className="wrap flex flex-col gap-10 lg:gap-16">
          <SectionHead label="Four sides" title="Every wall has its own sun" />
          <dl className="border-t border-ink/12">
            {sides.map((s) => (
              <div key={s.side} className="grid gap-2 border-b border-ink/12 py-6 md:grid-cols-[180px_minmax(0,1fr)_minmax(0,1.3fr)] md:gap-8 lg:py-7">
                <dt className="t-h4">{s.side}</dt>
                <dd className="text-stone">{s.sun}</dd>
                <dd className="font-medium">{s.use}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <section className="section-y bg-white">
        <div className="wrap flex flex-col gap-10 lg:gap-14">
          <SectionHead label="Planting" title="Nine plants that work for their water">
            <div role="group" aria-label="Filter plants by layer" className="flex flex-wrap gap-2">
              {["", ...layers].map((l) => (
                <button key={l} type="button" aria-pressed={layer === l} onClick={() => setLayer(l)} className={`t-label min-h-11 rounded-pill px-5 font-medium transition-colors duration-300 ${layer === l ? "bg-jungle text-white" : "bg-paper hover:bg-ink/10"}`}>
                  {l || "All"}
                </button>
              ))}
            </div>
          </SectionHead>
          <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((p) => (
              <li key={p.latin} className="flex flex-col gap-4">
                <div className="relative aspect-[4/5] overflow-hidden rounded-card bg-paper">
                  <Photo name={p.photo} alt={p.alt} sizes="(width >= 1366px) 640px, (width >= 640px) 48vw, 94vw" />
                  <span className="absolute top-4 left-4">
                    <Tag tone="bg-white">{p.light}</Tag>
                  </span>
                </div>
                <div>
                  <h3 className="t-h4" lang="pt-BR">
                    {p.name}
                  </h3>
                  <p className="text-stone italic">{p.latin}</p>
                </div>
                <p>{p.gives}</p>
                <p className="text-stone">{p.care}</p>
              </li>
            ))}
          </ul>
          <ConceptNote>All of these grow in Brazilian gardens, and most are native to some part of the country. Common names change from region to region, so take the Latin name to the nursery. Photos show the plant or a close relative.</ConceptNote>
        </div>
      </section>
      <Cta label="Next step" title="Bring us the wall that gets too hot." text="A photo and the direction it faces are enough for a first answer." />
    </>
  );
}
