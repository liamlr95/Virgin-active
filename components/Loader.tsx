"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export function Loader({ onDone }: { onDone: () => void }) {
  const [pct, setPct] = useState(0);
  const [canSkip, setCanSkip] = useState(false);

  useEffect(() => {
    const start = performance.now();
    const duration = 2400;
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      setPct(Math.round(p * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else onDone();
    };
    raf = requestAnimationFrame(tick);
    const t = setTimeout(() => setCanSkip(true), 1000);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(t);
    };
  }, [onDone]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink text-paper"
    >
      <div className="text-5xl md:text-7xl tracking-tight">MakeReign</div>
      <div className="mt-6 h-px w-48 bg-paper/30">
        <div className="h-full bg-paper transition-[width] duration-100" style={{ width: `${pct}%` }} />
      </div>
      <div className="mt-3 label-eyebrow">{pct}%</div>
      {canSkip && (
        <button
          type="button"
          onClick={onDone}
          className="absolute bottom-8 right-8 label-eyebrow wire-border border-paper px-3 py-2 hover:bg-paper hover:text-ink"
        >
          Skip Loader →
        </button>
      )}
    </motion.div>
  );
}
