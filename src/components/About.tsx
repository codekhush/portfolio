import { about } from "@/data/portfolio";
import SectionLabel from "./SectionLabel";
import Reveal from "./Reveal";
import Spotlight from "./Spotlight";

export default function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="py-16 sm:py-20">
      <Reveal>
        <SectionLabel id="about" label="about" title="About" />
        <div className="space-y-5 text-base leading-relaxed text-muted sm:text-[17px]">
          {about.paragraphs.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>
      </Reveal>

      {about.stats.length > 0 && (
        <ul className="mt-12 grid gap-4 sm:grid-cols-3">
          {about.stats.map((s, i) => (
            <li key={s.value}>
              <Reveal delay={i * 0.08} className="h-full">
                <Spotlight className="group h-full overflow-hidden rounded-xl border border-line bg-card p-5 transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-line-strong">
                  <span className="absolute inset-x-5 top-0 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" aria-hidden="true" />
                  <p className="font-mono text-3xl font-semibold tracking-tight text-fg">
                    {s.value}
                  </p>
                  <p className="mt-2 text-sm leading-snug text-muted">{s.label}</p>
                </Spotlight>
              </Reveal>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
