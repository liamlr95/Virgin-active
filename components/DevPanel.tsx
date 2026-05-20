"use client";

import { useEffect, useState } from "react";
import { useScrollProgress } from "@/hooks/useScrollProgress";
import { useOverlayState } from "@/hooks/useOverlayState";

export function DevPanel() {
  const [open, setOpen] = useState(true);
  const progress = useScrollProgress();
  const { openId, savedScrollY, savedProgress } = useOverlayState();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "d" && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        setOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="fixed bottom-4 left-4 z-[200] font-mono text-[11px]">
      {open ? (
        <div className="wire-border bg-paper p-3 min-w-[260px]">
          <div className="flex items-center justify-between mb-2">
            <span className="label-eyebrow">Dev Panel</span>
            <button onClick={() => setOpen(false)} className="text-mute hover:text-ink">×</button>
          </div>
          <div className="space-y-1">
            <Row k="progress" v={progress.toFixed(4)} />
            <Row k="scrollY" v={typeof window !== "undefined" ? String(Math.round(window.scrollY)) : "—"} />
            <Row k="overlay" v={openId ?? "(closed)"} />
            <Row k="savedScrollY" v={String(Math.round(savedScrollY))} />
            <Row k="savedProgress" v={savedProgress.toFixed(4)} />
          </div>
          <div className="mt-2 text-mute">⌘/Ctrl+D to toggle</div>
        </div>
      ) : (
        <button
          onClick={() => setOpen(true)}
          className="wire-border bg-paper px-2 py-1 label-eyebrow"
        >
          Dev
        </button>
      )}
    </div>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex justify-between gap-4">
      <span className="text-mute">{k}</span>
      <span>{v}</span>
    </div>
  );
}
