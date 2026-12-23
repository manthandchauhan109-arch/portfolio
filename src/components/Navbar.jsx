import { useState } from 'react'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { GitHubIcon } from './GitHubIcon'
import { PROFILE } from '../data/portfolioData'

const NAV_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'Archive', href: '#archive' },
  { label: 'Skills', href: '#skills' },
  { label: 'Journey', href: '#journey' },
  { label: 'Contact', href: '#contact' },
]

export function Navbar({ dark, onToggleTheme, liveRepoCount }) {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 px-4 sm:px-6 pt-3 pb-2 pointer-events-none">
      <div className="max-w-6xl mx-auto pointer-events-auto rounded-2xl border border-zinc-200/80 dark:border-white/10 bg-white/85 dark:bg-[#111318]/85 backdrop-blur-xl shadow-lg shadow-zinc-900/5 dark:shadow-black/30 px-4 h-14 flex items-center justify-between gap-4">
        <a href="#top" className="flex items-center gap-2.5 shrink-0 group">
          <div className="w-8 h-8 rounded-lg bg-emerald-500 text-zinc-950 font-display font-bold text-sm flex items-center justify-center group-hover:rotate-3 transition-transform shrink-0">
            {PROFILE.initials}
          </div>
          <div className="flex items-baseline gap-2">
            <span className="font-display font-bold text-zinc-900 dark:text-white text-sm sm:text-base tracking-tight whitespace-nowrap">
              {PROFILE.name}
            </span>
            <span className="hidden xl:inline text-[11px] font-mono text-zinc-500 dark:text-zinc-400 whitespace-nowrap">
              @{PROFILE.username}
            </span>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-3 py-1.5 rounded-lg text-sm font-medium text-zinc-600 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-white/5 transition-colors whitespace-nowrap"
            >
              {link.label}
              {link.href === '#archive' && (
                <span className="ml-1.5 text-[10px] font-mono px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 tabular-nums">
                  {liveRepoCount}
                </span>
              )}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={onToggleTheme}
            aria-label="Toggle color theme"
            className="p-2 rounded-lg border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-white/5 text-zinc-700 dark:text-zinc-200 hover:border-emerald-500/50 transition-colors cursor-pointer"
          >
            {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-zinc-900 dark:bg-emerald-500 text-white dark:text-zinc-950 text-xs font-bold hover:opacity-90 transition-opacity whitespace-nowrap"
          >
            <GitHubIcon className="w-3.5 h-3.5" />
            GitHub
          </a>

          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            className="lg:hidden p-2 rounded-lg border border-zinc-200 dark:border-white/10 text-zinc-700 dark:text-zinc-200 cursor-pointer"
          >
            {open ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden max-w-6xl mx-auto mt-2 pointer-events-auto rounded-2xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#111318] p-3 shadow-2xl space-y-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-white/5"
            >
              <span>{link.label}</span>
              {link.href === '#archive' && (
                <span className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400 tabular-nums">
                  {liveRepoCount} repos
                </span>
              )}
            </a>
          ))}
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-2 flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg bg-emerald-500 text-zinc-950 text-sm font-bold"
          >
            <GitHubIcon className="w-4 h-4" /> Visit GitHub
          </a>
        </div>
      )}
    </header>
  )
}
