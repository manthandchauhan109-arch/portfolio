import { Database, Layout, Server, Wrench } from 'lucide-react'
import { SKILL_GROUPS } from '../data/portfolioData'

const ICONS = { Layout, Server, Database, Wrench }

const ACCENTS = {
  emerald: 'bg-emerald-500/12 text-emerald-600 dark:text-emerald-400 border-emerald-500/25',
  amber: 'bg-amber-500/12 text-amber-600 dark:text-amber-400 border-amber-500/25',
  sky: 'bg-sky-500/12 text-sky-600 dark:text-sky-400 border-sky-500/25',
  rose: 'bg-rose-500/12 text-rose-600 dark:text-rose-400 border-rose-500/25',
}

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="border-y border-zinc-200/80 dark:border-white/10 bg-zinc-100/60 dark:bg-white/[0.02] py-16"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="mb-8">
          <p className="text-xs font-mono uppercase tracking-widest text-emerald-600 dark:text-emerald-400 mb-2">
            Technical Stack
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-white">
            Skills &amp; Tooling
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {SKILL_GROUPS.map((group) => {
            const Icon = ICONS[group.icon] || Layout
            return (
              <div
                key={group.title}
                className="rounded-2xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#111318] p-5 shadow-xs"
              >
                <div
                  className={`w-10 h-10 rounded-xl border flex items-center justify-center mb-4 ${
                    ACCENTS[group.accent] || ACCENTS.emerald
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-display text-base font-bold text-zinc-950 dark:text-white mb-3">
                  {group.title}
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded-lg bg-zinc-100 dark:bg-white/5 border border-zinc-200/70 dark:border-white/10 text-xs font-medium text-zinc-700 dark:text-zinc-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
