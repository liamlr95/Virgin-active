"use client";

import { CHAPTERS } from "@/content/chapters";

export function ProgressIndicator({ progress }: { progress: number }) {
  return (
    <div className="fixed right-6 top-1/2 z-30 -translate-y-1/2">
      <div className="relative h-[60vh] w-1 bg-ink/15">
        <div
          className="absolute left-0 top-0 w-full bg-ink transition-[height] duration-150"
          style={{ height: `${progress * 100}%` }}
        />
        {CHAPTERS.map((c) => (
          <div
            key={c.id}
            className="absolute -left-1.5 h-4 w-4 -translate-y-1/2 rounded-full border border-ink bg-paper"
            style={{ top: `${c.hotspotProgress * 100}%` }}
            title={c.title}
          />
        ))}
      </div>
      <div className="mt-3 label-eyebrow text-center">{Math.round(progress * 100)}%</div>
    </div>
  );
}
