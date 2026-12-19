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
      <div className="mb-2.5 flex items-center gap-2.5 font-mono text-xs">
        <span className="text-muted">{index}</span>
        <span className="text-muted">/</span>
        <span className="uppercase tracking-widest text-muted">{eyebrow}</span>
      </div>

      <h2 className="text-2xl font-semibold tracking-tight text-primary sm:text-3xl">
        {title}
      </h2>

      {description && (
        <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-secondary">
          {description}
        </p>
      )}
    </div>
  );
}
