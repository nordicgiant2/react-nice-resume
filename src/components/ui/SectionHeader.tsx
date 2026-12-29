interface SectionHeaderProps {
  index: string;
  label: string;
  title: string;
  description?: string;
  headingId: string;
}

export function SectionHeader({
  index,
  label,
  title,
  description,
  headingId,
}: SectionHeaderProps) {
  return (
    <div className="mb-10 max-w-2xl sm:mb-12">
      <div className="mb-3 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted">
        <span className="text-accent tabular-nums">{index}</span>
        <span className="h-px w-6 bg-border-strong" aria-hidden="true" />
        <span>{label}</span>
      </div>
      <h2
        id={headingId}
        className="text-2xl font-semibold tracking-[-0.025em] text-ink-primary sm:text-3xl"
      >
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-[15px] leading-relaxed text-ink-secondary">{description}</p>
      )}
    </div>
  );
}
