import { Mail, Phone } from "lucide-react";
import { contact, profile } from "@/data/portfolio";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import Button from "./Button";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";

export default function Contact({ num }: { num: string }) {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="py-20 sm:py-28">
      <Reveal>
        <SectionHeading id="contact" num={num} title="Contact" />
      </Reveal>
      <Reveal>
        <div className="bg-orange-grad relative isolate overflow-hidden rounded-md px-7 py-12 sm:px-14 sm:py-16">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-10 -right-4 -z-10 select-none font-display text-[9rem] font-extrabold leading-none text-transparent sm:text-[13rem]"
            style={{ WebkitTextStroke: "1.5px rgb(255 255 255 / 0.18)" }}
          >
            Hello
          </span>
          <span className="pointer-events-none absolute -right-20 -top-28 -z-10 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgb(251_191_36/0.28),transparent_65%)]" aria-hidden="true" />
          <p className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">{contact.heading}</p>
          <p className="mt-4 max-w-[520px] text-[15px] leading-relaxed text-white sm:text-base">{contact.line}</p>

          <div className="mt-9 flex flex-wrap gap-3">
            <Button href={`mailto:${profile.email}`} variant="light" className="normal-case! tracking-normal!">
              <Mail className="h-4 w-4" aria-hidden="true" />
              {profile.email}
            </Button>
            <Button href={`tel:${profile.phone.replace(/\s/g, "")}`} variant="dark" className="normal-case! tracking-normal!">
              <Phone className="h-4 w-4" aria-hidden="true" />
              {profile.phone}
            </Button>
          </div>

          <ul className="mt-8 flex gap-3">
            <li>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile (opens in new tab)" className="grid h-10 w-10 place-items-center rounded-full bg-black/20 text-white transition-colors hover:bg-black/40">
                <LinkedinIcon />
              </a>
            </li>
            <li>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile (opens in new tab)" className="grid h-10 w-10 place-items-center rounded-full bg-black/20 text-white transition-colors hover:bg-black/40">
                <GithubIcon />
              </a>
            </li>
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
