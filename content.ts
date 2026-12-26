/**
 * ALLE INHALTE DER WEBSITE
 * ========================
 * Hier änderst du Texte, Zahlen und Quellen. Der Rest passt sich an.
 *
 * 1. Text in [eckigen Klammern] ist ein Platzhalter und wird auf der Website
 *    violett markiert. Ersetze ihn samt Klammern durch deinen eigenen Text,
 *    dann verschwindet die Markierung.
 * 2. `null` bedeutet: Diese Zahl fehlt noch. Trage eine Zahl ohne
 *    Anführungszeichen ein, mit Punkt als Komma, z. B. 12.5 für 12,5.
 *    Diagramme und Berechnungen erscheinen dann automatisch.
 * 3. Trage nur Zahlen ein, für die du eine Quelle hast.
 */

export type Zahl = number | null

/* ---------- Titel und Angaben zur Prüfung ---------- */

export const projekt = {
  kurztitel: 'KI & Marketing',
  titel: 'Kluge Algorithmen, mehr Kunden',
  untertitel: 'Wie Künstliche Intelligenz das moderne Marketing revolutioniert',
  leitfrage:
    'Inwiefern kann KI-gestütztes Marketing den wirtschaftlichen Erfolg von Unternehmen beeinflussen, und was zeigen Statistiken und Praxisbeispiele darüber?',
  angaben: [
    { name: 'Prüfung', wert: 'P5-Prüfung' },
    { name: 'Name', wert: 'Alex Barbu' },
    { name: 'Schule', wert: 'Gesamtschule-Bremen-Ost' },
    { name: 'Fächer', wert: 'Mathe und Geschichte' },
    { name: 'Schuljahr', wert: '2026/2027' },
  ],
}

/* ---------- Navigation: die sieben Bereiche ---------- */

export const kapitel = [
  { id: 'einleitung', titel: 'Einleitung', kurz: 'Einleitung' },
  {
    id: 'entwicklung',
    titel: 'Entwicklung von Marketing und Werbung',
    kurz: 'Entwicklung',
  },
  { id: 'ki', titel: 'KI im modernen Marketing', kurz: 'KI im Marketing' },
  {
    id: 'mathematik',
    titel: 'Mathematische Untersuchung des wirtschaftlichen Erfolgs',
    kurz: 'Mathematik',
  },
  { id: 'praxis', titel: 'Praxisbeispiele', kurz: 'Praxis' },
  {
    id: 'chancen-grenzen',
    titel: 'Chancen und Grenzen',
    kurz: 'Chancen & Grenzen',
  },
  { id: 'fazit', titel: 'Fazit und Quellen', kurz: 'Fazit & Quellen' },
]

/* ---------- 1. Einleitung ---------- */

export const einleitung = {
  motivation: [
    'Ich interessiere mich für Business und für Künstliche Intelligenz, weil ich KI selbst nutze. Sie verändert unseren Alltag und auch die Werbung, die wir jeden Tag sehen.',
    'Auf das Thema bin ich gekommen, weil KI immer häufiger eingesetzt wird. Ich wollte wissen, wie Unternehmen sie nutzen und ob sie dadurch wirtschaftlich erfolgreicher werden.',
    '[Ergänze ein persönliches Beispiel: Wo ist dir KI in der Werbung zuletzt selbst aufgefallen?]',
  ],
  leitfrageErklaerung:
    'Die Frage hat zwei Teile. Zuerst geht es darum, auf welchen Wegen KI den Erfolg beeinflussen kann. Danach wird geprüft, ob sich dieser Einfluss mit Zahlen und echten Beispielen belegen lässt.',
}

export const mindmap = {
  mitte: 'KI und Marketing',
  links: [
    {
      titel: 'Warum dieses Thema?',
      punkte: [
        'Interesse an Business und KI, weil ich KI selbst nutze',
        'KI verändert unseren Alltag und die Werbung',
        'Unternehmen können dadurch mehr verdienen',
      ],
    },
    {
      titel: 'Grundlagen',
      punkte: [
        'KI: erkennt Muster und verarbeitet Daten',
        'Marketing: macht Produkte und Dienstleistungen bekannt',
        'Ziel: Werbung gezielter gestalten',
        'Erfolg: Klicks, Verkäufe, Interessen und Suchverhalten',
      ],
    },
    {
      titel: 'Wirtschaftlicher Erfolg',
      punkte: [
        'Mehr Käufe und Umsatz',
        'Höherer Gewinn und Kundenbindung',
        'Höhere Effizienz',
        'Weniger Werbekosten und Zeitaufwand',
        'Höhere Kaufwahrscheinlichkeit',
      ],
    },
  ],
  rechts: [
    {
      titel: 'Wie kam ich darauf?',
      punkte: [
        'KI wird immer mehr eingesetzt',
        'Ich wollte wissen, wie Unternehmen sie nutzen',
      ],
    },
    {
      titel: 'Einsatz von KI im Marketing',
      punkte: [
        'Personalisierte Werbung',
        'Chatbots für Fragen und Einkäufe',
        'Kundenverhalten analysieren, z. B. Rezensionen',
        'Produktempfehlungen in Onlineshops',
        'Texte und Bilder für Werbeanzeigen erstellen',
      ],
    },
    {
      titel: 'Statistischer Nachweis',
      punkte: [
        'Conversion-Rate, Umsatz und Kosten',
        'Vorher-Nachher-Vergleich und A/B-Test',
        'Diagramme und echte Unternehmensbeispiele',
      ],
    },
  ],
}

/* ---------- 2. Entwicklung ---------- */

export type Station = {
  zeit: string
  text: string
  /** true = belegt durch das Buch, S. 10 */
  buch?: boolean
}

export const entwicklung: {
  titel: string
  einleitung: string
  stationen: Station[]
}[] = [
  {
    titel: 'Marketing und Werbung früher',
    einleitung:
      'Schon früher wurden Waren durch Handel und Werbung bekannt gemacht. Die Botschaft richtete sich an alle, die gerade in der Nähe waren.',
    stationen: [
      {
        zeit: 'Antike',
        text: 'Werbetafeln machen auf Waren aufmerksam.',
        buch: true,
      },
      {
        zeit: '600 bis 1500',
        text: 'Marktschreier preisen ihre Waren auf Märkten an.',
        buch: true,
      },
      {
        zeit: '1849',
        text: 'Die Pressefreiheit in Preußen führt zu mehr geschäftlichen Zeitungsanzeigen.',
        buch: true,
      },
      {
        zeit: 'Danach',
        text: 'Technische Neuerungen entwickeln die Werbung immer weiter.',
        buch: true,
      },
    ],
  },
  {
    titel: 'Digitalisierung und Internet',
    einleitung:
      'Im Internet lässt sich messen, wer eine Anzeige sieht, anklickt und danach kauft. Werbung kann dadurch an einzelne Zielgruppen angepasst werden.',
    stationen: [
      {
        zeit: '[Jahr]',
        text: '[Erste Werbung im Internet: Was geschah, und welche Quelle belegt es?]',
      },
      {
        zeit: '[Jahr]',
        text: '[Suchmaschinen und soziale Netzwerke: Wie veränderten sie die Werbung?]',
      },
    ],
  },
  {
    titel: 'Übergang zum KI-gestützten Marketing',
    einleitung:
      'Je mehr Daten entstehen, desto schwerer lassen sie sich von Hand auswerten. KI-Systeme suchen darin selbst nach Mustern und leiten Vorhersagen ab.',
    stationen: [
      {
        zeit: '[Jahr]',
        text: '[Ein wichtiger Schritt zum KI-Marketing, mit Quelle]',
      },
      {
        zeit: 'Heute',
        text: '[Aktueller Stand: Wie verbreitet ist KI im Marketing? Mit Quelle]',
      },
    ],
  },
]

/* ---------- 3. KI im modernen Marketing ---------- */

export const begriffe = [
  {
    wort: 'Künstliche Intelligenz',
    text: 'Computersysteme, die Daten verarbeiten, darin Muster erkennen und daraus Vorhersagen oder Inhalte erzeugen.',
  },
  {
    wort: 'Marketing',
    text: 'Alle Maßnahmen, mit denen ein Unternehmen Produkte und Dienstleistungen bekannt macht und verkauft.',
  },
]

export const einsatzgebiete = [
  {
    gruppe: 'Werbung und Kundenanalyse',
    eintraege: [
      {
        titel: 'Kundenverhalten analysieren',
        daten: 'Klicks, Käufe, Suchanfragen, Rezensionen',
        aufgabe: 'Findet Gruppen mit ähnlichem Verhalten',
        nutzen: 'Das Unternehmen versteht, was Kunden wollen',
      },
    ],
  },
  {
    gruppe: 'Personalisierung und Empfehlungen',
    eintraege: [
      {
        titel: 'Personalisierte Werbung',
        daten: 'Interessen und bisheriges Verhalten',
        aufgabe: 'Schätzt, welche Anzeige zu wem passt',
        nutzen: 'Weniger Werbung geht an die falschen Personen',
      },
      {
        titel: 'Produktempfehlungen',
        daten: 'Angesehene und gekaufte Artikel',
        aufgabe: 'Vergleicht sie mit den Käufen anderer Kunden',
        nutzen: 'Passende Artikel werden leichter gefunden',
      },
    ],
  },
  {
    gruppe: 'Chatbots und Werbeinhalte',
    eintraege: [
      {
        titel: 'Chatbots',
        daten: 'Fragen der Kunden, Produktinformationen',
        aufgabe: 'Versteht die Frage und formuliert eine Antwort',
        nutzen: 'Hilfe rund um die Uhr, auch beim Einkauf',
      },
      {
        titel: 'Texte und Bilder erstellen',
        daten: 'Vorgaben zu Produkt, Stil und Zielgruppe',
        aufgabe: 'Erzeugt mehrere Entwürfe für Anzeigen',
        nutzen: 'Entwürfe entstehen schneller und lassen sich testen',
      },
    ],
  },
]

export const kiBeispiel =
  '[Ergänze ein eigenes Beispiel, etwa einen Screenshot einer Produktempfehlung mit kurzer Erklärung.]'

/* ---------- 4. Mathematische Untersuchung ---------- */

export type Kennzahlen = {
  besucher: Zahl
  kaeufe: Zahl
  umsatz: Zahl
  kosten: Zahl
}

/** Werte vor und nach der Einführung von KI (Umsatz und Kosten in Euro). */
export const vorherNachher: {
  vorher: Kennzahlen
  nachher: Kennzahlen
  quelle: string
} = {
  vorher: { besucher: null, kaeufe: null, umsatz: null, kosten: null },
  nachher: { besucher: null, kaeufe: null, umsatz: null, kosten: null },
  quelle: '[Quelle der Zahlen oder „eigenes Rechenbeispiel“]',
}

/** Gruppe A sieht Werbung ohne KI, Gruppe B Werbung mit KI. */
export const abTest: {
  a: { besucher: Zahl; kaeufe: Zahl }
  b: { besucher: Zahl; kaeufe: Zahl }
  quelle: string
} = {
  a: { besucher: null, kaeufe: null },
  b: { besucher: null, kaeufe: null },
  quelle: '[Quelle der Zahlen oder „eigenes Rechenbeispiel“]',
}

export const auswertung =
  '[Beschreibe in zwei bis drei Sätzen, was deine Berechnungen zeigen und wie sicher das Ergebnis ist.]'

/* ---------- 5. Praxisbeispiele ---------- */

export const praxisbeispiele = [
  {
    einsatz: 'Produktempfehlungen',
    unternehmen: '[Unternehmen 1]',
    branche: '[Branche]',
    beschreibung: '[Wie setzt das Unternehmen KI ein?]',
    ergebnis: '[Belegtes Ergebnis mit Zeitraum]',
    quelle: '[Quelle]',
  },
  {
    einsatz: 'Personalisierte Werbung',
    unternehmen: '[Unternehmen 2]',
    branche: '[Branche]',
    beschreibung: '[Wie setzt das Unternehmen KI ein?]',
    ergebnis: '[Belegtes Ergebnis mit Zeitraum]',
    quelle: '[Quelle]',
  },
  {
    einsatz: 'Chatbot oder Werbeinhalte',
    unternehmen: '[Unternehmen 3]',
    branche: '[Branche]',
    beschreibung: '[Wie setzt das Unternehmen KI ein?]',
    ergebnis: '[Belegtes Ergebnis mit Zeitraum]',
    quelle: '[Quelle]',
  },
]

/** Prozentwerte aus Studien. `prozent` ist eine Zahl von 0 bis 100. */
export const statistiken: {
  aussage: string
  prozent: Zahl
  quelle: string
}[] = [
  {
    aussage: '[Anteil der Unternehmen, die KI im Marketing nutzen]',
    prozent: null,
    quelle: '[Studie, Jahr]',
  },
  {
    aussage: '[Anteil der Unternehmen, die von mehr Umsatz berichten]',
    prozent: null,
    quelle: '[Studie, Jahr]',
  },
  {
    aussage: '[Anteil der Kunden, die personalisierte Werbung gut finden]',
    prozent: null,
    quelle: '[Studie, Jahr]',
  },
]

/* ---------- 6. Chancen und Grenzen ---------- */

export const chancen = [
  {
    titel: 'Mehr Käufe und Umsatz',
    text: 'Passende Werbung kann die Wahrscheinlichkeit erhöhen, dass jemand kauft.',
  },
  {
    titel: 'Weniger Kosten und Zeitaufwand',
    text: 'Aufgaben wie Auswertung und Textentwürfe lassen sich teilweise automatisieren.',
  },
  {
    titel: 'Stärkere Kundenbindung',
    text: 'Schnelle Antworten und passende Angebote können Kunden zum Wiederkommen bewegen.',
  },
]

export const grenzen = [
  {
    titel: 'Datenschutz',
    text: 'Personalisierung braucht persönliche Daten. In der EU regelt die DSGVO, wie sie verarbeitet werden dürfen.',
  },
  {
    titel: 'Fehler und Verzerrungen',
    text: 'KI kann falsche Inhalte erzeugen oder Gruppen benachteiligen, wenn die Daten einseitig sind.',
  },
  {
    titel: 'Schwieriger Nachweis',
    text: 'Steigt der Umsatz, können auch Saison, Preise oder andere Werbung der Grund sein.',
  },
]

export const abwaegung =
  '[Wäge ab: Welche Chance und welche Grenze ist nach deiner Recherche am wichtigsten, und warum?]'

/* ---------- 7. Fazit und Quellen ---------- */

export const fazit = {
  antwort: [
    '[Beantworte die Leitfrage in einem klaren Satz.]',
    '[Begründe die Antwort mit deinem stärksten Rechenergebnis und einem Praxisbeispiel.]',
  ],
  bewertung: [
    '[Deine eigene Meinung: Überwiegen für dich die Chancen oder die Grenzen?]',
    '[Ausblick: Welche Frage bleibt offen?]',
  ],
}

export const darstellung = [
  'Die historische Entwicklung steht als Zeitleiste in Kapitel 2.',
  'Die mathematischen Ergebnisse stehen als Rechner, Tabelle und Diagramm in Kapitel 4.',
  'Praxisbeispiele und Statistiken stehen mit ihrer Quelle in Kapitel 5.',
]

export const buch = {
  titel: 'Digitale Marketing Evolution',
  untertitel: 'Wer klassisch wirbt, stirbt',
  autoren: 'Felix Holzapfel, Klaus Holzapfel, Sarah Petifourt, Patrick Dörfler',
  verlag: 'BusinessVillage, 2018',
  auflage: '3. Auflage [im Impressum prüfen]',
  verwendet: 'Seite 10, für die Geschichte der Werbung in Kapitel 2',
  link: 'https://businessvillage.de/DIGITALE-MARKETING-EVOLUTION/eb-958.html',
}

/** `link` leer lassen ('') oder eine vollständige Adresse mit https:// eintragen. */
export const quellen = [
  {
    art: 'Studie',
    angabe: '[Autor oder Institut: Titel der Studie, Jahr]',
    abgerufen: '[Abrufdatum]',
    link: '',
  },
  {
    art: 'Unternehmen',
    angabe: '[Unternehmen: Titel des Berichts, Jahr]',
    abgerufen: '[Abrufdatum]',
    link: '',
  },
  {
    art: 'Artikel',
    angabe: '[Autor: Titel des Artikels, Medium, Datum]',
    abgerufen: '[Abrufdatum]',
    link: '',
  },
]

export const hilfsmittel =
  '[Nenne die verwendeten Hilfsmittel, auch KI-Werkzeuge, so wie deine Schule es verlangt.]'
