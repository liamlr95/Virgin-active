"use client";

import { AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Loader } from "@/components/Loader";
import { EntryPage } from "@/components/EntryPage";
import { Experience3D } from "@/components/Experience3D";
import { DetailOverlay } from "@/components/DetailOverlay";
import { DevPanel } from "@/components/DevPanel";
import { OverlayProvider } from "@/hooks/useOverlayState";

type Phase = "loader" | "entry" | "experience";

export default function Page() {
  const [phase, setPhase] = useState<Phase>("loader");

  return (
    <OverlayProvider>
      <AnimatePresence mode="wait">
        {phase === "loader" && (
          <Loader key="loader" onDone={() => setPhase("entry")} />
        )}
        {phase === "entry" && (
          <EntryPage key="entry" onEnter={() => setPhase("experience")} />
        )}
      </AnimatePresence>

      {phase === "experience" && (
        <>
          <Experience3D />
          <DetailOverlay />
          <DevPanel />
        </>
      )}
    </OverlayProvider>
  );
}
