import { createFileRoute } from '@tanstack/react-router'
import { projekt } from '@/content'
import {
  ChancenGrenzen,
  Einleitung,
  Entwicklung,
  FazitQuellen,
  KiImMarketing,
  Mathematik,
  Praxis,
} from '@/components/site/kapitel'
import { Kopfzeile } from '@/components/site/kopfzeile'
import { Titelbild } from '@/components/site/titelbild'

export const Route = createFileRoute('/')({
  component: Startseite,
})

function Startseite() {
  return (
    <>
      <a
        href="#einleitung"
        className="sr-only z-50 rounded-md bg-primary px-4 py-3 text-primary-foreground focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Zum Inhalt springen
      </a>
      <Kopfzeile />
      <main>
        <Titelbild />
        <Einleitung />
        <Entwicklung />
        <KiImMarketing />
        <Mathematik />
        <Praxis />
        <ChancenGrenzen />
        <FazitQuellen />
      </main>
      <footer className="bg-navy text-white">
        <div className="mx-auto flex max-w-content flex-wrap items-center justify-between gap-4 px-5 py-8 sm:px-8">
          <p>{projekt.titel}. Eine Website zur P5-Prüfung.</p>
          <a href="#start" className="underline underline-offset-4">
            Nach oben
          </a>
        </div>
      </footer>
    </>
  )
}
