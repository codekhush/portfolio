type Props = { id: string; label: string; title?: string };

export default function SectionLabel({ id, label, title }: Props) {
  return (
    <div className="mb-8">
      <p className="font-mono text-sm text-accent">{`// ${label}`}</p>
      {title && (
        <h2 id={`${id}-heading`} className="mt-2 text-2xl font-semibold tracking-tight text-fg sm:text-3xl">
          {title}
        </h2>
      )}
    </div>
  );
}
