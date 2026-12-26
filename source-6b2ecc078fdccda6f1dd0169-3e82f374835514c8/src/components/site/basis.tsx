import type { ReactNode } from 'react'
import { kapitel } from '@/content'
import { cn } from '@/lib/utils'

/** Zeigt Text an und markiert [Platzhalter] in eckigen Klammern. */
export function Text({ children }: { children: string }) {
  return children.split(/(\[[^\]]+\])/).map((teil, i) =>
    teil.startsWith('[') && teil.endsWith(']') ? (
      <mark key={i} className="platzhalter">
        {teil.slice(1, -1)}
      </mark>
    ) : (
      teil
    ),
  )
}

export function Absaetze({ texte }: { texte: string[] }) {
  return (
    <div className="max-w-reading space-y-4 text-lg leading-relaxed">
      {texte.map((t) => (
        <p key={t}>
          <Text>{t}</Text>
        </p>
      ))}
    </div>
  )
}

export function Kapitel({
  nummer,
  getoent = false,
  children,
}: {
  nummer: number
  getoent?: boolean
  children: ReactNode
}) {
  const { id, titel } = kapitel[nummer - 1]
  return (
    <section
      id={id}
      aria-labelledby={`${id}-titel`}
      className={cn('scroll-mt-16 py-16 sm:py-24', getoent && 'bg-muted')}
    >
      <div className="mx-auto max-w-content px-5 sm:px-8">
        <h2
          id={`${id}-titel`}
          className="flex max-w-4xl gap-4 text-3xl font-bold tracking-tight text-balance sm:gap-6 sm:text-5xl sm:leading-[1.08]"
        >
          <span className="text-violet">{nummer}</span>
          <span className="min-w-0 hyphens-auto">{titel}</span>
        </h2>
        <div className="mt-10 space-y-14 sm:mt-14 sm:space-y-20">
          {children}
        </div>
      </div>
    </section>
  )
}

/** Unterpunkt: Überschrift links, Inhalt rechts. Auf dem Handy untereinander. */
export function Abschnitt({
  titel,
  children,
}: {
  titel: string
  children: ReactNode
}) {
  return (
    <div className="grid gap-5 lg:grid-cols-12 lg:gap-8">
      <h3 className="text-xl font-semibold tracking-tight text-balance sm:text-2xl lg:col-span-4">
        {titel}
      </h3>
      <div className="min-w-0 lg:col-span-8">{children}</div>
    </div>
  )
}
