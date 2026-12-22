import { CheckCircle2, ExternalLink, Sparkles } from 'lucide-react'
import { GitHubIcon } from './GitHubIcon'
import { FEATURED_PROJECT, FEATURED_SECONDARY } from '../data/portfolioData'

function FeaturedCard({ project, badgeLabel, accentGradient }) {
  return (
    <div
      className={`rounded-3xl border border-slate-200 dark:border-slate-800 ${accentGradient} p-6 sm:p-8 shadow-sm flex flex-col`}
    >
      <div className="space-y-4 flex-1">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-600/10 text-indigo-700 dark:text-indigo-300 border border-indigo-500/20 text-xs font-semibold">
            {badgeLabel}
          </span>
          <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white mt-3 tracking-tight">
            {project.title}
          </h3>
          <p className="text-sm font-medium text-emerald-700 dark:text-emerald-400 mt-1">
            {project.tagline}
          </p>
        </div>

        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          {project.description}
        </p>

        <ul className="space-y-2 pt-1">
          {project.highlights.map((point) => (
            <li
              key={point}
              className="flex items-start gap-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300"
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
              <span>{point}</span>
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-1.5 pt-1">
          {project.tech.map((t) => (
            <span
              key={t}
              className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[11px] font-mono text-slate-700 dark:text-slate-200"
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap gap-3 pt-6 mt-4 border-t border-slate-200/70 dark:border-slate-800/70">
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold shadow-md shadow-indigo-600/20 transition-colors"
        >
          Open Live App <ExternalLink className="w-4 h-4" />
        </a>
        <a
          href={project.repoUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 text-sm font-semibold hover:border-indigo-400 transition-colors"
        >
          <GitHubIcon className="w-4 h-4" /> Source Code
        </a>
      </div>
    </div>
  )
}

export function FeaturedProject() {
  return (
    <section id="featured" className="max-w-6xl mx-auto px-4 sm:px-6 pt-20 pb-8">
      <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-indigo-600 dark:text-indigo-400 mb-3">
        <Sparkles className="w-4 h-4" /> Featured Flagship Projects
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <FeaturedCard
          project={FEATURED_PROJECT}
          badgeLabel="Live on GitHub Pages"
          accentGradient="bg-gradient-to-br from-white via-indigo-50/40 to-emerald-50/30 dark:from-slate-900 dark:via-slate-900 dark:to-indigo-950/40"
        />
        <FeaturedCard
          project={FEATURED_SECONDARY}
          badgeLabel="New · Live on GitHub Pages"
          accentGradient="bg-gradient-to-br from-white via-rose-50/40 to-slate-50 dark:from-slate-900 dark:via-slate-900 dark:to-rose-950/35"
        />
      </div>
    </section>
  )
}
