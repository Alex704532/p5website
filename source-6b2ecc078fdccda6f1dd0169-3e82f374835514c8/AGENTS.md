# AGENTS.md

German-language single-page website for a school exam ("P5-Prüfung") about AI in marketing. The owner is a student who fills in researched content over time.

## Content rules

- **Never invent statistics, sources, or company results.** Unknown facts stay placeholders until the owner supplies them.
- All UI text is German and addresses the reader informally ("du").
- The seven chapters and their order are fixed by the owner. The outline item "Darstellung auf der Website" is a short part of chapter 7.
- The book source came from the owner's screenshot. The publisher page confirms title, authors, and 2018; the "3. Auflage" is unconfirmed and marked as such.
- The original book cover is copyrighted, so the page draws its own simplified one.

## Architecture

TanStack Start, React 19, Tailwind CSS 4, TypeScript strict. No backend and no storage.

- `src/content.ts`: all editable content. `[text]` renders as a highlighted placeholder; `null` is a missing number and gives an empty chart.
- `src/lib/rechnen.ts`: pure calculations (conversion rate, change, z-test) and German number parsing and formatting.
- `src/components/site/basis.tsx`: `Text` (placeholder parsing), `Kapitel`, `Abschnitt`, `Absaetze`.
- `src/components/site/kapitel.tsx`: the seven chapters.
- `src/components/site/rechner.tsx`: calculators, result table, bar charts.
- `src/components/site/{kopfzeile,titelbild,mindmap}.tsx`: navigation, hero, mind map.
- `src/routes/index.tsx`: composes the page. `src/routes/__root.tsx`: metadata and HTML shell.
- `src/components/ui/`: shadcn/ui components from the starter.
- `src/routeTree.gen.ts` is generated. Don't edit it.

## Conventions

- Colors are CSS variables in `src/styles.css`. Navy is dominant, violet is the accent.
- `reihe-a` is always before / group A, `reihe-b` always after / group B. The pair was checked for color-blind separation.
- Render content strings that may hold placeholders through `<Text>`.
- Chapter ids in `kapitel` drive the navigation and the scroll highlighting.
- The mind map connector lines rely on three equal-height rows per side.
- Domain identifiers are in German. Import with `@/`. Prettier: no semicolons, single quotes.
