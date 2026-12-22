"use client";

import { useRef } from "react";

type Props = React.HTMLAttributes<HTMLDivElement> & { as?: "div" | "article" };

/** Card wrapper with a subtle cursor-following emerald highlight. */
export default function Spotlight({ as: Tag = "div", className = "", children, ...rest }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--x", `${e.clientX - r.left}px`);
    el.style.setProperty("--y", `${e.clientY - r.top}px`);
  };

  return (
    <Tag ref={ref} onMouseMove={onMove} className={`spotlight ${className}`} {...rest}>
      {children}
    </Tag>
  );
}
