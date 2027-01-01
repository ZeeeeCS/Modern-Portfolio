// Displays skill groups and a carousel of certification badges.
import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { FaAws, FaGitAlt, FaGithub, FaJava, FaPython, FaReact } from 'react-icons/fa'
import { SiJupyter, SiMlflow, SiPandas, SiScikitlearn, SiStreamlit } from 'react-icons/si'
import { FiChevronLeft, FiChevronRight, FiFileText } from 'react-icons/fi'

const groups = [
  { title: 'Languages', items: [{ name: 'Python', icon: FaPython }, { name: 'Java', icon: FaJava },{ name: 'JavaScript', icon: FaJava }, { name: 'SQL', icon: SiJupyter }] },
  { title: 'Frameworks & Libraries', items: [{ name: 'React', icon: FaReact }, { name: 'Pandas', icon: SiPandas },{ name: 'FastAPI', icon: SiPandas }, { name: 'Scikit-learn', icon: SiScikitlearn }, { name: 'TensorFlow', icon: SiScikitlearn }, { name: 'PyTorch', icon: SiScikitlearn }, { name: 'Streamlit', icon: SiStreamlit },{ name: 'LangGraph', icon: SiStreamlit },{ name: 'Langfuse', icon: SiStreamlit }] },
  { title: 'Tools', items: [{ name: 'AWS', icon: FaAws }, { name: 'Git', icon: FaGitAlt }, { name: 'GitHub', icon: FaGithub }, { name: 'MLflow', icon: SiMlflow }] },
]

const badges = [
  {
    name: 'AWS Academy Cloud Foundations',
    src: '/aws-academy-graduate-aws-academy-cloud-foundations%20(1).png',
    href: 'aws-academy-graduate-aws-academy-cloud-foundations%20(1).png',
  },
  {
    name: 'Oracle AI Foundation',
    src: '/download.png',
    href: 'download.png',
  },
  {
    name: 'Digital Egyptian Pioneer Program, Data scientist intern',
    src: 'Screenshot_20261204_192756.png',
    href: '/Copy of Certifi.pdf',
  },{
    name: 'Business English from Berlitz Egypt',
    src: 'Screenshot_20261204_192838.png',
    href: 'Screenshot_20261204_192838.png',
  },
  {
    name: 'Mckinsezy Program',
    src: 'Screenshot_20261208_162746.png',
    href: 'Forward20261207-20-jgrn1y.pdf',
  },
  {
    name: 'Advanced Data science & AI from TechTrek',
    src: 'Screenshot_20261209_172422.png',
    href: 'CERT_000585_Ali_Ahmed_Ali_Mohamed_Ahmed_Youseef.pdf',
  }
]

export default function Skills() {
  // Keep a reference to the native scroll area so autoplay and buttons move the same track.
  const badgeTrack = useRef(null)
  const [badgesPaused, setBadgesPaused] = useState(false)

  useEffect(() => {
    if (badgesPaused) return

    // Scroll a little at a time, then wrap at the duplicated badge set for a continuous loop.
    const timer = window.setInterval(() => {
      const track = badgeTrack.current
      if (!track) return

      const loopPoint = track.scrollWidth / 2
      if (track.scrollLeft >= loopPoint) {
        track.scrollLeft -= loopPoint
      } else {
        track.scrollLeft += 2
      }
    }, 30)

    return () => window.clearInterval(timer)
  }, [badgesPaused])

  return (
    <section id="skills" className="border-y border-black/10 bg-black/[0.02] dark:border-white/10 dark:bg-white/[0.02]">
      <div className="site-shell scroll-mt-28 py-28 sm:py-36">
        <motion.div initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }}>
          <p className="eyebrow">04 · Skills</p>
          <div className="mt-5 grid gap-12 md:grid-cols-3">
            {groups.map((group) => (
              <div key={group.title}>
                <h3 className="font-display text-xl font-bold">{group.title}</h3>
                <div className="mt-5 grid grid-cols-2 gap-3">
                  {group.items.map(({ name, icon: Icon }) => (
                    <motion.div key={name} whileHover={{ scale: 1.04 }} className="flex items-center gap-3 rounded-2xl border border-black/10 bg-paper p-4 transition dark:border-white/10 dark:bg-ink">
                      <Icon className="text-2xl text-accent" />
                      <span className="text-sm font-medium">{name}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div
            className="mx-auto mt-16 max-w-6xl"
            onMouseEnter={() => setBadgesPaused(true)}
            onMouseLeave={() => setBadgesPaused(false)}
            onFocus={() => setBadgesPaused(true)}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) {
                setBadgesPaused(false)
              }
            }}
          >
            <div className="mb-5 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  const track = badgeTrack.current
                  if (!track) return
                  const cardWidth = 336
                  const target = Math.max(0, (Math.ceil(track.scrollLeft / cardWidth) - 1) * cardWidth)
                  track.scrollTo({ left: target, behavior: 'smooth' })
                }}
                aria-label="Scroll badges left"
                className="grid h-10 w-10 place-items-center rounded-full border border-black/10 transition hover:border-accent hover:text-accent dark:border-white/10"
              >
                <FiChevronLeft />
              </button>
              <button
                type="button"
                onClick={() => {
                  const track = badgeTrack.current
                  if (!track) return
                  const cardWidth = 336
                  const target = (Math.floor(track.scrollLeft / cardWidth) + 1) * cardWidth
                  track.scrollTo({ left: target, behavior: 'smooth' })
                }}
                aria-label="Scroll badges right"
                className="grid h-10 w-10 place-items-center rounded-full border border-black/10 transition hover:border-accent hover:text-accent dark:border-white/10"
              >
                <FiChevronRight />
              </button>
            </div>

            <div
              ref={badgeTrack}
              className="marquee-mask overflow-x-auto rounded-3xl border border-black/10 bg-paper/70 py-5 dark:border-white/10 dark:bg-ink/70"
              role="region"
              aria-label="Certification badges"
            >
              <div className="marquee-track">
                {/* Duplicate the badge set so the marquee can loop without a blank gap. */}
                {[0, 1].map((copy) => (
                  <div key={copy} className="marquee-set" aria-hidden={copy === 1}>
                    {badges.map((badge) => (
                      <a
                        key={badge.name}
                        href={badge.href}
                        target="_blank"
                        rel="noreferrer"
                        title={badge.name}
                        tabIndex={copy === 1 ? -1 : 0}
                        className="grid h-64 w-80 shrink-0 place-items-center rounded-2xl border border-black/10 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:border-accent dark:border-white/10"
                      >
                        <img src={badge.src} alt={badge.name} className="max-h-56 max-w-72 object-contain" />
                      </a>
                    ))}

                    {/* <a
                      href="public/Copy of Certifi.pdf"
                      
                      target="_blank"
                      rel="noreferrer"
                      title="Data Science internship certificate"
                      tabIndex={copy === 1 ? -1 : 0}
                      className="flex h-32 w-36 shrink-0 flex-col items-center justify-center gap-3 rounded-2xl border border-black/10 bg-white p-4 text-center text-xs font-bold text-black shadow-sm transition hover:-translate-y-1 hover:border-accent dark:border-white/10 dark:bg-ink dark:text-white"
                    >
                      <FiFileText className="text-3xl text-accent" />
                      Internship Certificate
                      
                    </a> */}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
