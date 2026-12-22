import { profile } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <p className="mx-auto max-w-[880px] px-5 py-8 font-mono text-xs text-muted sm:px-8">
        © {new Date().getFullYear()} {profile.name} · Built with Next.js · Deployed on Vercel
      </p>
    </footer>
  );
}
