import { Logo } from '../ui/Logo.jsx'

export function Footer() {
  return (
    <footer className="border-t border-slate-200/60 dark:border-white/5">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-6 py-10 text-sm text-slate-500 dark:text-slate-400 sm:flex-row sm:justify-between">
        <Logo withLabel={false} />
        <p>© {new Date().getFullYear()} Aurora. All rights reserved.</p>
        <div className="flex gap-5">
          <a href="#" className="hover:text-slate-800 dark:hover:text-white">Privacy</a>
          <a href="#" className="hover:text-slate-800 dark:hover:text-white">Terms</a>
          <a href="#" className="hover:text-slate-800 dark:hover:text-white">Contact</a>
        </div>
      </div>
    </footer>
  )
}
