import { JOURNEY } from '../data/portfolioData'

export function JourneySection() {
  return (
    <section id="journey" className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
      <div className="mb-8">
        <p className="text-xs font-mono uppercase tracking-widest text-emerald-600 dark:text-emerald-400 mb-2">
          Developer Roadmap
        </p>
        <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-white">
          From Python CLI to Full-Stack Apps
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {JOURNEY.map((item) => (
          <div
            key={item.step}
            className="rounded-2xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#111318] p-6 shadow-xs flex flex-col gap-3"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                {item.period}
              </span>
              <span className="font-display text-2xl font-bold text-zinc-200 dark:text-white/15 tabular-nums">
                {item.step}
              </span>
            </div>
            <h3 className="font-display text-lg font-bold text-zinc-950 dark:text-white">
              {item.title}
            </h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
