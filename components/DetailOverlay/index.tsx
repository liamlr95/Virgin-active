"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CHAPTERS } from "@/content/chapters";
import { useOverlayState } from "@/hooks/useOverlayState";

export function DetailOverlay() {
  const { openId, close } = useOverlayState();
  const chapter = CHAPTERS.find((c) => c.id === openId) ?? null;

  return (
    <AnimatePresence>
      {chapter && (
        <motion.div
          key={chapter.id}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 bg-paper text-ink"
          role="dialog"
          aria-modal="true"
          aria-label={chapter.title}
        >
          {/* Top bar */}
          <div className="sticky top-0 z-10 flex items-center justify-between border-b border-ink bg-paper px-6 py-3">
            <div className="label-eyebrow">
              Chapter 0{chapter.index} · {chapter.title}
            </div>
            <button
              type="button"
              onClick={close}
              className="wire-border px-3 py-1 label-eyebrow hover:bg-ink hover:text-paper transition-colors"
              aria-label="Close overlay"
            >
              Close Overlay ✕
            </button>
          </div>

          <div className="overlay-scroll h-[calc(100vh-49px)] overflow-y-auto">
            <chapter.component />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
