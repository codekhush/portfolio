import { Download, Mail } from "lucide-react";
import { profile } from "@/data/portfolio";
import Button from "./Button";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";

function highlight(text: string, phrase: string) {
  const i = phrase ? text.indexOf(phrase) : -1;
  if (i === -1) return text;
  return (
    <>
      {text.slice(0, i)}
      <span className="text-fg">{phrase}</span>
      {text.slice(i + phrase.length)}
    </>
  );
}

export default function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="pb-20 pt-16 sm:pb-28 sm:pt-28">
      <p className="inline-flex items-start gap-2 rounded-lg border border-line bg-card px-3 py-1.5 font-mono text-xs leading-relaxed text-muted sm:items-center sm:rounded-full sm:py-1">
        <span className="relative mt-[0.45em] flex h-2 w-2 shrink-0 sm:mt-0" aria-hidden="true">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
        </span>
        {profile.status}
      </p>

      <h1 id="hero-heading" className="mt-7 text-4xl font-semibold tracking-tight text-fg sm:text-6xl">
        {profile.name}
      </h1>
      <p className="mt-3 font-mono text-sm text-muted sm:text-base">{profile.title}</p>

      <p className="mt-7 max-w-[640px] text-lg leading-relaxed text-muted">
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
    </section>
  );
}
