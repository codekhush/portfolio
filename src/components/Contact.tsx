import { Mail, Phone } from "lucide-react";
import { contact, profile } from "@/data/portfolio";
import SectionLabel from "./SectionLabel";
import Reveal from "./Reveal";
import Button from "./Button";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="py-16 sm:py-24">
      <Reveal>
        <SectionLabel id="contact" label="contact" />
        <div className="rounded-xl border border-line bg-card p-7 sm:p-10">
          <h2 id="contact-heading" className="text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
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
        </div>
      </Reveal>
    </section>
  );
}
