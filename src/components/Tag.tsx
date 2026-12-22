export default function Tag({ children }: { children: React.ReactNode }) {
  return (
    <li className="rounded-md border border-line bg-bg/80 px-2 py-1 font-mono text-xs text-muted transition-colors duration-200 hover:border-accent/40 hover:text-fg">{children}</li>
  );
}

export function TagList({ tags, label }: { tags: string[]; label?: string }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label={label ?? "Technologies"}>
      {tags.map((t) => (
        <Tag key={t}>{t}</Tag>
      ))}
    </ul>
  );
}
