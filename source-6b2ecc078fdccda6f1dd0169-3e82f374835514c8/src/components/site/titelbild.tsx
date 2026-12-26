import type { CSSProperties } from 'react'
import { projekt } from '@/content'
import { Text } from './basis'

/**
 * Titelgrafik: Ein ungeordneter Punkteschwarm (Daten) wird nach rechts hin zu
 * einem geordneten Muster. Reine Illustration, keine echten Werte.
 */
const SPALTEN = 14
const ZEILEN = 11
const ABSTAND = 34

function erzeugePunkte() {
  let zustand = 71
  const zufall = () => {
    zustand = (zustand * 16807) % 2147483647
    return zustand / 2147483647
  }
  return Array.from({ length: SPALTEN * ZEILEN }, (_, i) => {
    const spalte = i % SPALTEN
    const zeile = Math.floor(i / SPALTEN)
    const unruhe = (1 - spalte / (SPALTEN - 1)) ** 1.6 * 44
    const vonUnten = ZEILEN - 1 - zeile
    const treffer =
      spalte >= 6 ? vonUnten < (spalte - 5) * 1.15 : zufall() < 0.16
    return {
      x: Math.round(24 + spalte * ABSTAND + (zufall() - 0.5) * unruhe),
      y: Math.round(24 + zeile * ABSTAND + (zufall() - 0.5) * unruhe),
      dx: Math.round((zufall() - 0.5) * 120),
      dy: Math.round((zufall() - 0.5) * 120),
      treffer,
    }
  })
}

const punkte = erzeugePunkte()

export function Titelbild() {
  return (
    <section
      id="start"
      className="scroll-mt-16 overflow-hidden bg-navy text-white"
    >
      <div className="mx-auto grid max-w-content items-center gap-10 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-7">
          <h1 className="text-4xl font-extrabold tracking-tight text-balance sm:text-6xl sm:leading-[1.02] xl:text-7xl">
            {projekt.titel}
          </h1>
          <p className="mt-6 max-w-xl text-xl leading-snug text-navy-text sm:text-2xl">
            {projekt.untertitel}
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href="#einleitung"
              className="rounded-md bg-white px-5 py-3 font-semibold text-navy transition-colors hover:bg-accent"
            >
              Zur Einleitung
            </a>
            <a
              href="#mindmap"
              className="rounded-md border border-white/35 px-5 py-3 font-semibold transition-colors hover:bg-white/10"
            >
              Mindmap ansehen
            </a>
          </div>
        </div>

        <svg
          viewBox="0 0 490 388"
          aria-hidden="true"
          className="mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none"
        >
          {punkte.map((p, i) => (
            <circle
              key={i}
              cx={p.x}
              cy={p.y}
              r={p.treffer ? 8 : 4.5}
              className={p.treffer ? 'punkt fill-violet-hell' : 'punkt'}
              fill="#5166a8"
              style={
                { '--dx': `${p.dx}px`, '--dy': `${p.dy}px` } as CSSProperties
              }
            />
          ))}
        </svg>
      </div>

      <div className="border-t border-white/15">
        <dl className="mx-auto grid max-w-content grid-cols-2 gap-x-6 gap-y-5 px-5 py-6 sm:grid-cols-3 sm:px-8 lg:grid-cols-5">
          {projekt.angaben.map((a) => (
            <div key={a.name}>
              <dt className="text-sm text-navy-text">{a.name}</dt>
              <dd className="mt-1 font-medium">
                <Text>{a.wert}</Text>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
