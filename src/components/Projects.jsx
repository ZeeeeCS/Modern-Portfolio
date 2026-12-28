// Loads public GitHub repositories and displays filterable project cards.
import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { FiExternalLink, FiGithub, FiStar, FiMapPin, FiGitBranch } from 'react-icons/fi'

const username = 'ZeeeeCS'
const filters = ['All', 'Forks', 'JavaScript', 'Jupyter Notebook', 'Python', 'ml', 'embeddings']

function formatDate(date) {
  return new Intl.DateTimeFormat('en', {
    month: 'short',
    year: 'numeric',
  }).format(new Date(date))
}

export default function Projects() {
  const [repos, setRepos] = useState([])
  const [filter, setFilter] = useState('All')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    // Abort the request if this section unmounts before GitHub responds.
    const controller = new AbortController()

    async function loadRepos() {
      try {
        const response = await fetch(
          `https://api.github.com/users/${username}/repos?sort=updated&per_page=100&type=owner`,
          { signal: controller.signal }
        )

        if (!response.ok) throw new Error('GitHub API request failed')

        const data = await response.json()

        // Sort by stars first, using the last update date to break ties.
        setRepos(
          data.sort((a, b) => {
              // ⭐ Starred projects first
              if (b.stargazers_count !== a.stargazers_count) {
                return b.stargazers_count - a.stargazers_count
              }

              // Same number of stars → recently updated first
              return new Date(b.updated_at) - new Date(a.updated_at)
            })
        )
      } catch (err) {
        if (err.name !== 'AbortError') setError(true)
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }

    loadRepos()

    return () => controller.abort()
  }, [])

  const visibleRepos = useMemo(() => {
    // The default view focuses on starred projects; other filters include all matches.
    if (filter === 'All') return repos.filter((repo) => repo.stargazers_count > 0)
    if (filter === 'Forks') return repos.filter((repo) => repo.fork)

    const normalizedFilter = filter.toLowerCase()
    const languageFilters = ['python', 'javascript', 'jupyter notebook']

    return repos.filter((repo) => {
      // Languages come from GitHub's language field; other filters use repository topics.
      if (languageFilters.includes(normalizedFilter)) {
        return (repo.language || '').toLowerCase() === normalizedFilter
      }

      return (repo.topics || []).some(
        (topic) => topic.toLowerCase() === normalizedFilter
      )
    })
  }, [filter, repos])

  return (
    <section
      id="projects"
      className="site-shell scroll-mt-28 py-16 sm:py-24 lg:py-32"
    >
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
      >
        <p className="eyebrow">05 · Projects</p>

        <div className="mt-5 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="font-display text-3xl font-bold tracking-tight sm:text-5xl">
              Recent work, straight from GitHub.
            </h2>

            <p className="mt-4 max-w-2xl text-black/55 dark:text-white/55">
              Projects I have Built on my own, and with team members, from scratch.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {filters.map((item) => (
              <button
                key={item}
                onClick={() => setFilter(item)}
                className={`rounded-full border px-3.5 py-2 text-xs font-bold transition ${
                  filter === item
                    ? 'border-accent bg-accent text-black'
                    : 'border-black/10 hover:border-accent dark:border-white/10'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {loading && (
          <div className="mt-10 rounded-3xl border border-black/10 p-10 text-center text-sm text-black/50 dark:border-white/10 dark:text-white/50">
            Loading GitHub projects…
          </div>
        )}

        {error && !loading && (
          <div className="mt-10 rounded-3xl border border-red-400/30 p-10 text-center text-sm text-black/55 dark:text-white/55">
            Couldn’t load GitHub right now. Please try again later.
          </div>
        )}

        {!loading && !error && visibleRepos.length === 0 && (
          <div className="mt-10 rounded-3xl border border-black/10 p-10 text-center text-sm text-black/50 dark:border-white/10 dark:text-white/50">
            No projects match this filter yet.
          </div>
        )}

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {visibleRepos.map((repo, index) => (
            <motion.article
              key={repo.id}
              role="link"
              tabIndex={0}
              onClick={(event) => {
                if (
                  event.target.closest('a, button') ||
                  window.getSelection()?.toString()
                ) return
                window.open(repo.html_url, '_blank', 'noopener,noreferrer')
              }}
              onKeyDown={(event) => {
                if (event.target !== event.currentTarget) return
                if (event.key === 'Enter') {
                  window.open(repo.html_url, '_blank', 'noopener,noreferrer')
                }
              }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: index * 0.03 }}
              whileHover={{ y: -5 }}
              className="group relative cursor-pointer overflow-hidden rounded-3xl border border-black/10 bg-paper p-5 dark:border-white/10 dark:bg-ink sm:p-6"
            >
              <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-1 bg-accent opacity-0 transition group-hover:opacity-100" />

              <div className="relative z-10">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0 flex-1">
                  <h3 className="break-words font-display text-base font-bold sm:text-xl">
                    {repo.name}
                  </h3>
                  {repo.fork && (
                    <span className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-black/50 dark:text-white/50">
                      <FiGitBranch /> Fork
                    </span>
                  )}

                  <p className="mt-2 line-clamp-3 min-h-18 text-sm leading-6 text-black/55 dark:text-white/55">
                    {repo.description ||
                      'No description yet — check the repository for the details.'}
                  </p>
                </div>

                <FiGithub className="shrink-0 text-xl text-black/25 dark:text-white/25" />
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {repo.language && (
                  <span className="rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">
                    {repo.language}
                  </span>
                )}

                {(repo.topics || []).slice(0, 3).map((topic) => (
                  <span
                    key={topic}
                    className="rounded-full bg-black/5 px-3 py-1 text-xs font-medium dark:bg-white/5"
                  >
                    {topic}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-black/45 dark:text-white/45">
                <span className="inline-flex items-center gap-1">
                  <FiMapPin />
                  {repo.owner.location || 'Location not available'}
                </span>

                <span className="inline-flex items-center gap-1">
                  <FiStar />
                  {repo.stargazers_count}
                </span>

                <span className="inline-flex items-center gap-1">
                  <FiGitBranch />
                  {repo.forks_count}
                </span>

                <span>
                  Updated {formatDate(repo.updated_at)}
                </span>
              </div>

              <div className="pointer-events-auto mt-6 flex gap-2 opacity-100 transition md:translate-y-2 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100">
                {repo.homepage && (
                  <a
                    href={repo.homepage}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-xs font-bold text-black"
                  >
                    <FiExternalLink />
                    Live Demo
                  </a>
                )}

                <a
                  href={repo.html_url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-black/10 px-4 py-2.5 text-xs font-bold dark:border-white/10"
                >
                  <FiGithub />
                  GitHub
                </a>
              </div>
              </div>
            </motion.article>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
