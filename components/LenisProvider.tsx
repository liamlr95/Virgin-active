"use client";

import Lenis from "@studio-freight/lenis";
import { createContext, useContext, useEffect, useRef, useState } from "react";

type Ctx = { lenis: Lenis | null };
const LenisCtx = createContext<Ctx>({ lenis: null });

export function useLenis() {
  return useContext(LenisCtx).lenis;
}

export function LenisProvider({ children }: { children: React.ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const instance = new Lenis({ duration: 1.2, smoothWheel: true });
    setLenis(instance);

    const raf = (time: number) => {
      instance.raf(time);
      rafRef.current = requestAnimationFrame(raf);
    };
    rafRef.current = requestAnimationFrame(raf);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      instance.destroy();
    };
  }, []);

  return <LenisCtx.Provider value={{ lenis }}>{children}</LenisCtx.Provider>;
}
