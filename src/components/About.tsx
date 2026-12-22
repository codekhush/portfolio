import { about } from "@/data/portfolio";
import SectionLabel from "./SectionLabel";
import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="py-16 sm:py-20">
      <Reveal>
        <SectionLabel id="about" label="about" title="About" />
        <div className="space-y-5 text-base leading-relaxed text-muted sm:text-lg">
          {about.paragraphs.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>
      </Reveal>

      {about.stats.length > 0 && (
        <ul className="mt-10 grid gap-4 sm:grid-cols-3">
          {about.stats.map((s, i) => (
            <li key={s.value}>
              <Reveal delay={i * 0.08} className="h-full">
                <div className="h-full rounded-xl border border-line bg-card p-5 transition-[border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-line-strong">
                  <p className="font-mono text-2xl font-semibold text-fg">{s.value}</p>
                  <p className="mt-2 text-sm leading-snug text-muted">{s.label}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
