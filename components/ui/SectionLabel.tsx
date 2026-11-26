type Props = { index: string; children: React.ReactNode };

// Mono section marker, e.g. "// 02 — About"
export function SectionLabel({ index, children }: Props) {
  return (
    <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-accent">
      <span>{`// ${index}`}</span>
      <span className="h-px w-10 bg-accent/60" />
      <span className="text-muted">{children}</span>
    </p>
  );
}
