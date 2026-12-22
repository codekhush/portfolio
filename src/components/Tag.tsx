export default function Tag({ children }: { children: React.ReactNode }) {
  return <li className="rounded bg-[#2a2a2a] px-2.5 py-1 text-xs text-muted">{children}</li>;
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
