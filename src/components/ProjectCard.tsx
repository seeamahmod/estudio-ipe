import { Link } from "react-router-dom";
import { projectPath, type Project } from "../data/projects";
import { Photo } from "./Photo";
import { Tag } from "./ui";

type Props = { project: Project; sizes: string; className?: string; heading?: "h2" | "h3" };

export const ProjectCard = ({ project: p, sizes, className = "", heading: Heading = "h2" }: Props) => (
  <article className={`group relative flex flex-col gap-5 ${className}`}>
    <div className="relative aspect-[4/3] overflow-hidden rounded-card bg-paper lg:aspect-auto lg:h-[380px] desk:h-[480px]">
      <Photo name={p.photo} alt={p.alt} position={p.cardPosition} sizes={sizes} className="transition-transform duration-1000 ease-out-soft group-hover:scale-[1.03]" />
      <span className="absolute top-4 left-4">
        <Tag tone="bg-white">
          {p.kind} · {p.year}
        </Tag>
      </span>
    </div>
    <div className="flex flex-col gap-2">
      <Heading className="t-h4">
        <Link to={projectPath(p)} className="after:absolute after:inset-0 after:rounded-card">
          {p.name}
        </Link>
      </Heading>
      <p className="t-label font-medium text-stone">
        {p.place} · {p.strategy}
      </p>
      <p className="max-w-[520px] text-stone">{p.line}</p>
    </div>
  </article>
);
