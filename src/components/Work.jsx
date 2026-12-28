// Shows freelance marketplace links in the work section.
import { FiArrowUpRight } from 'react-icons/fi'
import { site } from '../data/site'

// Build marketplace cards from the shared profile URLs.
const workLinks = [
  { label: 'مستقل', href: site.mostaql },
  { label: 'خمسات', href: site.khamsat },
  { label: 'نفذلي', href: site.nafzly },
]

export default function Work() {
  return (
    <section
      id="work"
      className="border-y border-black/10 bg-black/[0.02] dark:border-white/10 dark:bg-white/[0.02]"
    >
      <div className="site-shell scroll-mt-28 py-16 sm:py-24 lg:py-32">
        <div className="max-w-3xl">
        <p className="eyebrow">02 · Work</p>
        <h2 className="mt-3 font-display text-2xl font-bold tracking-tight sm:mt-5 sm:text-5xl lg:text-6xl">
          Open to work
        </h2>
        <p className="mt-3 text-sm leading-6 text-black/55 dark:text-white/55 sm:mt-5 sm:text-base sm:leading-8">
          Message me! Let me know what you&apos;re working on.
        </p>

        <div className="mt-6 grid gap-3 sm:mt-8 sm:grid-cols-2">
          {workLinks.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 rounded-2xl border border-black/10 bg-paper p-3 text-sm font-medium transition hover:-translate-y-1 hover:border-accent dark:border-white/10 dark:bg-ink sm:p-4 sm:text-base"
            >
              <FiArrowUpRight className="text-lg text-accent" /> {label}
            </a>
          ))}
        </div>
        </div>
      </div>
    </section>
  )
}
