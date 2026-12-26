import type { Zahl } from '@/content'

/** Liest deutsche Zahlen: "1.200", "1200,5" und "12.5". Ungültig oder leer = null. */
export function leseZahl(eingabe: string): Zahl {
  const s = eingabe.trim()
  if (/^\d{1,3}(\.\d{3})+(,\d+)?$/.test(s)) {
    return Number(s.replaceAll('.', '').replace(',', '.'))
  }
  if (/^\d+([.,]\d+)?$/.test(s)) return Number(s.replace(',', '.'))
  return null
}

/** Käufe ÷ Besucher × 100, in Prozent. */
export function conversionRate(kaeufe: Zahl, besucher: Zahl): Zahl {
  if (kaeufe === null || besucher === null) return null
  if (besucher <= 0 || kaeufe > besucher) return null
  return (kaeufe / besucher) * 100
}

export function differenz(a: Zahl, b: Zahl): Zahl {
  return a === null || b === null ? null : a - b
}

/** (Nachher − Vorher) ÷ Vorher × 100. Nur bei positivem Ausgangswert sinnvoll. */
export function veraenderung(vorher: Zahl, nachher: Zahl): Zahl {
  if (vorher === null || nachher === null || vorher <= 0) return null
  return ((nachher - vorher) / vorher) * 100
}

/** z-Wert für den Vergleich zweier Anteile (gemeinsamer Anteil, zweiseitig). */
export function zWert(
  a: { besucher: Zahl; kaeufe: Zahl },
  b: { besucher: Zahl; kaeufe: Zahl },
): Zahl {
  const rateA = conversionRate(a.kaeufe, a.besucher)
  const rateB = conversionRate(b.kaeufe, b.besucher)
  if (rateA === null || rateB === null) return null
  const nA = a.besucher as number
  const nB = b.besucher as number
  const p = ((a.kaeufe as number) + (b.kaeufe as number)) / (nA + nB)
  const streuung = Math.sqrt(p * (1 - p) * (1 / nA + 1 / nB))
  return streuung === 0 ? null : (rateB - rateA) / 100 / streuung
}

/** Faustregel für den z-Test: je Gruppe mindestens 10 Käufe und 10 Nichtkäufe. */
export function stichprobeReicht(gruppe: {
  besucher: Zahl
  kaeufe: Zahl
}): boolean {
  if (gruppe.besucher === null || gruppe.kaeufe === null) return false
  return gruppe.kaeufe >= 10 && gruppe.besucher - gruppe.kaeufe >= 10
}

const format = (max: number, extra: Intl.NumberFormatOptions = {}) =>
  new Intl.NumberFormat('de-DE', { maximumFractionDigits: max, ...extra })

const zahlFormat = format(2)
const mitVorzeichen = format(2, { signDisplay: 'exceptZero' })

export const alsZahl = (n: Zahl) => (n === null ? '–' : zahlFormat.format(n))
export const alsEuro = (n: Zahl) => (n === null ? '–' : `${alsZahl(n)} €`)
export const alsProzent = (n: Zahl) => (n === null ? '–' : `${alsZahl(n)} %`)
export const alsAenderung = (n: Zahl, einheit = '%') =>
  n === null ? '–' : `${mitVorzeichen.format(n)} ${einheit}`
