import { experience } from "@/data/portfolio";
import SectionLabel from "./SectionLabel";
import Reveal from "./Reveal";
import Spotlight from "./Spotlight";
import { TagList } from "./Tag";

function Points({ points }: { points: string[] }) {
  return (
    <ul className="mt-3 space-y-2.5">
      {points.map((p) => (
        <li key={p} className="relative pl-5 text-[15px] leading-relaxed text-muted">
          <span className="absolute left-0 top-[0.72em] h-px w-2.5 bg-accent/50" aria-hidden="true" />
          {p}
        </li>
      ))}
    </ul>
  );
}

export default function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-heading" className="py-16 sm:py-20">
      <Reveal>
        <SectionLabel id="experience" label="experience" title="Experience" />
      </Reveal>

      <ol className="relative ml-1.5 border-l border-line pl-5 sm:pl-8">
        {experience.map((job) => {
          const current = job.period.includes("Present");
          return (
            <li key={job.company} className="relative pb-8 last:pb-0">
              <span className="absolute -left-[26.5px] top-7 flex h-3 w-3 sm:-left-[38.5px]" aria-hidden="true">
                {current && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-50" />}
                <span
                  className={`relative inline-flex h-3 w-3 rounded-full border-2 border-bg ${
                    current ? "bg-accent" : "bg-line-strong"
                  }`}
                />
              </span>

              <Reveal>
                <Spotlight className="rounded-xl border border-line bg-card/60 p-5 transition-colors duration-300 hover:border-line-strong sm:p-6 max-sm:p-4">
                  <div className="flex flex-col gap-1.5 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                    <div>
                      <h3 className="flex flex-wrap items-center gap-2 text-lg font-semibold text-fg">
                        {job.company}
                        {current && (
                          <span className="rounded-full border border-accent/30 bg-accent/10 px-2 py-0.5 font-mono text-[10px] font-normal uppercase tracking-wider text-accent">
                            current
                          </span>
                        )}
                      </h3>
                      <p className="mt-0.5 text-[15px] text-muted">{job.role}</p>
                    </div>
                    <p className="shrink-0 font-mono text-xs text-muted sm:pt-1.5">
                      {job.period} · {job.location}
                    </p>
                  </div>

                  {job.clients?.map((c) => (
                    <div key={c.name} className="mt-5">
                      <p className="text-sm font-medium text-fg/90">{c.name}</p>
                      <Points points={c.points} />
                    </div>
                  ))}

                  {job.points && (
                    <div className="mt-2">
                      <Points points={job.points} />
                    </div>
                  )}

                  <div className="mt-5 border-t border-line pt-4">
                    <TagList tags={job.tags} label={`Technologies used at ${job.company}`} />
                  </div>
                </Spotlight>
              </Reveal>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
