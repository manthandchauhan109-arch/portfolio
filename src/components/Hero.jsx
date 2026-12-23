import { ArrowDownRight, Code2, Globe, MapPin, Terminal } from 'lucide-react'
import { GitHubIcon } from './GitHubIcon'
import { PROFILE } from '../data/portfolioData'

export function Hero({ liveRepoCount, projects }) {
  const repoCount = liveRepoCount || PROFILE.publicReposCount
  const liveDemos = projects.filter((p) => Boolean(p.liveUrl)).length

  const langCounts = projects.reduce((acc, p) => {
    const key = p.language || 'Other'
    acc[key] = (acc[key] || 0) + 1
    return acc
  }, {})

  const total = Math.max(1, projects.length)
  const langRows = [
    { name: 'Python', count: langCounts.Python || 0, color: 'bg-emerald-500', dot: 'bg-emerald-500' },
    { name: 'JavaScript', count: langCounts.JavaScript || 0, color: 'bg-amber-400', dot: 'bg-amber-400' },
    { name: 'HTML', count: langCounts.HTML || 0, color: 'bg-rose-500', dot: 'bg-rose-500' },
  ].filter((l) => l.count > 0)

  return (
    <section id="top" className="relative pt-8 sm:pt-12 pb-12 px-4 sm:px-6 overflow-hidden">
      <div className="absolute inset-0 bg-dot-grid opacity-55 dark:opacity-35 pointer-events-none" />
      <div className="absolute -top-24 right-1/4 w-[520px] h-[280px] bg-emerald-500/15 dark:bg-emerald-500/12 blur-3xl rounded-full pointer-events-none" />

      <div className="relative max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Main Intro Bento Card */}
        <div className="lg:col-span-8 rounded-3xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#111318] p-6 sm:p-10 flex flex-col justify-between gap-8 shadow-sm">
          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25 text-xs font-semibold">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                {PROFILE.availability}
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-mono text-zinc-500 dark:text-zinc-400">
                <MapPin className="w-3.5 h-3.5" /> {PROFILE.location}
              </span>
            </div>

            <div>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight text-zinc-950 dark:text-white leading-[1.06]">
                Building practical software{' '}
                <span className="text-emerald-600 dark:text-emerald-400">that actually ships.</span>
              </h1>
              <p className="mt-4 text-base sm:text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl leading-relaxed">
                {PROFILE.bio}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#archive"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-zinc-950 dark:bg-emerald-500 text-white dark:text-zinc-950 text-sm font-bold hover:opacity-90 transition-opacity shadow-sm"
              >
                Browse {repoCount} Repos
                <ArrowDownRight className="w-4 h-4" />
              </a>
              <a
                href="#work"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-zinc-300 dark:border-white/15 bg-zinc-50 dark:bg-white/5 text-zinc-900 dark:text-white text-sm font-semibold hover:border-emerald-500/60 transition-colors"
              >
                Live Deployments
                <Globe className="w-4 h-4 text-emerald-500" />
              </a>
            </div>

            <div className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-xl bg-zinc-100 dark:bg-black/50 border border-zinc-200 dark:border-white/10 text-xs font-mono text-zinc-600 dark:text-zinc-400">
              <Terminal className="w-3.5 h-3.5 text-emerald-500" />
              <span>$ whoami</span>
              <span className="text-emerald-600 dark:text-emerald-400 font-semibold">→ fullstack_py</span>
            </div>
          </div>
        </div>

        {/* Profile & Quick Stats Bento Card */}
        <div className="lg:col-span-4 rounded-3xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#111318] p-6 flex flex-col justify-between gap-6 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 rounded-2xl overflow-hidden border-2 border-emerald-500/40 bg-zinc-100 dark:bg-zinc-800 shrink-0">
              <img
                src={PROFILE.avatarUrl}
                alt={PROFILE.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="min-w-0">
              <h2 className="font-display text-lg font-bold text-zinc-950 dark:text-white truncate">
                {PROFILE.name}
              </h2>
              <p className="text-xs font-medium text-emerald-600 dark:text-emerald-400 mt-0.5">
                {PROFILE.role}
              </p>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-[11px] font-mono text-zinc-500 dark:text-zinc-400 hover:text-emerald-500 mt-1.5 truncate"
              >
                <GitHubIcon className="w-3.5 h-3.5 shrink-0" />
                @{PROFILE.username}
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-zinc-50 dark:bg-white/[0.04] border border-zinc-200/70 dark:border-white/10 p-4">
              <p className="text-3xl font-display font-bold text-zinc-950 dark:text-white tabular-nums">
                {repoCount}
              </p>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">Public Repos</p>
            </div>
            <div className="rounded-2xl bg-emerald-500/10 border border-emerald-500/20 p-4">
              <p className="text-3xl font-display font-bold text-emerald-700 dark:text-emerald-300 tabular-nums">
                {liveDemos}
              </p>
              <p className="text-xs text-emerald-700/80 dark:text-emerald-300/80 mt-1">Live Web Apps</p>
            </div>
          </div>

          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-zinc-200 dark:border-white/10 hover:border-emerald-500/50 text-xs font-semibold text-zinc-700 dark:text-zinc-200 transition-colors"
          >
            <GitHubIcon className="w-4 h-4" />
            View GitHub Profile
          </a>
        </div>

        {/* Language Breakdown Card */}
        <div className="lg:col-span-6 rounded-3xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#111318] p-6 shadow-sm flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              <Code2 className="w-4 h-4 text-emerald-500" />
              Repository Languages
            </div>
            <span className="text-xs font-mono text-zinc-400 tabular-nums">
              {projects.length} analyzed
            </span>
          </div>

          <div className="h-3.5 w-full rounded-full overflow-hidden flex bg-zinc-100 dark:bg-zinc-800 gap-0.5">
            {langRows.map((l) => (
              <div
                key={l.name}
                className={`${l.color} h-full transition-all`}
                style={{ width: `${Math.max(4, (l.count / total) * 100)}%` }}
                title={`${l.name}: ${l.count} repos`}
              />
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs">
            {langRows.map((l) => (
              <div key={l.name} className="flex items-center gap-2">
                <span className={`w-2.5 h-2.5 rounded-full ${l.dot}`} />
                <span className="font-semibold text-zinc-800 dark:text-zinc-200">{l.name}</span>
                <span className="font-mono text-zinc-500 dark:text-zinc-400 tabular-nums">
                  {l.count} ({Math.round((l.count / total) * 100)}%)
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Core Focus Card */}
        <div className="lg:col-span-6 rounded-3xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#111318] p-6 shadow-sm flex flex-col justify-between gap-4">
          <p className="text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            Daily Tech Stack
          </p>
          <div className="flex flex-wrap gap-2">
            {['Python', 'React 19', 'Vite', 'Tailwind CSS', 'Flask', 'MySQL', 'Streamlit', 'Pandas', 'GitHub Pages'].map(
              (item) => (
                <span
                  key={item}
                  className="px-3 py-1.5 rounded-xl bg-zinc-100 dark:bg-white/[0.05] border border-zinc-200/80 dark:border-white/10 text-xs font-mono font-medium text-zinc-800 dark:text-zinc-200"
                >
                  {item}
                </span>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
