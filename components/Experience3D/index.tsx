"use client";

import { useScrollProgress } from "@/hooks/useScrollProgress";
import { useOverlayState } from "@/hooks/useOverlayState";
import { CHAPTERS } from "@/content/chapters";
import { PlaceholderScene } from "./PlaceholderScene";
import { Hotspot } from "./Hotspot";
import { ZoneMarker } from "./ZoneMarker";
import { ProgressIndicator } from "./ProgressIndicator";

const JOURNEY_VH = 700;

export function Experience3D() {
  const progress = useScrollProgress();
  const { open, openId } = useOverlayState();

  return (
    <>
      {/* Fixed scene layer */}
      <div className="fixed inset-0 z-0">
        <PlaceholderScene progress={progress} />

        {/* Hotspots positioned by proximity to current progress */}
        {CHAPTERS.map((c, i) => {
          const delta = c.hotspotProgress - progress;
          const visible = Math.abs(delta) < 0.12;
          // Stagger their on-screen position so they don't overlap.
          const left = `${20 + (i % 3) * 25}%`;
          const top = `${35 + (i % 2) * 25 + delta * 200}%`;
          return (
            <Hotspot
              key={c.id}
              chapter={c}
              active={Math.abs(delta) < 0.04}
              visible={visible}
              position={{ left, top }}
              onClick={() => open(c.id, progress)}
            />
          );
        })}
      </div>

      <ProgressIndicator progress={progress} />

      {/* Tall scroll spacer drives the journey */}
      <div className="relative" style={{ height: `${JOURNEY_VH}vh` }}>
        {CHAPTERS.map((c, i) => (
          <ZoneMarker key={c.id} label={c.zoneLabel} index={i} />
        ))}
        {/* Header label at the very top */}
        <div className="pointer-events-none absolute left-0 right-0 top-6 flex justify-between px-8 label-eyebrow">
          <span>MakeReign · Ten Years · Wireframe</span>
          <span>{openId ? `Overlay: ${openId}` : "Scroll to explore"}</span>
        </div>
      </div>
    </>
  );
}
