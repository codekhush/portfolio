import { ArrowUpRight, Briefcase } from "lucide-react";
import type { Project } from "@/data/portfolio";
import { GithubIcon } from "./BrandIcons";
import { TagList } from "./Tag";
import Spotlight from "./Spotlight";

const linkClass =
  "inline-flex items-center gap-1.5 rounded-lg border border-line px-3 py-1.5 text-sm text-fg transition-colors hover:border-accent hover:text-accent";

export default function ProjectCard({ project }: { project: Project }) {
  const { title, description, highlights, tags, github, demo, workProject } = project;

  return (
    <Spotlight as="article" className="flex h-full flex-col rounded-xl border border-line bg-card p-6 transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-line-strong">
      <h3 className="text-lg font-semibold text-fg">{title}</h3>
      <p className="mt-2 text-[15px] leading-relaxed text-muted">{description}</p>

      {highlights.length > 0 && (
        <ul className="mt-4 space-y-2">
          {highlights.map((h) => (
            <li key={h} className="relative pl-5 text-sm leading-relaxed text-muted">
              <span className="absolute left-0 top-[0.7em] h-px w-2.5 bg-line-strong" aria-hidden="true" />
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
          <span className="inline-flex items-center gap-1.5 rounded-lg border border-line px-3 py-1.5 font-mono text-xs text-muted">
            <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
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
    </Spotlight>
  );
}
