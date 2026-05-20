export function ZoneMarker({ label, index }: { label: string; index: number }) {
  return (
    <div
      className="absolute left-0 right-0 flex items-center gap-4 px-8"
      style={{ top: `${(index / 6) * 100}vh` }}
    >
      <div className="h-px flex-1 bg-ink/30" />
      <div className="label-eyebrow wire-border bg-paper px-3 py-1">{label}</div>
      <div className="h-px flex-1 bg-ink/30" />
    </div>
  );
}
