import { ArrowUpRight, Check, TriangleAlert } from 'lucide-react'
import * as inhalt from '@/content'
import { alsProzent } from '@/lib/rechnen'
import { Abschnitt, Absaetze, Kapitel, Text } from './basis'
import { Mindmap } from './mindmap'
import { AbTest, Formel, VorherNachher } from './rechner'

export function Einleitung() {
  return (
    <Kapitel nummer={1}>
      <Abschnitt titel="Themenwahl und persönliche Motivation">
        <Absaetze texte={inhalt.einleitung.motivation} />
      </Abschnitt>
      <Abschnitt titel="Die Leitfrage">
        <p className="rounded-lg bg-primary p-6 text-2xl leading-snug font-semibold text-primary-foreground sm:p-9 sm:text-3xl">
          {inhalt.projekt.leitfrage}
        </p>
        <div className="mt-6">
          <Absaetze texte={[inhalt.einleitung.leitfrageErklaerung]} />
        </div>
      </Abschnitt>
      <Mindmap />
    </Kapitel>
  )
}

export function Entwicklung() {
  return (
    <Kapitel nummer={2} getoent>
      {inhalt.entwicklung.map((phase) => (
        <Abschnitt key={phase.titel} titel={phase.titel}>
          <Absaetze texte={[phase.einleitung]} />
          <ol className="mt-7 border-l-2 border-violet-hell">
            {phase.stationen.map((s, i) => (
              <li
                key={i}
                className="relative grid gap-1 pb-7 pl-6 last:pb-0 sm:grid-cols-[9rem_1fr] sm:gap-5"
              >
                <span
                  aria-hidden
                  className="absolute top-1.5 -left-[9px] size-4 rounded-full border-4 border-muted bg-violet"
                />
                <p className="text-lg font-bold">
                  <Text>{s.zeit}</Text>
                </p>
                <div>
                  <p className="text-lg leading-snug">
                    <Text>{s.text}</Text>
                  </p>
                  {s.buch && (
                    <a
                      href="#buchquelle"
                      className="mt-1 inline-block text-sm text-accent-foreground underline underline-offset-4"
                    >
                      Holzapfel et al., S. 10
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </Abschnitt>
      ))}
    </Kapitel>
  )
}

export function KiImMarketing() {
  return (
    <Kapitel nummer={3}>
      <dl className="grid gap-8 sm:grid-cols-2">
        {inhalt.begriffe.map((b) => (
          <div key={b.wort} className="border-t-2 border-violet pt-4">
            <dt className="text-xl font-semibold">{b.wort}</dt>
            <dd className="mt-2 text-lg leading-relaxed">{b.text}</dd>
          </div>
        ))}
      </dl>
      {inhalt.einsatzgebiete.map((g) => (
        <Abschnitt key={g.gruppe} titel={g.gruppe}>
          <div className="space-y-8">
            {g.eintraege.map((e) => (
              <article key={e.titel} className="rounded-lg border p-5 sm:p-6">
                <h4 className="text-lg font-semibold">{e.titel}</h4>
                <dl className="mt-4 grid gap-4 sm:grid-cols-3 sm:gap-6">
                  {[
                    ['Daten', e.daten],
                    ['Aufgabe der KI', e.aufgabe],
                    ['Möglicher Nutzen', e.nutzen],
                  ].map(([name, wert]) => (
                    <div key={name}>
                      <dt className="text-sm font-medium text-accent-foreground">
                        {name}
                      </dt>
                      <dd className="mt-1 leading-snug">{wert}</dd>
                    </div>
                  ))}
                </dl>
              </article>
            ))}
          </div>
        </Abschnitt>
      ))}
      <Abschnitt titel="Eigenes Beispiel">
        <Absaetze texte={[inhalt.kiBeispiel]} />
      </Abschnitt>
    </Kapitel>
  )
}

export function Mathematik() {
  return (
    <Kapitel nummer={4} getoent>
      <Abschnitt titel="Umsatz, Kosten und Conversion-Rate">
        <Absaetze
          texte={[
            'Der Umsatz ist das Geld aus allen Verkäufen. Zieht man die Kosten ab, bleibt der Gewinn. Die Conversion-Rate gibt an, welcher Anteil der Besucher etwas kauft.',
          ]}
        />
        <div className="mt-6 space-y-5">
          <p className="text-lg">
            <span className="font-semibold">Gewinn =</span> Umsatz − Kosten
          </p>
          <Formel name="Conversion-Rate" zaehler="Käufe" nenner="Besucher" />
        </div>
      </Abschnitt>

      <Abschnitt titel="Prozentuale Veränderungen und Vergleiche">
        <Absaetze
          texte={[
            'Die prozentuale Veränderung macht unterschiedlich große Werte vergleichbar. Ein positives Ergebnis bedeutet einen Anstieg, ein negatives einen Rückgang.',
          ]}
        />
        <div className="mt-6">
          <Formel
            name="Veränderung"
            zaehler="Nachher − Vorher"
            nenner="Vorher"
          />
        </div>
      </Abschnitt>

      <div>
        <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
          Vorher-Nachher-Vergleich
        </h3>
        <p className="mt-3 mb-6 max-w-reading text-lg leading-relaxed">
          Trage Werte aus zwei gleich langen Zeiträumen ein. Tabelle und
          Diagramme berechnen sich sofort. Die Eingaben werden nicht
          gespeichert.
        </p>
        <VorherNachher />
      </div>

      <div>
        <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
          A/B-Test
        </h3>
        <p className="mt-3 mb-6 max-w-reading text-lg leading-relaxed">
          Besucher werden zufällig in zwei Gruppen geteilt, die im selben
          Zeitraum verschiedene Werbung sehen. Der z-Test prüft, ob der
          Unterschied größer ist, als man durch Zufall erwarten würde.
        </p>
        <AbTest />
      </div>

      <Abschnitt titel="Auswertung">
        <Absaetze
          texte={[
            'Ein Vorher-Nachher-Vergleich beweist noch keine Ursache, denn zwischen beiden Zeiträumen kann sich auch anderes geändert haben. Ein A/B-Test ist deshalb aussagekräftiger.',
            inhalt.auswertung,
          ]}
        />
      </Abschnitt>
    </Kapitel>
  )
}

export function Praxis() {
  return (
    <Kapitel nummer={5}>
      <div>
        <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
          Einsatz von KI bei Unternehmen
        </h3>
        <div className="mt-6 border-b">
          {inhalt.praxisbeispiele.map((p) => (
            <article
              key={p.unternehmen}
              className="grid gap-5 border-t py-7 lg:grid-cols-12 lg:gap-8"
            >
              <div className="lg:col-span-4">
                <h4 className="text-xl font-semibold">
                  <Text>{p.unternehmen}</Text>
                </h4>
                <p className="mt-2 text-muted-foreground">
                  <Text>{p.branche}</Text>
                </p>
              </div>
              <dl className="grid gap-5 sm:grid-cols-2 lg:col-span-8">
                {[
                  ['Einsatzgebiet', p.einsatz],
                  ['Umsetzung', p.beschreibung],
                  ['Ergebnis', p.ergebnis],
                  ['Quelle', p.quelle],
                ].map(([name, wert]) => (
                  <div key={name}>
                    <dt className="text-sm font-medium text-accent-foreground">
                      {name}
                    </dt>
                    <dd className="mt-1 text-lg leading-snug">
                      <Text>{wert}</Text>
                    </dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
          Statistische Ergebnisse
        </h3>
        <ul className="mt-6 space-y-7">
          {inhalt.statistiken.map((s) => (
            <li key={s.aussage}>
              <div className="flex items-baseline justify-between gap-5">
                <p className="text-lg leading-snug">
                  <Text>{s.aussage}</Text>
                </p>
                <p className="shrink-0 text-lg font-semibold">
                  {s.prozent === null ? (
                    <Text>[Wert]</Text>
                  ) : (
                    alsProzent(s.prozent)
                  )}
                </p>
              </div>
              <div aria-hidden className="mt-2.5 h-4 rounded-r-sm bg-muted">
                {s.prozent !== null && (
                  <div
                    className="h-full rounded-r-sm bg-reihe-a"
                    style={{
                      width: `${Math.min(100, Math.max(0, s.prozent))}%`,
                    }}
                  />
                )}
              </div>
              <p className="mt-2 text-sm text-muted-foreground">
                Quelle: <Text>{s.quelle}</Text>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </Kapitel>
  )
}

export function ChancenGrenzen() {
  const seiten = [
    { titel: 'Chancen', punkte: inhalt.chancen, Icon: Check },
    { titel: 'Grenzen', punkte: inhalt.grenzen, Icon: TriangleAlert },
  ]
  return (
    <Kapitel nummer={6} getoent>
      <div className="grid gap-12 md:grid-cols-2 md:gap-14">
        {seiten.map(({ titel, punkte, Icon }) => (
          <div key={titel}>
            <h3 className="border-b-2 border-foreground pb-3 text-2xl font-semibold tracking-tight">
              {titel}
            </h3>
            <ul>
              {punkte.map((p) => (
                <li key={p.titel} className="flex gap-4 border-b py-5">
                  <Icon
                    aria-hidden
                    className="mt-1 size-5 shrink-0 text-violet"
                  />
                  <div>
                    <p className="text-lg font-semibold">
                      <Text>{p.titel}</Text>
                    </p>
                    <p className="mt-1 leading-relaxed">
                      <Text>{p.text}</Text>
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <Abschnitt titel="Abwägung">
        <Absaetze texte={[inhalt.abwaegung]} />
      </Abschnitt>
    </Kapitel>
  )
}

function Buchquelle() {
  const { buch } = inhalt
  return (
    <article
      id="buchquelle"
      className="grid scroll-mt-24 items-center gap-7 rounded-lg bg-navy p-6 text-white sm:grid-cols-[10rem_1fr] sm:gap-10 sm:p-9"
    >
      {/* Eigene, vereinfachte Darstellung statt des geschützten Originalcovers */}
      <div
        aria-hidden
        className="flex aspect-[2/3] w-36 flex-col justify-between rounded-r-md border-l-8 border-violet bg-white p-4 text-navy sm:w-full"
      >
        <p className="text-lg leading-tight font-extrabold">{buch.titel}</p>
        <p className="text-xs leading-snug font-medium">{buch.untertitel}</p>
      </div>
      <div>
        <h4 className="text-2xl leading-tight font-bold">{buch.titel}</h4>
        <p className="mt-1 text-lg text-navy-text">{buch.untertitel}</p>
        <dl className="mt-5 grid gap-x-5 gap-y-1 sm:grid-cols-[7rem_1fr] sm:gap-y-2.5">
          {[
            ['Autoren', buch.autoren],
            ['Verlag', buch.verlag],
            ['Auflage', buch.auflage],
            ['Verwendet', buch.verwendet],
          ].map(([name, wert]) => (
            <div key={name} className="contents">
              <dt className="mt-2 text-navy-text sm:mt-0">{name}</dt>
              <dd>
                <Text>{wert}</Text>
              </dd>
            </div>
          ))}
        </dl>
        <a
          href={buch.link}
          target="_blank"
          rel="noreferrer"
          className="mt-6 inline-flex items-center gap-1.5 font-semibold underline underline-offset-4"
        >
          Buch auf der Verlagsseite
          <ArrowUpRight aria-hidden className="size-4" />
        </a>
      </div>
    </article>
  )
}

export function FazitQuellen() {
  return (
    <Kapitel nummer={7}>
      <Abschnitt titel="Beantwortung der Leitfrage">
        <Absaetze texte={inhalt.fazit.antwort} />
      </Abschnitt>
      <Abschnitt titel="Eigene Bewertung">
        <Absaetze texte={inhalt.fazit.bewertung} />
      </Abschnitt>
      <Abschnitt titel="Darstellung auf der Website">
        <Absaetze texte={inhalt.darstellung} />
      </Abschnitt>
      <div>
        <h3 className="mb-6 text-xl font-semibold tracking-tight sm:text-2xl">
          Buchquelle
        </h3>
        <Buchquelle />
      </div>
      <Abschnitt titel="Weitere Quellen">
        <ul className="border-b">
          {inhalt.quellen.map((q, i) => (
            <li
              key={i}
              className="grid gap-1 border-t py-4 sm:grid-cols-[8rem_1fr] sm:gap-5"
            >
              <span className="font-semibold">{q.art}</span>
              <div>
                <p>
                  {q.link ? (
                    <a
                      href={q.link}
                      target="_blank"
                      rel="noreferrer"
                      className="underline underline-offset-4"
                    >
                      <Text>{q.angabe}</Text>
                    </a>
                  ) : (
                    <Text>{q.angabe}</Text>
                  )}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Abgerufen am: <Text>{q.abgerufen}</Text>
                </p>
              </div>
            </li>
          ))}
        </ul>
      </Abschnitt>
      <Abschnitt titel="Hilfsmittel">
        <Absaetze texte={[inhalt.hilfsmittel]} />
      </Abschnitt>
    </Kapitel>
  )
}
