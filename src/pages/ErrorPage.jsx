import { Link } from 'react-router-dom'
import { Home } from 'lucide-react'
import { ErrorIllustration } from '../illustrations/ErrorIllustration.jsx'
import { Button } from '../components/ui/Button.jsx'
import { FloatingBlobs } from '../illustrations/FloatingBlobs.jsx'

export function ErrorPage({ code = '404', message = "This page wandered off somewhere." }) {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-surface-soft px-6 dark:bg-surface-dark">
      <FloatingBlobs />
      <div className="relative z-10 flex flex-col items-center text-center">
        <div className="h-48 w-48">
          <ErrorIllustration />
        </div>
        <p className="mt-4 font-display text-6xl font-bold tracking-tight text-slate-200 dark:text-white/10">{code}</p>
        <h1 className="-mt-4 font-display text-2xl font-semibold tracking-tight">{message}</h1>
        <p className="mt-2 max-w-sm text-slate-500 dark:text-slate-400">
          Double-check the address, or head back to somewhere familiar.
        </p>
        <Link to="/">
          <Button className="mt-8" size="lg">
            <Home className="h-4 w-4" /> Back to home
          </Button>
        </Link>
      </div>
    </div>
  )
}
