# MakeReign · Ten Years (Wireframe)

A scroll-driven, six-chapter microsite wireframe for MakeReign's 10th anniversary. Built with Next.js (App Router), TypeScript, Tailwind, Framer Motion, and Lenis. The 3D layer is a labelled placeholder; the surrounding scroll logic, hotspot system, and overlay shell are production-ready and designed so the placeholder can be swapped for a real Three.js Canvas without refactoring anything around it.

## Running locally

```bash
npm install
npm run dev
```

Then visit http://localhost:3000.

## Production build

```bash
npm run build
npm run start
```

## What's in here

**Four navigation states**

1. Loader (skippable after one second)
2. Entry page with the "Ten years of MakeReign" line and an Enter button
3. 3D placeholder experience: a fixed-viewport scene driven by a tall scroll container, six clickable hotspots at progress 0.08, 0.24, 0.40, 0.56, 0.72, 0.88, a side progress indicator, and zone markers
4. Detail overlays: full-screen, independently scrollable, with a close button that returns you to the exact scroll position you left from

**Scroll-and-resume**

This is the critical interaction. Implemented in `hooks/useOverlayState.tsx`:

- On open: save `window.scrollY`, set `documentElement.overflow: hidden`, call `lenis.stop()`
- On close: restore overflow, `lenis.scrollTo(savedY, { immediate: true, force: true })`, `lenis.start()`
- The `Experience3D` layer never unmounts, so scene state is preserved during overlays

**Six detail pages** with real copy

- 01 Our Origin Story (founder cards: Matt Thompson, Luke Engel, Justin Engel)
- 02 Craft Excellence (Woolworths anchor, Natalie de Canha portrait)
- 03 An Era of Evolution (Shelby Andrew, shifts sidebar)
- 04 A New Era (Teams as a Service, five practice areas, anchor clients)
- 05 Present Day (Grant Campbell, stats grid, Virgin Active and Collinson)
- 06 Our Future (commitments, three CTAs)

**Dev panel**

Bottom-left, toggle with `⌘/Ctrl+D`. Shows live scroll progress, scrollY, current overlay, and saved scroll state.

## Three.js swap target

Replace the contents of `components/Experience3D/PlaceholderScene.tsx` with a `<Canvas>` tree. The single input the future scene needs is `progress: number` (0..1). The hotspot layer, scroll-progress logic, overlay system, and zone markers sit outside this file and won't need to change.

## Project structure

```
app/
  layout.tsx                # Lenis provider, fonts, base styles
  page.tsx                  # orchestrates loader → entry → experience
  globals.css
components/
  Loader.tsx
  EntryPage.tsx
  Experience3D/
    index.tsx               # scroll-driven layer
    PlaceholderScene.tsx    # swap target for Three.js
    Hotspot.tsx
    ZoneMarker.tsx
    ProgressIndicator.tsx
  DetailOverlay/
    index.tsx               # overlay shell, close button, internal scroll
    pages/
      OriginStory.tsx
      CraftExcellence.tsx
      EraOfEvolution.tsx
      NewEra.tsx
      PresentDay.tsx
      OurFuture.tsx
  shared/
    PageShell.tsx
    FounderCard.tsx
    PullQuote.tsx
    StatsGrid.tsx
    PlaceholderBox.tsx
  LenisProvider.tsx
  DevPanel.tsx
hooks/
  useScrollProgress.ts
  useOverlayState.tsx
content/
  chapters.ts               # typed chapter config: id, title, hotspotProgress, zoneColour, component
```

## Deploy to Vercel

1. Push this branch to a GitHub repo
2. Import the repo at https://vercel.com/new
3. Framework auto-detects as Next.js. No env vars needed
4. Deploy
