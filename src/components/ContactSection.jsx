import { useState } from 'react'
import { Check, Copy, ExternalLink, MapPin, Send } from 'lucide-react'
import { GitHubIcon } from './GitHubIcon'
import { PROFILE } from '../data/portfolioData'

export function ContactSection({ liveRepoCount }) {
  const repoCount = liveRepoCount || PROFILE.publicReposCount
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)
  const [copied, setCopied] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    if (!form.name.trim() || !form.message.trim()) return
    setSent(true)
    setForm({ name: '', email: '', message: '' })
    window.setTimeout(() => setSent(false), 4500)
  }

  function handleCopyGithub() {
    navigator.clipboard?.writeText(PROFILE.githubUrl)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section
      id="contact"
      className="border-t border-zinc-200/80 dark:border-white/10 bg-zinc-100/60 dark:bg-white/[0.02] py-16"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5 space-y-5">
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-emerald-600 dark:text-emerald-400 mb-2">
              Let&apos;s Connect
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-white">
              Have a project in mind?
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 mt-3 leading-relaxed">
              Available for school/hospital management systems, Flask APIs, MySQL dashboards, and modern React websites.
            </p>
          </div>

          <div className="rounded-2xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#111318] p-5 space-y-4">
            <div className="flex items-center gap-3 text-sm text-zinc-700 dark:text-zinc-300">
              <MapPin className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>{PROFILE.location}</span>
            </div>

            <div className="flex items-center justify-between gap-2 text-sm">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 font-mono text-xs sm:text-sm text-emerald-600 dark:text-emerald-400 hover:underline truncate"
              >
                <GitHubIcon className="w-4 h-4 shrink-0" />
                github.com/{PROFILE.username}
              </a>
              <button
                onClick={handleCopyGithub}
                aria-label="Copy GitHub URL"
                className="p-2 rounded-lg border border-zinc-200 dark:border-white/10 text-zinc-600 dark:text-zinc-300 hover:border-emerald-500/50 cursor-pointer shrink-0"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-zinc-950 dark:bg-emerald-500 text-white dark:text-zinc-950 text-sm font-bold hover:opacity-90 transition-opacity"
            >
              Explore All {repoCount} Repos <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#111318] p-6 sm:p-8 shadow-xs space-y-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block">
                <span className="text-xs font-semibold text-zinc-600 dark:text-zinc-400">Your Name *</span>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Rahul Patel"
                  className="mt-1.5 w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-black/40 text-sm text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
                />
              </label>
              <label className="block">
                <span className="text-xs font-semibold text-zinc-600 dark:text-zinc-400">Email Address *</span>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  className="mt-1.5 w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-black/40 text-sm text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
                />
              </label>
            </div>

            <label className="block">
              <span className="text-xs font-semibold text-zinc-600 dark:text-zinc-400">Message *</span>
              <textarea
                required
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell me about your project or role..."
                className="mt-1.5 w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-black/40 text-sm text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
              />
            </label>

            {sent && (
              <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 px-4 py-3 text-sm font-medium flex items-center gap-2">
                <Check className="w-4 h-4 shrink-0" />
                Message noted locally! Connect on GitHub for the fastest reply.
              </div>
            )}

            <button
              type="submit"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-500 text-zinc-950 text-sm font-bold hover:opacity-90 transition-opacity cursor-pointer"
            >
              <Send className="w-4 h-4" /> Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
