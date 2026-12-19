import { ArrowDownRight, ExternalLink, MapPin } from 'lucide-react'
import { GitHubIcon } from './GitHubIcon'
import { FEATURED_PROJECT, PROFILE } from '../data/portfolioData'

export function Hero({ liveRepoCount }) {
  const repoCount = liveRepoCount || PROFILE.publicReposCount

  return (
    <section id="top" className="relative overflow-hidden border-b border-slate-200/70 dark:border-slate-800/70">
      <div className="absolute inset-0 bg-grid-pattern opacity-70 dark:opacity-50 pointer-events-none" />
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[680px] h-[360px] rounded-full bg-indigo-500/15 dark:bg-indigo-600/20 blur-3xl pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-16 pb-16 sm:pt-24 sm:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-8 space-y-6">
            <div className="inline-flex flex-wrap items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 text-xs font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>{PROFILE.availability}</span>
              <span className="text-emerald-500/50">•</span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="w-3 h-3" /> {PROFILE.location}
              </span>
            </div>

            <div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.08]">
                Hi, I&apos;m{' '}
                <span className="bg-gradient-to-r from-indigo-500 via-violet-500 to-emerald-500 bg-clip-text text-transparent">
                  {PROFILE.name}
                </span>
              </h1>
              <p className="mt-3 text-lg sm:text-2xl font-semibold text-slate-700 dark:text-slate-300">
                {PROFILE.role}
              </p>
            </div>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
              {PROFILE.bio}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold shadow-lg shadow-indigo-600/20 transition-all"
              >
                Explore Projects
                <ArrowDownRight className="w-4 h-4" />
              </a>
              <a
                href={FEATURED_PROJECT.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 text-sm font-semibold hover:border-indigo-400 transition-colors"
              >
                Live School ERP
                <ExternalLink className="w-4 h-4 text-indigo-500" />
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
                className="inline-flex items-center justify-center w-11 h-11 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:border-indigo-400 transition-colors"
              >
                <GitHubIcon className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-4 flex justify-start lg:justify-end">
            <div className="relative">
              <div className="w-56 h-56 sm:w-64 sm:h-64 rounded-3xl overflow-hidden border-2 border-white dark:border-slate-700 shadow-2xl shadow-indigo-900/20 bg-slate-200 dark:bg-slate-800">
                <img
                  src={PROFILE.avatarUrl}
                  alt={PROFILE.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-4 -left-4 px-4 py-2.5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white/95 dark:bg-slate-900/95 shadow-xl backdrop-blur-sm">
                <p className="text-[10px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  GitHub Public Repos
                </p>
                <p className="text-xl font-extrabold text-slate-900 dark:text-white tabular-nums">
                  {repoCount}+ Shipped
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Strip */}
        <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {PROFILE.stats.map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white/80 dark:bg-slate-900/60 backdrop-blur-sm p-4 sm:p-5"
            >
              <p className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tabular-nums">
                {item.label === 'Public GitHub Repos' ? `${repoCount}+` : item.value}
              </p>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
