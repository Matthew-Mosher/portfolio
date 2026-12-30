interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  meta?: string;
}

export function SectionHeader({ index, eyebrow, title, meta }: SectionHeaderProps) {
  return (
    <div className="mb-10 flex flex-col gap-3 border-b border-rule pb-5 md:flex-row md:items-end md:justify-between">
      <div>
        <p className="mb-2 font-mono text-xs tracking-widest text-forest uppercase">
          <span className="text-copper">{index}.</span> {eyebrow}
        </p>
        <h2 className="font-serif text-3xl font-normal tracking-[-0.02em] text-ink sm:text-4xl">
          {title}
        </h2>
      </div>
      {meta && (
        <p className="font-mono text-xs tracking-wider text-ink-muted md:text-right">
          {meta}
        </p>
      )}
    </div>
  );
}
