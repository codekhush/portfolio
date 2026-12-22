import { visibleProjects } from "@/data/portfolio";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import ProjectCard from "./ProjectCard";

export default function Projects({ num }: { num: string }) {
  if (visibleProjects.length === 0) return null;

  return (
    <section id="projects" aria-labelledby="projects-heading" className="py-20 sm:py-28">
      <Reveal>
        <SectionHeading id="projects" num={num} title="Projects" />
      </Reveal>
      <ul className="grid gap-5 md:grid-cols-2">
        {visibleProjects.map((p, i) => (
          <li key={p.title} className={p.featured ? "md:col-span-2" : undefined}>
            <Reveal delay={(i % 2) * 0.08} className="h-full">
              <ProjectCard project={p} />
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
