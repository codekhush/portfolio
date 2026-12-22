type Props = { id: string; num: string; title: string; ghost?: string; action?: React.ReactNode };

export default function SectionHeading({ id, num, title, ghost, action }: Props) {
  return (
    <div className="mb-12 flex flex-wrap items-end justify-between gap-6 sm:mb-14">
      <div>
        <p className="font-display text-xs font-semibold text-accent">{num}.</p>
        <div className="relative mt-3">
          <span
            aria-hidden="true"
            className="ghost-text pointer-events-none absolute -top-[0.32em] left-[0.35em] select-none whitespace-nowrap font-display text-[4.25rem] font-bold leading-none sm:text-[6.5rem]"
          >
            {ghost ?? title}
          </span>
          <h2 id={`${id}-heading`} className="relative font-display text-3xl font-bold tracking-tight sm:text-[2.6rem]">
            {title}
          </h2>
        </div>
      </div>
      {action}
    </div>
  );
}
