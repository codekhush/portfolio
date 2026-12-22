import { BriefcaseBusiness, Store, Timer, Zap } from "lucide-react";
import { about, type Stat } from "@/data/portfolio";
import Reveal from "./Reveal";

const icons: Record<Stat["icon"], React.ReactNode> = {
  dealers: <Store className="h-5 w-5" aria-hidden="true" />,
  speed: <Zap className="h-5 w-5" aria-hidden="true" />,
  setup: <Timer className="h-5 w-5" aria-hidden="true" />,
  years: <BriefcaseBusiness className="h-5 w-5" aria-hidden="true" />,
};

export default function Stats() {
  if (about.stats.length === 0) return null;
  return (
    <Reveal>
      <ul className="mt-12 grid grid-cols-2 gap-y-10 rounded-md bg-card px-4 py-10 md:grid-cols-4 md:py-12">
        {about.stats.map((s) => (
          <li key={s.label} className="flex flex-col items-center px-2 text-center">
            <span className="text-accent">{icons[s.icon]}</span>
            <p className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-[2rem]">{s.value}</p>
            <p className="mt-1.5 max-w-[180px] text-xs leading-snug text-muted sm:text-[13px]">{s.label}</p>
          </li>
        ))}
      </ul>
    </Reveal>
  );
}
