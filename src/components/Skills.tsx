import { skills } from "@/data/portfolio";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { TagList } from "./Tag";

export default function Skills({ num }: { num: string }) {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="py-20 sm:py-28">
      <Reveal>
        <SectionHeading id="skills" num={num} title="Skills" />
      </Reveal>
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((g, i) => (
          <li key={g.name}>
            <Reveal delay={(i % 3) * 0.06} className="h-full">
              <div className="h-full rounded-md bg-card p-7 transition-colors duration-300 hover:bg-card-hover">
                <h3 className="flex items-center gap-3 font-display text-base font-semibold">
                  <span className="h-4 w-1 rounded-full bg-accent" aria-hidden="true" />
                  {g.name}
                </h3>
                <div className="mt-5">
                  <TagList tags={g.items} label={g.name} />
                </div>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
