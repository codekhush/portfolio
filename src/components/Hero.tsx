import Image from "next/image";
import { ArrowRight, Download, Mail, Phone } from "lucide-react";
import { profile } from "@/data/portfolio";
import Button from "./Button";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";

const socials = [
  { label: "GitHub", href: profile.github, icon: <GithubIcon className="h-4 w-4" /> },
  { label: "LinkedIn", href: profile.linkedin, icon: <LinkedinIcon className="h-4 w-4" /> },
  { label: "Email", href: `mailto:${profile.email}`, icon: <Mail className="h-4 w-4" aria-hidden="true" /> },
  { label: "Phone", href: `tel:${profile.phone.replace(/\s/g, "")}`, icon: <Phone className="h-4 w-4" aria-hidden="true" /> },
];

export default function Hero() {
  const [first, ...rest] = profile.name.split(" ");

  return (
    <section id="top" aria-labelledby="hero-heading" className="relative isolate overflow-hidden bg-[linear-gradient(180deg,#121212_0%,#171310_100%)]">
      <div className="hero-aurora" aria-hidden="true">
        <span className="a1" />
        <span className="a2" />
        <span className="a3" />
        <div className="beams" />
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-48 bg-gradient-to-b from-transparent to-bg" aria-hidden="true" />

      {/* Right-side portrait, shown only when profile.photo is set */}
      {profile.photo && (
        <div className="absolute inset-y-0 right-0 -z-10 w-full md:w-[60%]" aria-hidden="true">
          <Image src={profile.photo} alt="" fill priority sizes="(min-width: 768px) 60vw, 100vw" className="object-cover object-top opacity-40 md:opacity-90" />
          <div className="absolute inset-0 bg-gradient-to-r from-bg-deep via-bg-deep/50 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-bg-deep to-transparent" />
        </div>
      )}

      <div className="mx-auto flex min-h-[600px] max-w-[1100px] flex-col justify-center px-5 pb-20 pt-32 sm:min-h-[680px] sm:px-8">
        <p className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-accent">Hello, my name is</p>

        <h1 id="hero-heading" className="mt-4 font-display text-[3.4rem] font-bold leading-[0.98] tracking-tight sm:text-[5.5rem]">
          {first}
          <br />
          <span className="bg-gradient-to-r from-white via-[#ffd9c2] to-[#fb923c] bg-clip-text text-transparent">{rest.join(" ")}</span>
        </h1>

        <p className="mt-6 font-display text-xs font-semibold uppercase tracking-[0.14em] text-white sm:text-[13px]">
          {profile.title}
        </p>

        <p className="mt-6 max-w-[520px] text-[15px] leading-relaxed text-muted sm:text-base">{profile.summary}</p>

        <div className="mt-9 flex flex-wrap gap-3">
          <Button href={profile.resume} download>
            <Download className="h-4 w-4" aria-hidden="true" />
            Download Resume
          </Button>
          <Button href="#contact" variant="dark">
            Let&apos;s talk
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
          <ul className="flex gap-3">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  aria-label={s.label}
                  {...(s.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="grid h-10 w-10 place-items-center rounded-full bg-white/[0.06] text-white transition-colors hover:bg-fill"
                >
                  {s.icon}
                </a>
              </li>
            ))}
          </ul>
          <p className="flex items-center gap-2 text-xs text-muted">
            <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
            {profile.status}
          </p>
        </div>
      </div>
    </section>
  );
}
