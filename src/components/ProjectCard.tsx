import { ArrowUpRight, BriefcaseBusiness } from "lucide-react";
import type { Project } from "@/data/portfolio";
import { GithubIcon } from "./BrandIcons";
import { TagList } from "./Tag";

const linkClass =
  "inline-flex items-center gap-1.5 rounded-md bg-[#2a2a2a] px-3.5 py-2 font-display text-[11px] font-semibold uppercase tracking-wider text-white transition-colors hover:bg-fill";

export default function ProjectCard({ project }: { project: Project }) {
  const { title, description, highlights, tags, github, demo, workProject } = project;

  return (
    <article className="flex h-full flex-col rounded-md bg-card p-7 transition-colors duration-300 hover:bg-card-hover">
      <h3 className="font-display text-lg font-semibold">{title}</h3>
      <p className="mt-2 text-[15px] leading-relaxed text-muted">{description}</p>

      {highlights.length > 0 && (
        <ul className="mt-4 space-y-2">
          {highlights.map((h) => (
            <li key={h} className="relative pl-5 text-sm leading-relaxed text-muted">
              <span className="absolute left-0 top-[0.6em] h-1.5 w-1.5 rounded-sm bg-accent" aria-hidden="true" />
              {h}
            </li>
          ))}
        </ul>
      )}

      <div className="mt-5">
        <TagList tags={tags} label={`Technologies used in ${title}`} />
      </div>

      <div className="mt-auto flex flex-wrap items-center gap-2 pt-6">
        {workProject ? (
          <span className="inline-flex items-center gap-1.5 rounded-md border border-line px-3.5 py-2 font-display text-[11px] font-semibold uppercase tracking-wider text-muted">
            <BriefcaseBusiness className="h-3.5 w-3.5" aria-hidden="true" />
            Work project
          </span>
        ) : (
          github && (
            <a href={github} target="_blank" rel="noopener noreferrer" className={linkClass} aria-label={`${title} on GitHub (opens in new tab)`}>
              <GithubIcon className="h-3.5 w-3.5" />
              GitHub
            </a>
          )
        )}
        {demo && (
          <a href={demo} target="_blank" rel="noopener noreferrer" className={linkClass} aria-label={`${title} live demo (opens in new tab)`}>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            Live demo
          </a>
        )}
      </div>
    </article>
  );
}
