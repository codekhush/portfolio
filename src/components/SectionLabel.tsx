type Props = { id: string; label: string; title?: string };

export default function SectionLabel({ id, label, title }: Props) {
  return (
    <div className="mb-9">
      <div className="flex items-center gap-4">
        <p className="shrink-0 font-mono text-sm text-accent">{`// ${label}`}</p>
        <span className="h-px flex-1 bg-gradient-to-r from-line-strong to-transparent" aria-hidden="true" />
      </div>
      {title && (
        <h2 id={`${id}-heading`} className="mt-3 text-2xl font-semibold tracking-tight text-fg sm:text-3xl">
          {title}
        </h2>
      )}
    </div>
  );
}
