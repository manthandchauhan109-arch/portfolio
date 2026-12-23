import { CheckCircle2, ExternalLink, Sparkles } from 'lucide-react'
import { GitHubIcon } from './GitHubIcon'
import { FEATURED_WORKS } from '../data/portfolioData'

function MiniPreview({ theme }) {
  if (theme === 'emerald') {
    return (
      <div className="relative h-40 rounded-2xl overflow-hidden border border-emerald-500/20 bg-gradient-to-br from-emerald-950 via-teal-950 to-zinc-950 p-4 flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-400/90" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400/90" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/90" />
          </div>
          <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
            VidyaSetu ERP
          </span>
        </div>
        <div className="grid grid-cols-3 gap-2.5">
          {['12 / 50', '83%', '₹1.25L'].map((val, i) => (
            <div key={val} className="rounded-xl bg-white/10 backdrop-blur-sm border border-white/10 p-2.5">
              <p className="text-sm font-display font-bold text-white tabular-nums">{val}</p>
              <p className="text-[10px] text-emerald-200/80">
                {i === 0 ? 'Students' : i === 1 ? 'Attendance' : 'Fees Paid'}
              </p>
            </div>
          ))}
        </div>
        <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
          <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-emerald-400 to-teal-300" />
        </div>
      </div>
    )
  }

  return (
    <div className="relative h-40 rounded-2xl overflow-hidden border border-rose-500/20 bg-gradient-to-br from-[#141414] via-rose-950/70 to-zinc-950 p-4 flex flex-col justify-between">
      <div className="flex items-center justify-between">
        <span className="font-display font-bold tracking-wider text-sm text-[#e50914]">
          STREAMFLIX
        </span>
        <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-200 border border-rose-400/30">
          #1 Trending
        </span>
      </div>
      <div>
        <p className="font-display text-2xl tracking-wider text-white leading-none">
          ORBIT ZERO
        </p>
        <p className="text-[11px] text-zinc-300 mt-1">98% Match · 2026 · U/A 16+ · HD 4K</p>
      </div>
      <div className="flex items-center gap-2">
        <span className="px-3 py-1 rounded bg-white text-black text-[10px] font-bold">▶ Play</span>
        <span className="px-3 py-1 rounded bg-white/15 text-white text-[10px] font-semibold">
          + My List
        </span>
      </div>
    </div>
  )
}

export function FeaturedProject() {
  return (
    <section id="work" className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
      <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <p className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-emerald-600 dark:text-emerald-400 mb-2">
            <Sparkles className="w-3.5 h-3.5" /> Flagship Live Work
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-white">
            Featured Web Applications
          </h2>
        </div>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          Deployed &amp; live on GitHub Pages
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {FEATURED_WORKS.map((work) => {
          const isEmerald = work.theme === 'emerald'
          return (
            <article
              key={work.id}
              className="rounded-3xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#111318] p-5 sm:p-6 shadow-sm flex flex-col justify-between gap-5 hover:border-emerald-500/40 transition-colors"
            >
              <div className="space-y-5">
                <MiniPreview theme={work.theme} />

                <div>
                  <span
                    className={`inline-flex px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${
                      isEmerald
                        ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/25'
                        : 'bg-rose-500/10 text-rose-700 dark:text-rose-300 border-rose-500/25'
                    }`}
                  >
                    {work.badge}
                  </span>
                  <h3 className="font-display text-2xl font-bold text-zinc-950 dark:text-white mt-2.5 tracking-tight">
                    {work.title}
                  </h3>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-2 leading-relaxed">
                    {work.description}
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-2.5">
                  {work.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-xl bg-zinc-50 dark:bg-white/[0.03] border border-zinc-200/70 dark:border-white/10 py-2.5 px-3 text-center"
                    >
                      <p className="font-display text-lg font-bold text-zinc-950 dark:text-white tabular-nums">
                        {m.value}
                      </p>
                      <p className="text-[10px] text-zinc-500 dark:text-zinc-400 uppercase tracking-wide">
                        {m.label}
                      </p>
                    </div>
                  ))}
                </div>

                <ul className="space-y-2">
                  {work.highlights.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-start gap-2 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1.5">
                  {work.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded-lg bg-zinc-100 dark:bg-white/5 border border-zinc-200/70 dark:border-white/10 text-[11px] font-mono text-zinc-700 dark:text-zinc-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-2.5 pt-4 border-t border-zinc-100 dark:border-white/10">
                <a
                  href={work.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold transition-opacity hover:opacity-90 ${
                    isEmerald
                      ? 'bg-emerald-500 text-zinc-950'
                      : 'bg-rose-600 text-white'
                  }`}
                >
                  Open Live App <ExternalLink className="w-4 h-4" />
                </a>
                <a
                  href={work.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-zinc-300 dark:border-white/15 bg-zinc-50 dark:bg-white/5 text-zinc-900 dark:text-white text-sm font-semibold hover:border-emerald-500/50 transition-colors"
                >
                  <GitHubIcon className="w-4 h-4" /> Source Code
                </a>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
