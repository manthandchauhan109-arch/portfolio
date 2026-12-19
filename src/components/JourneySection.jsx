import { JOURNEY } from '../data/portfolioData'

export function JourneySection() {
  return (
    <section id="journey" className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
      <div className="mb-10">
        <p className="text-xs font-mono uppercase tracking-widest text-indigo-600 dark:text-indigo-400 mb-2">
          Developer Path
        </p>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Building From Core Python to Full-Stack
        </h2>
      </div>

      <div className="relative border-l-2 border-indigo-500/30 pl-6 sm:pl-8 space-y-8">
        {JOURNEY.map((step, idx) => (
          <div key={step.title} className="relative">
            <span
              className={`absolute -left-[33px] sm:-left-[41px] top-1.5 w-4 h-4 rounded-full border-2 border-white dark:border-[#090d16] ${
                idx === 0 ? 'bg-emerald-500' : 'bg-indigo-600'
              }`}
            />
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 p-6">
              <span className="text-xs font-mono uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                {step.period}
              </span>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mt-1">
                {step.title}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                {step.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
