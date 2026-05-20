"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import type { ChapterId } from "@/content/chapters";
import { useLenis } from "@/components/LenisProvider";

type OverlayState = {
  openId: ChapterId | null;
  savedScrollY: number;
  savedProgress: number;
  open: (id: ChapterId, progress: number) => void;
  close: () => void;
};

const Ctx = createContext<OverlayState | null>(null);

export function OverlayProvider({ children }: { children: React.ReactNode }) {
  const [openId, setOpenId] = useState<ChapterId | null>(null);
  const [savedScrollY, setSavedScrollY] = useState(0);
  const [savedProgress, setSavedProgress] = useState(0);
  const lenis = useLenis();

  const open = useCallback((id: ChapterId, progress: number) => {
    const y = window.scrollY;
    setSavedScrollY(y);
    setSavedProgress(progress);
    setOpenId(id);
    lenis?.stop();
    document.documentElement.style.overflow = "hidden";
  }, [lenis]);

  const close = useCallback(() => {
    setOpenId(null);
    document.documentElement.style.overflow = "";
    requestAnimationFrame(() => {
      lenis?.scrollTo(savedScrollY, { immediate: true, force: true });
      lenis?.start();
    });
  }, [lenis, savedScrollY]);

  const value = useMemo(
    () => ({ openId, savedScrollY, savedProgress, open, close }),
    [openId, savedScrollY, savedProgress, open, close],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useOverlayState() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useOverlayState must be used inside OverlayProvider");
  return ctx;
}
