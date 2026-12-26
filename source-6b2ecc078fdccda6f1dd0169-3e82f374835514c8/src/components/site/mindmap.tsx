import { mindmap } from '@/content'
import { cn } from '@/lib/utils'

type Ast = { titel: string; punkte: string[] }

function Zweig({ ast, platz }: { ast: Ast; platz: string }) {
  return (
    <div
      className={cn(
        'relative ml-5 lg:ml-0 lg:flex lg:flex-col lg:justify-center lg:py-3',
        // Handy: waagerechter Strich zur Linie am linken Rand
        'before:absolute before:top-7 before:-left-5 before:h-0.5 before:w-5 before:bg-violet-hell lg:before:hidden',
        platz,
      )}
    >
      <div className="rounded-lg border bg-background p-5">
        <h4 className="font-semibold text-accent-foreground">{ast.titel}</h4>
        <ul className="mt-2.5 space-y-1.5 text-[0.95rem] leading-snug">
          {ast.punkte.map((p) => (
            <li
              key={p}
              className="relative pl-4 before:absolute before:top-[0.5em] before:left-0 before:size-1.5 before:rounded-full before:bg-violet-hell"
            >
              {p}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

/** Verbindet die Mitte mit den drei gleich hohen Zeilen einer Seite. */
function Linien({ seite }: { seite: 'links' | 'rechts' }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 100 600"
      preserveAspectRatio="none"
      className={cn(
        'hidden size-full lg:row-span-3 lg:row-start-1 lg:block',
        seite === 'links' ? 'lg:col-start-2 -scale-x-100' : 'lg:col-start-4',
      )}
    >
      {[100, 300, 500].map((y) => (
        <path
          key={y}
          d={`M0 300 C 60 300, 40 ${y}, 100 ${y}`}
          fill="none"
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
          className="stroke-violet-hell"
        />
      ))}
    </svg>
  )
}

const zeilen = ['lg:row-start-1', 'lg:row-start-2', 'lg:row-start-3']

export function Mindmap() {
  return (
    <div id="mindmap" className="scroll-mt-24">
      <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
        Meine Mindmap
      </h3>

      <div className="relative mt-6 grid gap-4 lg:grid-cols-[minmax(0,1fr)_3.5rem_13rem_3.5rem_minmax(0,1fr)] lg:grid-rows-3 lg:gap-0">
        <div
          aria-hidden="true"
          className="absolute top-10 bottom-10 left-0 w-0.5 bg-violet-hell lg:hidden"
        />
        <p className="relative rounded-lg bg-primary px-5 py-6 text-center text-xl font-bold text-primary-foreground lg:col-start-3 lg:row-span-3 lg:row-start-1 lg:self-center lg:py-12 lg:text-2xl">
          {mindmap.mitte}
        </p>
        <Linien seite="links" />
        <Linien seite="rechts" />
        {mindmap.links.map((ast, i) => (
          <Zweig
            key={ast.titel}
            ast={ast}
            platz={cn('lg:col-start-1', zeilen[i])}
          />
        ))}
        {mindmap.rechts.map((ast, i) => (
          <Zweig
            key={ast.titel}
            ast={ast}
            platz={cn('lg:col-start-5', zeilen[i])}
          />
        ))}
      </div>

      <details className="mt-6">
        <summary className="w-fit cursor-pointer py-2 font-medium text-accent-foreground underline-offset-4 hover:underline">
          Handgeschriebenes Original anzeigen
        </summary>
        <img
          src="/img/mindmap-original.jpg"
          alt="Handgeschriebene Mindmap „KI und Marketing“ auf liniertem Papier mit farbig markierten Themen"
          width={606}
          height={830}
          loading="lazy"
          className="mt-4 h-auto w-full max-w-xl rounded-lg border"
        />
      </details>
    </div>
  )
}
