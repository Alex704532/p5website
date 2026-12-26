import {
  Link,
  useRouter,
  type ErrorComponentProps,
} from '@tanstack/react-router'
import { Button } from '@/components/ui/button'

export function NotFoundPage() {
  return (
    <main className="grid min-h-svh place-items-center px-6 py-16">
      <div className="max-w-md space-y-6 text-center">
        <p className="text-sm font-medium text-muted-foreground">404</p>
        <h1 className="text-3xl font-semibold tracking-tight">
          Seite nicht gefunden
        </h1>
        <p className="text-muted-foreground">
          Diese Seite gibt es nicht. Prüfe die Adresse oder gehe zurück zur
          Startseite.
        </p>
        <Button asChild>
          <Link to="/">Zur Startseite</Link>
        </Button>
      </div>
    </main>
  )
}

export function RouteErrorPage({ reset }: ErrorComponentProps) {
  const router = useRouter()

  return (
    <main className="grid min-h-svh place-items-center px-6 py-16">
      <div className="max-w-md space-y-6 text-center">
        <h1 className="text-3xl font-semibold tracking-tight">
          Die Seite konnte nicht geladen werden
        </h1>
        <p role="alert" className="text-muted-foreground">
          Versuche es erneut oder gehe zurück zur Startseite.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Button
            onClick={() => {
              void router.invalidate()
              reset()
            }}
          >
            Erneut versuchen
          </Button>
          <Button variant="outline" asChild>
            <a href="/">Zur Startseite</a>
          </Button>
        </div>
      </div>
    </main>
  )
}
