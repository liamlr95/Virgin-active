export function StatsGrid({ stats }: { stats: { value: string; label: string }[] }) {
  return (
    <div className="grid grid-cols-1 gap-px bg-ink wire-border sm:grid-cols-2 lg:grid-cols-3">
      {stats.map((s) => (
        <div key={s.label} className="bg-paper p-6">
          <div className="text-4xl md:text-5xl">{s.value}</div>
          <div className="mt-2 text-sm text-mute">{s.label}</div>
        </div>
      ))}
    </div>
  );
}
