import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'
import { GitHubIcon } from './components/GitHubIcon'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { FeaturedProject } from './components/FeaturedProject'
import { ProjectsSection } from './components/ProjectsSection'
import { SkillsSection } from './components/SkillsSection'
import { JourneySection } from './components/JourneySection'
import { ContactSection } from './components/ContactSection'
import { FEATURED_WORKS, PROFILE, PROJECTS } from './data/portfolioData'

function inferCategory(repo) {
  const text = `${repo.name} ${repo.description || ''}`.toLowerCase()
  if (text.includes('flask') || text.includes('api')) return 'Flask & API'
  if (text.includes('mysql') || text.includes('crud') || text.includes('invoice') || text.includes('ticket')) return 'MySQL & Data'
  if (text.includes('cli') || text.includes('oop')) return 'Python CLI & OOP'
  if (text.includes('game') || text.includes('dice') || text.includes('hangman') || text.includes('anagram') || text.includes('guess')) return 'Games'
  if (text.includes('calculator') || text.includes('regex') || text.includes('receipt') || text.includes('detector') || text.includes('notifier') || text.includes('emoji')) return 'Tools & Utilities'
  return 'Web Apps'
}

export default function App() {
  const [dark, setDark] = useState(() => {
    try {
      const saved = localStorage.getItem('mc_portfolio_theme')
      return saved ? saved === 'dark' : true
    } catch {
      return true
    }
  })
  const [allProjects, setAllProjects] = useState(PROJECTS)
  const [liveRepoCount, setLiveRepoCount] = useState(PROJECTS.length)

  useEffect(() => {
    const root = document.documentElement
    if (dark) {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
    try {
      localStorage.setItem('mc_portfolio_theme', dark ? 'dark' : 'light')
    } catch {
      // ignore storage error
    }
  }, [dark])

  // Real-time GitHub API sync for any newly added public repositories
  useEffect(() => {
    fetch(`https://api.github.com/users/${PROFILE.username}/repos?per_page=100&sort=updated`)
      .then((res) => (res.ok ? res.json() : null))
      .then((repos) => {
        if (!Array.isArray(repos)) return
        const known = new Set(PROJECTS.map((p) => p.repoName.toLowerCase()))
        const extras = repos
          .filter((r) => !r.private && !known.has(r.name.toLowerCase()))
          .map((r) => ({
            id: r.name,
            name: r.name.replace(/[_-]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
            repoName: r.name,
            category: inferCategory(r),
            language: r.language || 'Code',
            summary: r.description || `Public GitHub repository: ${r.name}`,
            details: r.description || `Explore the source code of ${r.name} directly on GitHub.`,
            tech: [r.language || 'GitHub', 'Open Source'],
            repoUrl: r.html_url,
            liveUrl: r.has_pages ? `https://${PROFILE.username}.github.io/${r.name}/` : undefined,
          }))
        const merged = [...extras, ...PROJECTS]
        setAllProjects(merged)
        setLiveRepoCount(Math.max(merged.length, repos.length))
      })
      .catch(() => {})
  }, [])

  return (
    <div className="min-h-screen bg-[#f6f6f3] text-zinc-900 dark:bg-[#0a0b0e] dark:text-zinc-100 transition-colors">
      <Navbar
        dark={dark}
        onToggleTheme={() => setDark((d) => !d)}
        liveRepoCount={liveRepoCount}
      />
      <main>
        <Hero liveRepoCount={liveRepoCount} projects={allProjects} />
        <FeaturedProject />
        <ProjectsSection projects={allProjects} />
        <SkillsSection />
        <JourneySection />
        <ContactSection liveRepoCount={liveRepoCount} />
      </main>
      <footer className="border-t border-zinc-200 dark:border-white/10 bg-white dark:bg-[#0a0b0e]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">
          <p>
            © {new Date().getFullYear()} {PROFILE.name} · v2 Bento Edition
          </p>
          <div className="flex flex-wrap items-center gap-4">
            {FEATURED_WORKS.map((w) => (
              <a
                key={w.id}
                href={w.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="hover:text-emerald-500 transition-colors"
              >
                {w.id === 'school-management-system' ? 'VidyaSetu Live' : 'StreamFlix Live'}
              </a>
            ))}
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-emerald-500 transition-colors"
            >
              <GitHubIcon className="w-4 h-4" /> GitHub
            </a>
            <a
              href="#top"
              aria-label="Back to top"
              className="p-2 rounded-lg border border-zinc-200 dark:border-white/10 hover:border-emerald-500/50 transition-colors"
            >
              <ArrowUp className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
