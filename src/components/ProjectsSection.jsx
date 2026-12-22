import { useMemo, useState } from 'react'
import { ExternalLink, FolderGit2, Search, X } from 'lucide-react'
import { GitHubIcon } from './GitHubIcon'
import { CATEGORIES } from '../data/portfolioData'

const LANG_COLORS = {
  JavaScript: 'bg-amber-400',
  Python: 'bg-indigo-500',
  HTML: 'bg-rose-500',
  CSS: 'bg-sky-500',
  TypeScript: 'bg-blue-500',
}

export function ProjectsSection({ projects }) {
  const [category, setCategory] = useState('All')
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState(null)

  const categoryCounts = useMemo(() => {
    const counts = { All: projects.length }
    CATEGORIES.forEach((cat) => {
      if (cat === 'All') return
      if (cat === 'Live Demos') {
        counts[cat] = projects.filter((p) => Boolean(p.liveUrl)).length
      } else {
        counts[cat] = projects.filter((p) => p.category === cat).length
      }
    })
    return counts
  }, [projects])

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return projects.filter((p) => {
      const matchCat =
        category === 'All'
          ? true
          : category === 'Live Demos'
            ? Boolean(p.liveUrl)
            : p.category === category
      const matchQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.repoName.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.tech.some((t) => t.toLowerCase().includes(q))
      return matchCat && matchQuery
    })
  }, [projects, category, search])

  return (
    <section id="projects" className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-xs font-mono uppercase tracking-widest text-indigo-600 dark:text-indigo-400 mb-2">
            Complete GitHub Archive
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            All GitHub Projects ({projects.length})
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-2">
            Every public repository included — web apps, live deployments, Flask APIs, MySQL CRUD systems, utilities, and games.
          </p>
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search repos or tech..."
            className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
          />
        </div>
      </div>

      {/* Category Filter Pills with Live Counts */}
      <div className="flex flex-wrap gap-2 mb-8">
        {CATEGORIES.map((cat) => {
          const active = category === cat
          return (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-all cursor-pointer ${
                active
                  ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm shadow-indigo-600/20'
                  : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-indigo-400'
              }`}
            >
              <span>{cat}</span>
              <span
                className={`text-[10px] px-1.5 py-0.5 rounded-full tabular-nums ${
                  active
                    ? 'bg-white/20 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                }`}
              >
                {categoryCounts[cat] ?? 0}
              </span>
            </button>
          )
        })}
      </div>

      {/* Project Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((project) => (
          <article
            key={project.id}
            onClick={() => setSelected(project)}
            className="group rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 p-5 flex flex-col hover:border-indigo-500/60 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-indigo-900/10 transition-all cursor-pointer"
          >
            <div className="flex items-start justify-between gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0">
                <FolderGit2 className="w-5 h-5" />
              </div>
              <div className="flex items-center gap-1.5">
                {project.liveUrl && (
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25">
                    Live
                  </span>
                )}
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-slate-500 dark:text-slate-400">
                  <span className={`w-2 h-2 rounded-full ${LANG_COLORS[project.language] || 'bg-slate-400'}`} />
                  {project.language}
                </span>
              </div>
            </div>

            <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
              {project.name}
            </h3>
            <p className="text-[11px] font-mono text-slate-400 dark:text-slate-500 mt-0.5 truncate">
              {project.repoName}
            </p>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 line-clamp-2 flex-1">
              {project.summary}
            </p>

            <div className="flex flex-wrap gap-1.5 mt-4">
              {project.tech.slice(0, 4).map((t) => (
                <span
                  key={t}
                  className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-[11px] font-mono text-slate-600 dark:text-slate-300"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
              <span className="text-slate-500 dark:text-slate-400">{project.category}</span>
              <div className="flex items-center gap-3" onClick={(e) => e.stopPropagation()}>
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-slate-700 dark:text-slate-200 hover:text-indigo-500"
                >
                  <GitHubIcon className="w-3.5 h-3.5" /> Code
                </a>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-emerald-600 dark:text-emerald-400 hover:underline"
                  >
                    Demo <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>

      {!filtered.length && (
        <div className="text-center py-14 rounded-2xl border border-dashed border-slate-300 dark:border-slate-800 text-slate-500 text-sm">
          No matching repositories found. Try clearing your search filter.
        </div>
      )}

      {/* Detail Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-sm p-4"
          onClick={() => setSelected(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            className="w-full max-w-lg rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-mono text-indigo-600 dark:text-indigo-400">
                  {selected.category} • {selected.repoName}
                </p>
                <h3 className="text-xl font-extrabold text-slate-900 dark:text-white mt-1">
                  {selected.name}
                </h3>
              </div>
              <button
                onClick={() => setSelected(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {selected.details}
            </p>

            <div className="flex flex-wrap gap-2">
              {selected.tech.map((t) => (
                <span
                  key={t}
                  className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-mono text-slate-700 dark:text-slate-200"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap justify-end gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
              <a
                href={selected.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-sm font-semibold text-slate-800 dark:text-slate-100 hover:border-indigo-400"
              >
                <GitHubIcon className="w-4 h-4" /> View Repository
              </a>
              {selected.liveUrl && (
                <a
                  href={selected.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold"
                >
                  Open Live Demo <ExternalLink className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
