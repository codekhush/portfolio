import { Download } from "lucide-react";
import { experience, profile } from "@/data/portfolio";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import Button from "./Button";
import { TagList } from "./Tag";

function Points({ points }: { points: string[] }) {
  return (
    <ul className="mt-3 space-y-2.5">
      {points.map((p) => (
        <li key={p} className="relative pl-5 text-[15px] leading-relaxed text-muted">
          <span className="absolute left-0 top-[0.6em] h-1.5 w-1.5 rounded-sm bg-accent" aria-hidden="true" />
          {p}
        </li>
      ))}
    </ul>
  );
}

export default function Experience({ num }: { num: string }) {
  return (
    <section id="experience" aria-labelledby="experience-heading" className="py-20 sm:py-28">
      <Reveal>
        <SectionHeading
          id="experience"
          num={num}
          title="Experience"
          action={
            <Button href={profile.resume} download variant="dark" size="sm">
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Full resume
            </Button>
          }
        />
      </Reveal>

      <ol className="space-y-5">
        {experience.map((job) => {
          const current = job.period.includes("Present");
          return (
            <li key={job.company}>
              <Reveal>
                <article className="relative grid gap-6 overflow-hidden rounded-md bg-card p-6 sm:p-9 md:grid-cols-[230px_1fr] md:gap-10">
                  {current && <span className="grad-line pointer-events-none absolute inset-x-0 top-0 h-px" aria-hidden="true" />}
                  {current && <span className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgb(204_74_18/0.16),transparent_70%)]" aria-hidden="true" />}
                  <div>
                    <p className="font-display text-xs font-semibold uppercase tracking-wider text-accent">{job.period}</p>
                    <h3 className="mt-3 font-display text-xl font-bold">{job.company}</h3>
                    <p className="mt-1 text-sm text-muted">{job.role}</p>
                    <p className="mt-1 text-sm text-muted">{job.location}</p>
                    {current && (
                      <span className="bg-orange-grad mt-4 inline-flex items-center gap-2 rounded px-2.5 py-1 font-display text-[10px] font-semibold uppercase tracking-wider text-white">
                        <span className="h-1.5 w-1.5 rounded-full bg-white" aria-hidden="true" />
                        Current
                      </span>
                    )}
                  </div>

                  <div>
                    {job.clients?.map((c, i) => (
                      <div key={c.name} className={i > 0 ? "mt-7" : undefined}>
                        <p className="font-display text-sm font-semibold text-white">{c.name}</p>
                        <Points points={c.points} />
                      </div>
                    ))}
                    {job.points && <Points points={job.points} />}
                    <div className="mt-7">
                      <TagList tags={job.tags} label={`Technologies used at ${job.company}`} />
                    </div>
                  </div>
                </article>
              </Reveal>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
