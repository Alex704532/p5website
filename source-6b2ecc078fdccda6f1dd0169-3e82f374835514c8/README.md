# Kluge Algorithmen, mehr Kunden

Website zur P5-Prüfung über KI-gestütztes Marketing. Eine Seite mit sieben Kapiteln, einer Mindmap, zwei Rechnern mit Diagrammen und einem Quellenteil.

## Inhalte bearbeiten

Alle Inhalte stehen in **`src/content.ts`**.

- Text in `[eckigen Klammern]` ist ein Platzhalter und erscheint violett markiert. Ersetze ihn samt Klammern.
- `null` steht für eine fehlende Zahl. Trage zum Beispiel `12.5` ein, dann erscheinen Diagramm und Berechnung.
- Trage nur Zahlen ein, für die du eine Quelle hast.

Die kurzen Erklärtexte zu den Formeln stehen in `src/components/site/kapitel.tsx`.

## Noch zu ergänzen

- Angaben zu Person, Schule und Fächern
- Jahreszahlen zur Digitalisierung und zum KI-Marketing
- Werte für den Vorher-Nachher-Vergleich und den A/B-Test
- Drei Praxisbeispiele und drei Statistiken mit Quellen
- Abwägung, Fazit, eigene Bewertung und Hilfsmittel
- Auflage des Buches im Impressum prüfen

## Lokal starten

Benötigt Node 24 und pnpm.

```bash
pnpm install
pnpm dev
```

Danach `http://localhost:3000` öffnen.

## Technik

TanStack Start, React, TypeScript und Tailwind CSS, veröffentlicht auf Netlify. Es gibt keine Datenbank; Eingaben in den Rechnern werden nicht gespeichert.
