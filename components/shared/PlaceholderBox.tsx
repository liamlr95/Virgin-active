export function PlaceholderBox({
  label,
  ratio = "4/5",
  className = "",
}: {
  label: string;
  ratio?: string;
  className?: string;
}) {
  return (
    <div
      className={`wire-dashed flex items-center justify-center bg-paper text-ink/60 label-eyebrow ${className}`}
      style={{ aspectRatio: ratio }}
    >
      {label}
    </div>
  );
}
