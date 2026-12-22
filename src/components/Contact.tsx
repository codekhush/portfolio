import { Mail, Phone } from "lucide-react";
import { contact, profile } from "@/data/portfolio";
import SectionLabel from "./SectionLabel";
import Reveal from "./Reveal";
import Button from "./Button";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import Spotlight from "./Spotlight";

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="py-16 sm:py-24">
      <Reveal>
        <SectionLabel id="contact" label="contact" />
        <Spotlight className="overflow-hidden rounded-2xl border border-line bg-card p-7 sm:p-12">
          <div
            className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(rgb(255_255_255/0.06)_1px,transparent_1px)] [background-size:20px_20px] [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_65%)]"
            aria-hidden="true"
          />
          <div className="pointer-events-none absolute -top-px right-10 left-10 h-px bg-gradient-to-r from-transparent via-accent/70 to-transparent" aria-hidden="true" />
          <h2 id="contact-heading" className="text-3xl font-semibold tracking-tight text-fg sm:text-5xl">
            {contact.heading}
          </h2>
          <p className="mt-3 max-w-[560px] text-base leading-relaxed text-muted sm:text-lg">{contact.line}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={`mailto:${profile.email}`} variant="primary">
              <Mail className="h-4 w-4" aria-hidden="true" />
              {profile.email}
            </Button>
            <Button href={`tel:${profile.phone.replace(/\s/g, "")}`}>
              <Phone className="h-4 w-4" aria-hidden="true" />
              {profile.phone}
            </Button>
            <Button href={profile.linkedin} aria-label="LinkedIn profile (opens in new tab)">
              <LinkedinIcon />
              LinkedIn
            </Button>
            <Button href={profile.github} aria-label="GitHub profile (opens in new tab)">
              <GithubIcon />
              GitHub
            </Button>
          </div>
        </Spotlight>
      </Reveal>
    </section>
  );
}
