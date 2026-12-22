"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navItems, profile } from "@/data/portfolio";

export default function Nav() {
  const [active, setActive] = useState<string>("");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const sections = navItems
      .map((n) => document.getElementById(n.href.slice(1)))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" },
    );
    sections.forEach((s) => observer.observe(s));

    const onScroll = () => {
      setScrolled(window.scrollY > 10);
      if (window.scrollY < 200) setActive("");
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

  const allItems = [{ label: "Home", href: "#top" }, ...navItems];
  const isActive = (href: string) => (href === "#top" ? active === "" : active === href.slice(1));

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-300 ${
        scrolled || open ? "bg-bg/95 shadow-[0_1px_0_0_#2c2c2c] backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <nav aria-label="Primary" className="mx-auto flex h-[68px] max-w-[1100px] items-center justify-between px-5 sm:px-8">
        <a href="#top" onClick={() => setOpen(false)} className="font-display text-xl font-bold tracking-tight">
          Khushal<span className="text-accent">.</span>
        </a>

        <ul className="hidden items-center gap-9 md:flex">
          {allItems.map((n) => (
            <li key={n.href} className="relative">
              <a
                href={n.href}
                aria-current={isActive(n.href) ? "true" : undefined}
                className={`text-[13px] font-medium transition-colors ${
                  isActive(n.href) ? "text-white" : "text-muted hover:text-white"
                }`}
              >
                {n.label}
              </a>
              {isActive(n.href) && (
                <motion.span
                  layoutId="nav-underline"
                  className="absolute -bottom-2 left-0 right-0 h-0.5 rounded-full bg-accent"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  aria-hidden="true"
                />
              )}
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href={profile.resume}
            download
            className="bg-orange-grad rounded-md px-4 py-2 font-display text-[11px] font-semibold uppercase tracking-wider text-white transition-[filter] hover:brightness-110"
          >
            Resume
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="rounded-md p-2 text-muted hover:text-white md:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <ul id="mobile-menu" className="border-t border-line px-5 py-2 md:hidden">
          {allItems.map((n) => (
            <li key={n.href}>
              <a
                href={n.href}
                onClick={() => setOpen(false)}
                className={`block py-3 text-[15px] font-medium ${isActive(n.href) ? "text-accent" : "text-muted"}`}
              >
                {n.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
