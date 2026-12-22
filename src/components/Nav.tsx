"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Download, Menu, X } from "lucide-react";
import { navItems, profile } from "@/data/portfolio";

export default function Nav() {
  const [active, setActive] = useState<string>("");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const ids = navItems.map((n) => n.href.slice(1));
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    sections.forEach((s) => observer.observe(s));

    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      if (window.scrollY < 120) setActive("");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const linkClass = (href: string) =>
    `transition-colors duration-200 ${
      active === href.slice(1) ? "text-accent" : "text-muted hover:text-fg"
    }`;

  return (
    <header className="sticky top-0 z-50 px-3 pt-3 sm:px-5">
      <div
        className={`mx-auto max-w-[912px] rounded-2xl border backdrop-blur-xl transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled || open
            ? "border-line bg-[#0d0d0d]/80 shadow-[0_10px_40px_-15px_rgb(0_0_0/0.9)]"
            : "border-transparent bg-transparent"
        }`}
      >
      <nav aria-label="Primary" className="flex h-14 items-center justify-between px-4 sm:px-5">
        <a href="#main" className="flex items-center font-mono text-sm font-semibold text-fg" onClick={() => setOpen(false)}>
          <span className="mr-2.5 inline-flex h-7 w-7 items-center justify-center rounded-md border border-line bg-card text-[11px] text-fg">
            K<span className="text-accent">K</span>
          </span>
          khushal<span className="text-accent">.</span>khode
        </a>

        <div className="hidden items-center gap-7 md:flex">
          <ul className="flex items-center gap-6 text-sm">
            {navItems.map((n) => (
              <li key={n.href} className="relative">
                <a href={n.href} className={linkClass(n.href)} aria-current={active === n.href.slice(1) ? "true" : undefined}>
                  {n.label}
                </a>
                {active === n.href.slice(1) && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute -bottom-[9px] left-1/2 h-[3px] w-[3px] -translate-x-1/2 rounded-full bg-accent shadow-[0_0_8px_2px_rgb(16_185_129/0.6)]"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    aria-hidden="true"
                  />
                )}
              </li>
            ))}
          </ul>
          <a
            href={profile.resume}
            download
            className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-card px-3 py-1.5 text-sm text-fg transition-colors hover:border-accent hover:text-accent"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            Resume
          </a>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <a
            href={profile.resume}
            download
            className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-card px-3 py-1.5 text-sm text-fg"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            Resume
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="rounded-lg p-2 text-muted hover:text-fg"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <ul id="mobile-menu" className="border-t border-line px-4 py-2 md:hidden">
          {navItems.map((n) => (
            <li key={n.href}>
              <a
                href={n.href}
                onClick={() => setOpen(false)}
                className={`block py-2.5 text-base ${linkClass(n.href)}`}
              >
                {n.label}
              </a>
            </li>
          ))}
        </ul>
      )}
      </div>
    </header>
  );
}
