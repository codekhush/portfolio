import { education } from "@/data/portfolio";
import SectionLabel from "./SectionLabel";
import Reveal from "./Reveal";

export default function Education() {
  return (
    <section id="education" aria-labelledby="education-heading" className="py-16 sm:py-20">
      <Reveal>
        <SectionLabel id="education" label="education" title="Certifications & Education" />
        <ul className="divide-y divide-line border-y border-line">
          {education.map((e) => (
            <li key={e.title} className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
              <div>
                <p className="text-[15px] font-medium text-fg">{e.title}</p>
                <p className="mt-0.5 text-sm text-muted">
                  {e.issuer}
                  {e.note && <span className="text-accent"> · {e.note}</span>}
                </p>
              </div>
              <p className="shrink-0 font-mono text-xs text-muted">{e.period}</p>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
