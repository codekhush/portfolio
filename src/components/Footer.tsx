import { profile } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="bg-bg-deep">
      <div className="mx-auto flex max-w-[1100px] flex-col gap-3 px-5 py-8 text-xs text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>
          © {new Date().getFullYear()} {profile.name} · Built with Next.js · Deployed on Vercel
        </p>
        <a href="#top" className="font-display font-semibold uppercase tracking-wider transition-colors hover:text-accent">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
