import { experience } from "@/data/portfolio";
import SectionLabel from "./SectionLabel";
import Reveal from "./Reveal";
import { TagList } from "./Tag";

function Points({ points }: { points: string[] }) {
  return (
    <ul className="mt-3 space-y-2.5">
      {points.map((p) => (
        <li key={p} className="relative pl-5 text-[15px] leading-relaxed text-muted">
          <span className="absolute left-0 top-[0.7em] h-px w-2.5 bg-line-strong" aria-hidden="true" />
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

      <ol className="relative border-l border-line pl-6 sm:pl-8">
        {experience.map((job) => (
          <li key={job.company} className="relative pb-12 last:pb-0">
            <span
              className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-bg bg-accent ring-1 ring-accent/40 sm:-left-[37px]"
              aria-hidden="true"
            />
            <Reveal>
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                <h3 className="text-lg font-semibold text-fg">
                  {job.company}
                  <span className="font-normal text-muted"> — {job.role}</span>
                </h3>
                <p className="shrink-0 font-mono text-xs text-muted">
                  {job.period} · {job.location}
                </p>
              </div>

              {job.clients?.map((c) => (
                <div key={c.name} className="mt-5">
                  <p className="text-sm italic text-fg/90">{c.name}</p>
                  <Points points={c.points} />
                </div>
              ))}

              {job.points && (
                <div className="mt-2">
                  <Points points={job.points} />
                </div>
              )}

              <div className="mt-5">
                <TagList tags={job.tags} label={`Technologies used at ${job.company}`} />
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
