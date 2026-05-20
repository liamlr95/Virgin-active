"use client";

import { motion } from "framer-motion";
import type { Chapter } from "@/content/chapters";

type Props = {
  chapter: Chapter;
  active: boolean;
  visible: boolean;
  onClick: () => void;
  position: { left: string; top: string };
};

export function Hotspot({ chapter, active, visible, onClick, position }: Props) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      aria-label={`Open ${chapter.title}`}
      className="absolute z-20 flex items-center gap-3"
      style={position}
      initial={false}
      animate={{ opacity: visible ? 1 : 0.25, scale: active ? 1.1 : 1 }}
      transition={{ duration: 0.4 }}
    >
      <span className="relative inline-flex">
        <span className="absolute inset-0 rounded-full bg-accent/40 animate-ping" />
        <span className="relative inline-block h-4 w-4 rounded-full bg-accent ring-2 ring-ink" />
      </span>
      <span className="bg-paper/90 wire-border px-2 py-1 text-[10px] uppercase tracking-widest">
        Hotspot 0{chapter.index} · {chapter.title}
      </span>
    </motion.button>
  );
}
