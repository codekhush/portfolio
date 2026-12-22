import { skills } from "@/data/portfolio";
import SectionLabel from "./SectionLabel";
import Reveal from "./Reveal";
import { TagList } from "./Tag";

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="py-16 sm:py-20">
      <Reveal>
        <SectionLabel id="skills" label="skills" title="Skills" />
      </Reveal>
      <div className="divide-y divide-line rounded-xl border border-line bg-card">
        {skills.map((g) => (
          <Reveal key={g.name}>
            <div className="grid gap-3 p-5 sm:grid-cols-[180px_1fr] sm:gap-6">
              <h3 className="text-sm font-medium text-fg">{g.name}</h3>
              <TagList tags={g.items} label={g.name} />
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
