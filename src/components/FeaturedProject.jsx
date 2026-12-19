import { CheckCircle2, ExternalLink, Sparkles } from 'lucide-react'
import { GitHubIcon } from './GitHubIcon'
import { FEATURED_PROJECT } from '../data/portfolioData'

export function FeaturedProject() {
  return (
    <section id="featured" className="max-w-6xl mx-auto px-4 sm:px-6 pt-20 pb-8">
      <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-indigo-600 dark:text-indigo-400 mb-3">
        <Sparkles className="w-4 h-4" /> Featured Flagship Project
      </div>

      <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-gradient-to-br from-white via-indigo-50/40 to-emerald-50/30 dark:from-slate-900 dark:via-slate-900 dark:to-indigo-950/40 p-6 sm:p-10 shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-600/10 text-indigo-700 dark:text-indigo-300 border border-indigo-500/20 text-xs font-semibold">
                Live on GitHub Pages
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-3 tracking-tight">
                {FEATURED_PROJECT.title}
              </h2>
              <p className="text-sm font-medium text-emerald-700 dark:text-emerald-400 mt-1">
                {FEATURED_PROJECT.tagline}
              </p>
            </div>

            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              {FEATURED_PROJECT.description}
            </p>

            <div className="flex flex-wrap gap-2">
              {FEATURED_PROJECT.tech.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-mono text-slate-700 dark:text-slate-200"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={FEATURED_PROJECT.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold shadow-md shadow-indigo-600/20 transition-colors"
              >
                Open Live App <ExternalLink className="w-4 h-4" />
              </a>
              <a
                href={FEATURED_PROJECT.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 text-sm font-semibold hover:border-indigo-400 transition-colors"
              >
                <GitHubIcon className="w-4 h-4" /> Source Code
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-[#0b1020] p-6 space-y-4 shadow-lg">
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
                <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
                  key_highlights.md
                </p>
                <div className="flex gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                </div>
              </div>
              <ul className="space-y-3">
                {FEATURED_PROJECT.highlights.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
