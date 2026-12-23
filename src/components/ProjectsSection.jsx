import { useMemo, useState } from 'react'
import {
  Check,
  Copy,
  ExternalLink,
  FolderGit2,
  LayoutGrid,
  List,
  Search,
  X,
} from 'lucide-react'
import { GitHubIcon } from './GitHubIcon'
import { CATEGORIES } from '../data/portfolioData'

const LANG_COLORS = {
  Python: 'bg-emerald-500',
  JavaScript: 'bg-amber-400',
  HTML: 'bg-rose-500',
  CSS: 'bg-sky-500',
  TypeScript: 'bg-blue-500',
}

export function ProjectsSection({ projects }) {
  const [category, setCategory] = useState('All')
  const [language, setLanguage] = useState('All')
  const [viewMode, setViewMode] = useState('grid')
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState(null)
  const [copiedId, setCopiedId] = useState(null)

  const languages = useMemo(() => {
    const set = new Set(projects.map((p) => p.language).filter(Boolean))
    return ['All', ...Array.from(set).sort()]
  }, [projects])

  const categoryCounts = useMemo(() => {
    const counts = { All: projects.length }
    CATEGORIES.forEach((cat) => {
      if (cat === 'All') return
      counts[cat] =
        cat === 'Live Demos'
          ? projects.filter((p) => Boolean(p.liveUrl)).length
          : projects.filter((p) => p.category === cat).length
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
      const matchLang = language === 'All' || p.language === language
      const matchQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.repoName.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.tech.some((t) => t.toLowerCase().includes(q))
      return matchCat && matchLang && matchQuery
    })
  }, [projects, category, language, search])

  function handleCopyUrl(repoUrl, id) {
    navigator.clipboard?.writeText(repoUrl)
    setCopiedId(id)
    window.setTimeout(() => setCopiedId(null), 1800)
  }

  return (
    <section id="archive" className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-7">
        <div>
          <p className="text-xs font-mono uppercase tracking-widest text-emerald-600 dark:text-emerald-400 mb-2">
            Complete Repository Archive
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-white">
            All GitHub Projects ({projects.length})
          </h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1.5">
            Every public repo synced automatically — search by name, language, or stack.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative flex-1 sm:flex-none sm:w-64">
            <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search repos or tech..."
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#111318] text-sm text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
            />
          </div>

          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            aria-label="Filter by language"
            className="px-3 py-2 rounded-xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#111318] text-sm text-zinc-700 dark:text-zinc-200"
          >
            {languages.map((lang) => (
              <option key={lang} value={lang}>
                {lang === 'All' ? 'All Languages' : lang}
              </option>
            ))}
          </select>

          <div className="inline-flex rounded-xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#111318] p-1">
            <button
              onClick={() => setViewMode('grid')}
              aria-label="Grid view"
              className={`p-1.5 rounded-lg cursor-pointer transition-colors ${
                viewMode === 'grid'
                  ? 'bg-emerald-500 text-zinc-950'
                  : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-white'
              }`}
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              aria-label="List view"
              className={`p-1.5 rounded-lg cursor-pointer transition-colors ${
                viewMode === 'list'
                  ? 'bg-emerald-500 text-zinc-950'
                  : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-white'
              }`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap gap-2 mb-7">
        {CATEGORIES.map((cat) => {
          const active = category === cat
          return (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                active
                  ? 'bg-zinc-950 dark:bg-emerald-500 text-white dark:text-zinc-950 border-transparent'
                  : 'bg-white dark:bg-[#111318] text-zinc-600 dark:text-zinc-300 border-zinc-200 dark:border-white/10 hover:border-emerald-500/50'
              }`}
            >
              <span>{cat}</span>
              <span
                className={`text-[10px] px-1.5 py-0.5 rounded-md font-mono tabular-nums ${
                  active
                    ? 'bg-white/20 dark:bg-black/20'
                    : 'bg-zinc-100 dark:bg-white/5 text-zinc-500 dark:text-zinc-400'
                }`}
              >
                {categoryCounts[cat] ?? 0}
              </span>
            </button>
          )
        })}
      </div>

      {/* Grid vs Compact List */}
      {filtered.length === 0 ? (
        <div className="text-center py-14 rounded-2xl border border-dashed border-zinc-300 dark:border-white/15 text-zinc-500 text-sm">
          No repositories match your filters. Try clearing your search or language filter.
        </div>
      ) : viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((project) => (
            <article
              key={project.id}
              onClick={() => setSelected(project)}
              className="group rounded-2xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#111318] p-5 flex flex-col hover:border-emerald-500/50 hover:-translate-y-0.5 transition-all cursor-pointer shadow-xs"
            >
              <div className="flex items-start justify-between gap-2 mb-3">
                <div className="w-9 h-9 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                  <FolderGit2 className="w-4 h-4" />
                </div>
                <div className="flex items-center gap-1.5">
                  {project.liveUrl && (
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25">
                      Live
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-zinc-500 dark:text-zinc-400">
                    <span className={`w-2 h-2 rounded-full ${LANG_COLORS[project.language] || 'bg-zinc-400'}`} />
                    {project.language}
                  </span>
                </div>
              </div>

              <h3 className="font-display text-base font-bold text-zinc-950 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                {project.name}
              </h3>
              <p className="text-[11px] font-mono text-zinc-400 dark:text-zinc-500 mt-0.5 truncate">
                {project.repoName}
              </p>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-2 line-clamp-2 flex-1">
                {project.summary}
              </p>

              <div className="mt-4 pt-3 border-t border-zinc-100 dark:border-white/10 flex items-center justify-between text-xs">
                <span className="text-zinc-500 dark:text-zinc-400">{project.category}</span>
                <div className="flex items-center gap-3" onClick={(e) => e.stopPropagation()}>
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-zinc-700 dark:text-zinc-200 hover:text-emerald-500"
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
      ) : (
        <div className="rounded-2xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#111318] divide-y divide-zinc-100 dark:divide-white/10 overflow-hidden">
          {filtered.map((project) => (
            <div
              key={project.id}
              onClick={() => setSelected(project)}
              className="px-4 sm:px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-zinc-50 dark:hover:bg-white/[0.03] cursor-pointer transition-colors"
            >
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-display font-bold text-sm text-zinc-950 dark:text-white">
                    {project.name}
                  </span>
                  <span className="text-[11px] font-mono text-zinc-400">{project.repoName}</span>
                  {project.liveUrl && (
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">
                      Live
                    </span>
                  )}
                </div>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate mt-0.5">
                  {project.summary}
                </p>
              </div>
              <div
                className="flex items-center gap-4 shrink-0 text-xs"
                onClick={(e) => e.stopPropagation()}
              >
                <span className="inline-flex items-center gap-1.5 font-mono text-zinc-500 dark:text-zinc-400">
                  <span className={`w-2 h-2 rounded-full ${LANG_COLORS[project.language] || 'bg-zinc-400'}`} />
                  {project.language}
                </span>
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-zinc-700 dark:text-zinc-200 hover:text-emerald-500 inline-flex items-center gap-1"
                >
                  <GitHubIcon className="w-3.5 h-3.5" /> Code
                </a>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold text-emerald-600 dark:text-emerald-400 hover:underline inline-flex items-center gap-1"
                  >
                    Live <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Detail Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
          onClick={() => setSelected(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="repo-modal-title"
            className="w-full max-w-lg rounded-2xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#111318] p-6 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-mono text-emerald-600 dark:text-emerald-400">
                  {selected.category} · {selected.language}
                </p>
                <h3
                  id="repo-modal-title"
                  className="font-display text-xl font-bold text-zinc-950 dark:text-white mt-1"
                >
                  {selected.name}
                </h3>
                <p className="text-xs font-mono text-zinc-400 mt-0.5">{selected.repoName}</p>
              </div>
              <button
                onClick={() => setSelected(null)}
                aria-label="Close modal"
                className="p-1.5 rounded-lg text-zinc-400 hover:bg-zinc-100 dark:hover:bg-white/10 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
              {selected.details}
            </p>

            <div className="flex flex-wrap gap-2">
              {selected.tech.map((t) => (
                <span
                  key={t}
                  className="px-2.5 py-1 rounded-lg bg-zinc-100 dark:bg-white/5 border border-zinc-200/70 dark:border-white/10 text-xs font-mono text-zinc-700 dark:text-zinc-200"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-zinc-100 dark:border-white/10">
              <button
                onClick={() => handleCopyUrl(selected.repoUrl, selected.id)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-zinc-200 dark:border-white/10 text-xs font-medium text-zinc-600 dark:text-zinc-300 hover:border-emerald-500/50 cursor-pointer"
              >
                {copiedId === selected.id ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-500" /> Copied URL
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" /> Copy Link
                  </>
                )}
              </button>

              <div className="flex items-center gap-2">
                <a
                  href={selected.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-zinc-300 dark:border-white/15 text-xs font-semibold text-zinc-800 dark:text-white hover:border-emerald-500/50"
                >
                  <GitHubIcon className="w-4 h-4" /> GitHub
                </a>
                {selected.liveUrl && (
                  <a
                    href={selected.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-500 text-zinc-950 text-xs font-bold hover:opacity-90"
                  >
                    Live Demo <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
