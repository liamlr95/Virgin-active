"use client";

import { CHAPTERS } from "@/content/chapters";

/**
 * Swap target. When the real Three.js Canvas lands, replace this component's
 * body with the <Canvas> tree. The scroll progress (0..1) is the single input
 * the future scene needs to drive camera/animation.
 */
export function PlaceholderScene({ progress }: { progress: number }) {
  const active = CHAPTERS.reduce((acc, c) =>
    Math.abs(progress - c.hotspotProgress) < Math.abs(progress - acc.hotspotProgress) ? c : acc,
  );
  return (
    <div
      className="absolute inset-0 transition-colors duration-700"
      style={{ background: active.zoneColour }}
    >
      <div className="absolute inset-0 opacity-40 [background-image:linear-gradient(#0F0F0E11_1px,transparent_1px),linear-gradient(90deg,#0F0F0E11_1px,transparent_1px)] [background-size:48px_48px]" />
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="wire-dashed px-6 py-4 bg-paper/60 text-center">
          <div className="label-eyebrow">3D PLACEHOLDER · SCENE SURFACE</div>
          <div className="mt-2 text-sm">{active.zoneLabel}</div>
          <div className="mt-1 text-xs text-mute">progress {progress.toFixed(3)}</div>
        </div>
      </div>
    </div>
  );
}
