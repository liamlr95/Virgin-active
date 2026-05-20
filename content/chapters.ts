import type { ComponentType } from "react";
import OriginStory from "@/components/DetailOverlay/pages/OriginStory";
import CraftExcellence from "@/components/DetailOverlay/pages/CraftExcellence";
import EraOfEvolution from "@/components/DetailOverlay/pages/EraOfEvolution";
import NewEra from "@/components/DetailOverlay/pages/NewEra";
import PresentDay from "@/components/DetailOverlay/pages/PresentDay";
import OurFuture from "@/components/DetailOverlay/pages/OurFuture";

export type ChapterId =
  | "origin"
  | "craft"
  | "evolution"
  | "new-era"
  | "present"
  | "future";

export type Chapter = {
  id: ChapterId;
  index: number;
  zoneLabel: string;
  title: string;
  hotspotProgress: number;
  zoneColour: string;
  component: ComponentType;
};

export const CHAPTERS: Chapter[] = [
  { id: "origin",    index: 1, zoneLabel: "ZONE 01 · ORIGIN",    title: "Our Origin Story",    hotspotProgress: 0.08, zoneColour: "#EFE8DA", component: OriginStory },
  { id: "craft",     index: 2, zoneLabel: "ZONE 02 · CRAFT",     title: "Craft Excellence",    hotspotProgress: 0.24, zoneColour: "#E6D9C2", component: CraftExcellence },
  { id: "evolution", index: 3, zoneLabel: "ZONE 03 · EVOLUTION", title: "An Era of Evolution", hotspotProgress: 0.40, zoneColour: "#D8C6A9", component: EraOfEvolution },
  { id: "new-era",   index: 4, zoneLabel: "ZONE 04 · NEW ERA",   title: "A New Era",           hotspotProgress: 0.56, zoneColour: "#C7B393", component: NewEra },
  { id: "present",   index: 5, zoneLabel: "ZONE 05 · PRESENT",   title: "Present Day",         hotspotProgress: 0.72, zoneColour: "#A89878", component: PresentDay },
  { id: "future",    index: 6, zoneLabel: "ZONE 06 · FUTURE",    title: "Our Future",          hotspotProgress: 0.88, zoneColour: "#3A3A36", component: OurFuture },
];
