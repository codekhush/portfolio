"use client";

import { motion, useReducedMotion } from "framer-motion";
import { heroTerminal, type TerminalLine } from "@/data/portfolio";

const prefix: Record<TerminalLine["kind"], { sign: string; color: string }> = {
  cmd: { sign: "$", color: "text-accent" },
  out: { sign: "→", color: "text-muted/70" },
  tool: { sign: "⚙", color: "text-fg" },
  ok: { sign: "✓", color: "text-accent" },
};

export default function Terminal() {
  const reduce = useReducedMotion();
  const step = 0.45;

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.15, ease: [0.21, 0.47, 0.32, 0.98] }}
      className="overflow-hidden rounded-xl border border-line bg-card/80 shadow-[0_20px_60px_-20px_rgb(0_0_0/0.8)] backdrop-blur-sm"
      role="img"
      aria-label="Illustrative terminal output: an AI agent reads a call transcript, extracts the outcome, creates a CRM lead and books an appointment."
    >
      <div className="flex items-center gap-2 border-b border-line px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#2a2a2a]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#2a2a2a]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#2a2a2a]" />
        <p className="ml-2 truncate font-mono text-[11px] text-muted">{heroTerminal.title}</p>
      </div>

      <div className="space-y-1.5 overflow-x-auto px-4 py-4 font-mono text-[12px] leading-relaxed sm:px-5 sm:text-[13px]" aria-hidden="true">
        {heroTerminal.lines.map((line, i) => {
          const p = prefix[line.kind];
          return (
            <motion.div
              key={i}
              initial={reduce ? false : { opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: 0.6 + i * step }}
              className="flex items-baseline gap-3 sm:whitespace-nowrap"
            >
              <span className={`w-3 shrink-0 text-center ${p.color}`}>{p.sign}</span>
              <span className={`min-w-0 break-words ${line.kind === "cmd" || line.kind === "ok" ? "text-fg" : "text-muted"}`}>
                {line.text}
              </span>
              {line.meta && (
                <span
                  className={`ml-auto hidden shrink-0 pl-6 sm:inline ${
                    line.kind === "tool" || line.kind === "ok" ? "text-accent" : "text-muted"
                  }`}
                >
                  {line.meta}
                </span>
              )}
            </motion.div>
          );
        })}
        <motion.div
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 + heroTerminal.lines.length * step }}
          className="flex items-baseline gap-3"
        >
          <span className="w-3 shrink-0 text-center text-accent">$</span>
          <span className="caret inline-block h-[1.05em] w-[7px] translate-y-[2px] bg-accent/80" />
        </motion.div>
      </div>
    </motion.div>
  );
}
