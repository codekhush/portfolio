import { Download, Mail } from "lucide-react";
import { profile } from "@/data/portfolio";
import Button from "./Button";
import Terminal from "./Terminal";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";

function highlight(text: string, phrase: string) {
  const i = phrase ? text.indexOf(phrase) : -1;
  if (i === -1) return text;
  return (
    <>
      {text.slice(0, i)}
      <span className="font-medium text-fg">{phrase}</span>
      {text.slice(i + phrase.length)}
    </>
  );
}

export default function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="pb-16 pt-14 sm:pb-24 sm:pt-24">
      <p className="inline-flex items-start gap-2 rounded-lg border border-line bg-card/80 px-3 py-1.5 font-mono text-xs leading-relaxed text-muted backdrop-blur-sm sm:items-center sm:rounded-full sm:py-1">
        <span className="relative mt-[0.45em] flex h-2 w-2 shrink-0 sm:mt-0" aria-hidden="true">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
        </span>
        {profile.status}
      </p>

      <h1
        id="hero-heading"
        className="mt-7 bg-gradient-to-b from-white via-[#ededed] to-[#8a8a8a] bg-clip-text pb-1 text-[2.75rem] font-semibold leading-[1.05] tracking-[-0.035em] text-transparent sm:text-7xl"
      >
        {profile.name}
      </h1>
      <p className="mt-4 font-mono text-sm text-muted sm:text-[15px]">
        {profile.title.split(" · ").map((part, i) => (
          <span key={part}>
            {i > 0 && <span className="mx-2 text-accent" aria-hidden="true">/</span>}
            {part}
          </span>
        ))}
      </p>

      <p className="mt-7 max-w-[620px] text-[17px] leading-relaxed text-muted sm:text-lg">
        {highlight(profile.summary, profile.summaryHighlight)}
      </p>

      <div className="mt-9 flex flex-wrap gap-3">
        <Button href={profile.resume} download variant="primary">
          <Download className="h-4 w-4" aria-hidden="true" />
          Download Resume
        </Button>
        <Button href={profile.github} aria-label="GitHub profile (opens in new tab)">
          <GithubIcon />
          GitHub
        </Button>
        <Button href={profile.linkedin} aria-label="LinkedIn profile (opens in new tab)">
          <LinkedinIcon />
          LinkedIn
        </Button>
        <Button href={`mailto:${profile.email}`}>
          <Mail className="h-4 w-4" aria-hidden="true" />
          Email
        </Button>
      </div>

      <div className="mt-14 sm:mt-16">
        <Terminal />
      </div>
    </section>
  );
}
