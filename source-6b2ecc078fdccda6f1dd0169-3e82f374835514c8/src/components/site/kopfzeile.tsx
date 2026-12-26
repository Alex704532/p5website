import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { kapitel, projekt } from '@/content'
import { cn } from '@/lib/utils'

function useAktivesKapitel() {
  const [aktiv, setAktiv] = useState<string | null>(null)

  useEffect(() => {
    // Aktiv ist das Kapitel, das eine schmale Zone im oberen Drittel berührt.
    const beobachter = new IntersectionObserver(
      (eintraege) => {
        for (const e of eintraege) {
          if (e.isIntersecting) setAktiv(e.target.id)
          else setAktiv((id) => (id === e.target.id ? null : id))
        }
      },
      { rootMargin: '-30% 0px -69% 0px' },
    )
    for (const { id } of kapitel) {
      const element = document.getElementById(id)
      if (element) beobachter.observe(element)
    }
    return () => beobachter.disconnect()
  }, [])

  return aktiv
}

export function Kopfzeile() {
  const aktiv = useAktivesKapitel()
  const [offen, setOffen] = useState(false)

  useEffect(() => {
    if (!offen) return
    const beiTaste = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOffen(false)
    }
    window.addEventListener('keydown', beiTaste)
    return () => window.removeEventListener('keydown', beiTaste)
  }, [offen])

  return (
    <header className="sticky top-0 z-40 border-b bg-background">
      <div className="mx-auto flex h-16 max-w-content items-center justify-between gap-6 px-5 sm:px-8">
        <a
          href="#start"
          onClick={() => setOffen(false)}
          className="shrink-0 text-lg font-bold tracking-tight"
        >
          {projekt.kurztitel}
        </a>

        <nav aria-label="Kapitel" className="hidden lg:block">
          <ul className="flex">
            {kapitel.map((k) => (
              <li key={k.id}>
                <a
                  href={`#${k.id}`}
                  aria-current={aktiv === k.id ? 'location' : undefined}
                  className={cn(
                    'block rounded-md px-2.5 py-2 text-sm font-medium whitespace-nowrap transition-colors hover:bg-muted xl:px-3',
                    aktiv === k.id
                      ? 'bg-accent text-accent-foreground'
                      : 'text-muted-foreground',
                  )}
                >
                  {k.kurz}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          aria-expanded={offen}
          aria-controls="handy-menue"
          onClick={() => setOffen(!offen)}
          className="-mr-2 flex h-11 items-center gap-2 rounded-md px-3 font-medium hover:bg-muted lg:hidden"
        >
          {offen ? (
            <X aria-hidden className="size-5" />
          ) : (
            <Menu aria-hidden className="size-5" />
          )}
          {offen ? 'Schließen' : 'Kapitel'}
        </button>
      </div>

      <nav
        id="handy-menue"
        aria-label="Kapitel"
        hidden={!offen}
        className="absolute inset-x-0 top-full max-h-[calc(100svh-4rem)] overflow-y-auto border-b bg-background px-5 pb-5 shadow-lg sm:px-8 lg:hidden"
      >
        <ol>
          {kapitel.map((k, i) => (
            <li key={k.id} className="border-b last:border-b-0">
              <a
                href={`#${k.id}`}
                onClick={() => setOffen(false)}
                aria-current={aktiv === k.id ? 'location' : undefined}
                className="flex gap-4 py-3.5 font-medium aria-[current]:text-accent-foreground"
              >
                <span className="w-4 text-violet">{i + 1}</span>
                {k.titel}
              </a>
            </li>
          ))}
        </ol>
      </nav>
    </header>
  )
}
