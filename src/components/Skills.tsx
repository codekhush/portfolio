import { skills } from "@/data/portfolio";
import SectionLabel from "./SectionLabel";
import Reveal from "./Reveal";
import { TagList } from "./Tag";
import Spotlight from "./Spotlight";

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="py-16 sm:py-20">
      <Reveal>
        <SectionLabel id="skills" label="skills" title="Skills" />
      </Reveal>
      <Spotlight className="divide-y divide-line overflow-hidden rounded-xl border border-line bg-card/60">
        {skills.map((g) => (
          <Reveal key={g.name}>
            <div className="grid gap-3 p-5 sm:grid-cols-[180px_1fr] sm:gap-6">
              <h3 className="font-mono text-xs uppercase tracking-wider text-fg/90 sm:pt-1.5">{g.name}</h3>
              <TagList tags={g.items} label={g.name} />
            </div>
          </Reveal>
        ))}
      </Spotlight>
    </section>
  );
}
