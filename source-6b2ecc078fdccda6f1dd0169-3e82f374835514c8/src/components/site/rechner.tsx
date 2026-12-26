import { useId, useState, type ReactNode } from 'react'
import { abTest, vorherNachher, type Zahl } from '@/content'
import {
  alsAenderung,
  alsEuro,
  alsProzent,
  alsZahl,
  conversionRate,
  differenz,
  leseZahl,
  stichprobeReicht,
  veraenderung,
  zWert,
} from '@/lib/rechnen'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Text } from './basis'

const alsEingabe = (n: Zahl) => (n === null ? '' : String(n).replace('.', ','))

/* ---------- Formeln ---------- */

export function Formel({
  name,
  zaehler,
  nenner,
}: {
  name: string
  zaehler: string
  nenner: string
}) {
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-lg">
      <span className="font-semibold">{name} =</span>
      <span className="inline-flex flex-col text-center leading-snug">
        <span className="border-b border-foreground px-2 pb-1">{zaehler}</span>
        <span className="px-2 pt-1">
          <span className="sr-only">geteilt durch </span>
          {nenner}
        </span>
      </span>
      <span>· 100 %</span>
    </div>
  )
}

/* ---------- Eingabe ---------- */

function Feld({
  label,
  wert,
  onChange,
}: {
  label: string
  wert: string
  onChange: (wert: string) => void
}) {
  const id = useId()
  const ungueltig = wert.trim() !== '' && leseZahl(wert) === null
  return (
    <div>
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      <input
        id={id}
        type="text"
        inputMode="decimal"
        autoComplete="off"
        value={wert}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={ungueltig}
        aria-describedby={ungueltig ? `${id}-fehler` : undefined}
        className="mt-1 h-11 w-full rounded-md border border-input bg-background px-3 text-base tabular-nums outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30 aria-invalid:border-destructive"
      />
      {ungueltig && (
        <p id={`${id}-fehler`} className="mt-1 text-sm text-destructive">
          Bitte nur Zahlen ab 0 eingeben, z. B. mit Komma.
        </p>
      )}
    </div>
  )
}

function Gruppe({
  name,
  farbe,
  zuVieleKaeufe,
  children,
}: {
  name: string
  farbe: string
  zuVieleKaeufe: boolean
  children: ReactNode
}) {
  return (
    <fieldset className="min-w-0">
      <legend className="flex items-center gap-2 font-semibold">
        <span aria-hidden className={`size-3 rounded-sm ${farbe}`} />
        {name}
      </legend>
      <div className="mt-3 grid grid-cols-2 gap-3">{children}</div>
      {zuVieleKaeufe && (
        <p role="alert" className="mt-2 text-sm text-destructive">
          Es kann nicht mehr Käufe als Besucher geben.
        </p>
      )}
    </fieldset>
  )
}

/* ---------- Diagramm ---------- */

type BalkenGruppe = { label: string; a: Zahl; b: Zahl }

function Balkendiagramm({
  titel,
  nameA,
  nameB,
  gruppen,
  format,
}: {
  titel: string
  nameA: string
  nameB: string
  gruppen: BalkenGruppe[]
  format: (n: Zahl) => string
}) {
  const werte = gruppen
    .flatMap((g) => [g.a, g.b])
    .filter((w): w is number => w !== null)
  const min = Math.min(0, ...werte)
  const spanne = Math.max(0, ...werte) - min || 1
  const nullpunkt = (-min / spanne) * 100

  return (
    <figure className="min-w-0 rounded-lg border bg-background p-5">
      <figcaption className="font-semibold">{titel}</figcaption>
      {werte.length === 0 ? (
        <p className="mt-4 flex min-h-32 items-center justify-center rounded-md bg-muted px-4 text-center text-muted-foreground">
          Das Diagramm erscheint, sobald Werte eingetragen sind.
        </p>
      ) : (
        <>
          <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted-foreground">
            <li className="flex items-center gap-2">
              <span aria-hidden className="size-2.5 rounded-sm bg-reihe-a" />
              {nameA}
            </li>
            <li className="flex items-center gap-2">
              <span aria-hidden className="size-2.5 rounded-sm bg-reihe-b" />
              {nameB}
            </li>
          </ul>
          <div className="mt-4 space-y-4">
            {gruppen.map((g) => (
              <div key={g.label}>
                {gruppen.length > 1 && (
                  <p className="mb-1.5 text-sm font-medium">{g.label}</p>
                )}
                <div className="space-y-0.5">
                  {[
                    { name: nameA, wert: g.a, farbe: 'bg-reihe-a' },
                    { name: nameB, wert: g.b, farbe: 'bg-reihe-b' },
                  ].map(({ name, wert, farbe }) => {
                    const w = wert ?? 0
                    return (
                      <div
                        key={name}
                        className="grid grid-cols-[minmax(0,1fr)_7rem] items-center gap-3"
                      >
                        <div aria-hidden className="relative h-5">
                          <div
                            className={`absolute inset-y-0 ${farbe} ${w < 0 ? 'rounded-l-sm' : 'rounded-r-sm'}`}
                            style={{
                              left: `${nullpunkt + (Math.min(w, 0) / spanne) * 100}%`,
                              width: `${(Math.abs(w) / spanne) * 100}%`,
                            }}
                          />
                          <div
                            className="absolute inset-y-0 w-px bg-muted-foreground"
                            style={{ left: `${nullpunkt}%` }}
                          />
                        </div>
                        <span className="text-sm tabular-nums">
                          <span className="sr-only">{name}: </span>
                          {format(wert)}
                        </span>
                      </div>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </figure>
  )
}

function Quelle({ text }: { text: string }) {
  return (
    <p className="text-sm text-muted-foreground">
      Quelle der Zahlen: <Text>{text}</Text>
    </p>
  )
}

/* ---------- Vorher-Nachher-Vergleich ---------- */

const felder = [
  { key: 'besucher', label: 'Besucher' },
  { key: 'kaeufe', label: 'Käufe' },
  { key: 'umsatz', label: 'Umsatz in €' },
  { key: 'kosten', label: 'Kosten in €' },
] as const

type Eingaben = Record<(typeof felder)[number]['key'], string>

function auswerten(e: Eingaben) {
  const besucher = leseZahl(e.besucher)
  const kaeufe = leseZahl(e.kaeufe)
  const umsatz = leseZahl(e.umsatz)
  const kosten = leseZahl(e.kosten)
  return {
    umsatz,
    kosten,
    gewinn: differenz(umsatz, kosten),
    rate: conversionRate(kaeufe, besucher),
    zuVieleKaeufe: kaeufe !== null && besucher !== null && kaeufe > besucher,
  }
}

function startwerte(k: (typeof vorherNachher)['vorher']): Eingaben {
  return {
    besucher: alsEingabe(k.besucher),
    kaeufe: alsEingabe(k.kaeufe),
    umsatz: alsEingabe(k.umsatz),
    kosten: alsEingabe(k.kosten),
  }
}

export function VorherNachher() {
  const [vorher, setVorher] = useState(() => startwerte(vorherNachher.vorher))
  const [nachher, setNachher] = useState(() =>
    startwerte(vorherNachher.nachher),
  )
  const v = auswerten(vorher)
  const n = auswerten(nachher)

  const zeilen = [
    { label: 'Umsatz', v: v.umsatz, n: n.umsatz, format: alsEuro },
    { label: 'Kosten', v: v.kosten, n: n.kosten, format: alsEuro },
    { label: 'Gewinn', v: v.gewinn, n: n.gewinn, format: alsEuro },
    { label: 'Conversion-Rate', v: v.rate, n: n.rate, format: alsProzent },
  ]
  const punkte = differenz(n.rate, v.rate)

  return (
    <div className="space-y-6">
      <div className="grid gap-8 rounded-lg border bg-background p-5 sm:grid-cols-2 sm:p-6">
        <Gruppe
          name="Vorher, ohne KI"
          farbe="bg-reihe-a"
          zuVieleKaeufe={v.zuVieleKaeufe}
        >
          {felder.map((f) => (
            <Feld
              key={f.key}
              label={f.label}
              wert={vorher[f.key]}
              onChange={(w) => setVorher({ ...vorher, [f.key]: w })}
            />
          ))}
        </Gruppe>
        <Gruppe
          name="Nachher, mit KI"
          farbe="bg-reihe-b"
          zuVieleKaeufe={n.zuVieleKaeufe}
        >
          {felder.map((f) => (
            <Feld
              key={f.key}
              label={f.label}
              wert={nachher[f.key]}
              onChange={(w) => setNachher({ ...nachher, [f.key]: w })}
            />
          ))}
        </Gruppe>
      </div>

      <div className="rounded-lg border bg-background px-2 py-1 sm:px-4">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Kennzahl</TableHead>
              <TableHead className="text-right">Vorher</TableHead>
              <TableHead className="text-right">Nachher</TableHead>
              <TableHead className="text-right">Veränderung</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {zeilen.map((z) => (
              <TableRow key={z.label}>
                <TableCell className="font-medium">{z.label}</TableCell>
                <TableCell className="text-right tabular-nums">
                  {z.format(z.v)}
                </TableCell>
                <TableCell className="text-right tabular-nums">
                  {z.format(z.n)}
                </TableCell>
                <TableCell className="text-right font-semibold tabular-nums">
                  {alsAenderung(veraenderung(z.v, z.n))}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      {punkte !== null && (
        <p>
          Die Conversion-Rate verändert sich um{' '}
          <strong>{alsAenderung(punkte, 'Prozentpunkte')}</strong>. Die Spalte
          „Veränderung“ zeigt dagegen die prozentuale Änderung gegenüber vorher.
        </p>
      )}

      <div className="grid gap-6 md:grid-cols-2">
        <Balkendiagramm
          titel="Umsatz, Kosten und Gewinn"
          nameA="Vorher"
          nameB="Nachher"
          format={alsEuro}
          gruppen={zeilen
            .slice(0, 3)
            .map((z) => ({ label: z.label, a: z.v, b: z.n }))}
        />
        <Balkendiagramm
          titel="Conversion-Rate"
          nameA="Vorher"
          nameB="Nachher"
          format={alsProzent}
          gruppen={[{ label: 'Conversion-Rate', a: v.rate, b: n.rate }]}
        />
      </div>
      <Quelle text={vorherNachher.quelle} />
    </div>
  )
}

/* ---------- A/B-Test ---------- */

export function AbTest() {
  const [a, setA] = useState({
    besucher: alsEingabe(abTest.a.besucher),
    kaeufe: alsEingabe(abTest.a.kaeufe),
  })
  const [b, setB] = useState({
    besucher: alsEingabe(abTest.b.besucher),
    kaeufe: alsEingabe(abTest.b.kaeufe),
  })

  const lese = (e: { besucher: string; kaeufe: string }) => ({
    besucher: leseZahl(e.besucher),
    kaeufe: leseZahl(e.kaeufe),
  })
  const gA = lese(a)
  const gB = lese(b)
  const rateA = conversionRate(gA.kaeufe, gA.besucher)
  const rateB = conversionRate(gB.kaeufe, gB.besucher)
  const z = zWert(gA, gB)
  const zuViele = (g: { besucher: Zahl; kaeufe: Zahl }) =>
    g.besucher !== null && g.kaeufe !== null && g.kaeufe > g.besucher

  let urteil =
    'Trage für beide Gruppen Besucher und Käufe ein, um das Ergebnis zu sehen.'
  if (rateA !== null && rateB !== null) {
    if (z === null || !stichprobeReicht(gA) || !stichprobeReicht(gB)) {
      urteil =
        'Die Stichprobe ist für diesen Test zu klein. Jede Gruppe braucht mindestens 10 Käufe und 10 Besucher ohne Kauf.'
    } else if (Math.abs(z) > 1.96) {
      urteil = `z = ${alsZahl(z)}. Der Betrag liegt über 1,96. Der Unterschied ist auf dem 5-%-Niveau statistisch signifikant.`
    } else {
      urteil = `z = ${alsZahl(z)}. Der Betrag liegt nicht über 1,96. Der Unterschied kann auch Zufall sein.`
    }
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-8 rounded-lg border bg-background p-5 sm:grid-cols-2 sm:p-6">
        <Gruppe
          name="Gruppe A, ohne KI"
          farbe="bg-reihe-a"
          zuVieleKaeufe={zuViele(gA)}
        >
          <Feld
            label="Besucher"
            wert={a.besucher}
            onChange={(w) => setA({ ...a, besucher: w })}
          />
          <Feld
            label="Käufe"
            wert={a.kaeufe}
            onChange={(w) => setA({ ...a, kaeufe: w })}
          />
        </Gruppe>
        <Gruppe
          name="Gruppe B, mit KI"
          farbe="bg-reihe-b"
          zuVieleKaeufe={zuViele(gB)}
        >
          <Feld
            label="Besucher"
            wert={b.besucher}
            onChange={(w) => setB({ ...b, besucher: w })}
          />
          <Feld
            label="Käufe"
            wert={b.kaeufe}
            onChange={(w) => setB({ ...b, kaeufe: w })}
          />
        </Gruppe>
      </div>
      <Balkendiagramm
        titel="Conversion-Rate je Gruppe"
        nameA="Gruppe A"
        nameB="Gruppe B"
        format={alsProzent}
        gruppen={[{ label: 'Conversion-Rate', a: rateA, b: rateB }]}
      />
      <p aria-live="polite" className="rounded-lg bg-accent px-5 py-4 text-lg">
        {urteil}
      </p>
      <Quelle text={abTest.quelle} />
    </div>
  )
}
