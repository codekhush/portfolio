import { Award, GraduationCap } from "lucide-react";
import { education } from "@/data/portfolio";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function Education({ num }: { num: string }) {
  return (
    <section id="education" aria-labelledby="education-heading" className="py-20 sm:py-28">
      <Reveal>
        <SectionHeading id="education" num={num} title="Education" ghost="Learning" />
      </Reveal>
      <ul className="grid gap-5 md:grid-cols-2">
        {education.map((e, i) => (
          <li key={e.title}>
            <Reveal delay={(i % 2) * 0.06} className="h-full">
              <div className="flex h-full gap-5 rounded-md bg-card p-6 transition-colors duration-300 hover:bg-card-hover">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-md bg-[#2a2a2a] text-accent">
                  {i === 0 ? <GraduationCap className="h-5 w-5" aria-hidden="true" /> : <Award className="h-5 w-5" aria-hidden="true" />}
                </span>
                <div>
                  <p className="font-display text-xs font-semibold uppercase tracking-wider text-accent">{e.period}</p>
                  <h3 className="mt-1.5 font-display text-[15px] font-semibold leading-snug">{e.title}</h3>
                  <p className="mt-1 text-sm text-muted">
                    {e.issuer}
                    {e.note && <> · {e.note}</>}
                  </p>
                </div>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
