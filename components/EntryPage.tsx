"use client";

import { motion } from "framer-motion";

export function EntryPage({ onEnter }: { onEnter: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed inset-0 z-[90] flex flex-col bg-paper text-ink"
    >
      <header className="flex items-center justify-between px-8 py-6">
        <div className="label-eyebrow">MakeReign · Est. 2016</div>
        <div className="label-eyebrow">Cape Town · Dublin · Amsterdam</div>
      </header>

      <main className="flex flex-1 flex-col items-center justify-center px-6 text-center">
        <div className="label-eyebrow text-mute mb-6">10TH ANNIVERSARY MICROSITE · WIREFRAME</div>
        <h1 className="text-5xl leading-tight md:text-8xl">Ten years of MakeReign</h1>
        <p className="mt-6 max-w-2xl text-mute md:text-lg">
          A six-chapter journey through a decade of the studio: from three brothers and a belief, through years of craft, the shift to remote, the repositioning into Teams as a Service, the AI-first present, and the next ten years.
        </p>
        <button
          type="button"
          onClick={onEnter}
          className="mt-12 wire-border bg-ink text-paper px-8 py-4 label-eyebrow hover:bg-accent hover:text-ink transition-colors"
        >
          Enter Site →
        </button>
      </main>

      <footer className="flex items-center justify-between px-8 py-6 label-eyebrow text-mute">
        <div>Better design builds better companies.</div>
        <div>Scroll-driven · Six chapters</div>
      </footer>
    </motion.div>
  );
}
