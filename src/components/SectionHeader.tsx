interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  description,
}: SectionHeaderProps) {
  return (
    <div className="mb-10">
      <div className="mb-3 flex items-center gap-3">
        <span className="font-mono text-xs font-semibold tracking-widest text-accent">
          {index}
        </span>
        <span
          className="h-[1px] w-8"
          style={{ backgroundColor: "var(--border-strong)" }}
        />
        <span className="font-mono text-xs uppercase tracking-widest text-muted">
          {eyebrow}
        </span>
      </div>

      <h2 className="text-2xl font-bold tracking-tight text-primary sm:text-3xl">
        {title}
      </h2>

      {description && (
        <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-secondary sm:text-base">
          {description}
        </p>
      )}
    </div>
  );
}
