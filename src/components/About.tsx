import { Bot, DatabaseZap, ServerCog } from "lucide-react";
import { about, services, type Service } from "@/data/portfolio";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import Stats from "./Stats";

const icons: Record<Service["icon"], React.ReactNode> = {
  agent: <Bot className="h-7 w-7" aria-hidden="true" />,
  rag: <DatabaseZap className="h-7 w-7" aria-hidden="true" />,
  backend: <ServerCog className="h-7 w-7" aria-hidden="true" />,
};

export default function About({ num }: { num: string }) {
  return (
    <section id="about" aria-labelledby="about-heading" className="py-20 sm:py-28">
      <Reveal>
        <SectionHeading id="about" num={num} title="About Me" ghost="About" />
      </Reveal>

      <Reveal>
        <div className="grid gap-5 text-[15px] leading-relaxed text-muted sm:text-base md:grid-cols-2 md:gap-10">
          {about.paragraphs.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>
      </Reveal>

      <h3 className="sr-only">What I do</h3>
      <ul className="group/cards mt-14 grid gap-5 md:grid-cols-3">
        {services.map((s, i) => (
          <li key={s.title}>
            <Reveal delay={i * 0.08} className="h-full">
              <div
                className={`group/card h-full rounded-md p-8 transition-colors duration-300 hover:bg-fill! ${
                  i === 0 ? "bg-fill group-hover/cards:bg-card" : "bg-card"
                }`}
              >
                <span className="text-white">{icons[s.icon]}</span>
                <h4 className="mt-6 font-display text-base font-semibold text-white">{s.title}</h4>
                <p
                  className={`mt-3 text-sm leading-relaxed transition-colors duration-300 group-hover/card:text-white ${
                    i === 0 ? "text-white group-hover/cards:text-muted" : "text-muted"
                  }`}
                >
                  {s.text}
                </p>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>

      <Stats />
    </section>
  );
}
