// Displays internship and training cards with expandable details.

import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  FaAws,
  FaGitAlt,
  FaGithub,
  FaJava,
  FaPython,
  FaReact,
} from 'react-icons/fa'
import {
  SiJupyter,
  SiMlflow,
  SiPandas,
  SiScikitlearn,
  SiStreamlit,
} from 'react-icons/si'

const groups = [
  {
    title: 'TechTrek Internship',
    icon: FaPython,
    description:
      'Completed TechTrek Academy’s 120-hour Advanced Data Science & AI Full Roadmap, including a traffic sign recognition capstone project.',
    details:
      'Practical experience in:\n• Python, Pandas, NumPy, SQL, and Statistics\n• Machine Learning and Model Evaluation\n• Deep Learning and NLP\n• Cloud Computing, Big Data, and MLOps\n• Generative AI and Agentic Automation\n\nFor the capstone, I developed a Traffic Sign Recognition system using computer vision and deep learning, applying the workflow from data preparation and model training to evaluation and real-world prediction. This experience strengthened my interest in Artificial Intelligence, Computer Vision, and Data Science. Thanks to TechTrek for the training.',
    link: 'https://lnkd.in/p/eq3CrhnZ',
    linkLabel: 'View internship post',
    skills: ['Internship', 'TechTrek'],
  },
  {
    title: 'DEPI Data Science Intern',
    icon: FaPython,
    description:
      'Data science internship focused on data analysis, machine learning, Python, and building practical data-driven applications.',
    link: 'https://lnkd.in/p/e9RA2w2Q',
    linkLabel: 'View internship post',
    skills: ['Python', 'Pandas', 'Scikit-learn', 'Jupyter'],
  },
  {
    title: 'DEPI AI Engineering',
    icon: SiScikitlearn,
    description:
      'AI Engineering training focused on machine learning workflows, model development, deployment, and MLOps concepts.',
    details:
      'Covered the path from preparing and training models through deployment, with an introduction to modern MLOps practices.',
    skills: ['Deep Learning', 'PyTorch', 'TensorFlow', 'LLM', 'fine-tuning'],
  },
  {
    title: 'IoT Project',
    icon: FaReact,
    description:
      'Built an ESP32-based pet-feeding system using IR and water-level sensors to monitor feeding and fluid needs.',
    details:
      'The ESP32 reads the sensors and supports monitoring feeding activity and water levels as part of the connected pet-care system.',
    skills: ['ESP32', 'C++', 'MQTT', 'Flutter', 'Supabase'],
  },
]

export default function Internship() {
  // Store expansion state by card title so each card opens independently.
  const [expandedCards, setExpandedCards] = useState({})

  return (
    <section
      id="internship"
      className="border-y border-black/10 bg-black/[0.02] dark:border-white/10 dark:bg-white/[0.02]"
    >
      <div className="site-shell scroll-mt-28 py-28 sm:py-36">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
        >
          <p className="eyebrow">03 · Internship</p>

          <h2 className="mt-4 max-w-3xl font-display text-4xl font-bold tracking-tight sm:text-5xl">
            Experience & Training
          </h2>

          <p className="mt-5 max-w-2xl text-base leading-7 text-black/60 dark:text-white/60 sm:text-lg">
            My training and practical experience across data science, AI
            engineering, and IoT development.
          </p>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {groups.map((group, index) => {
              const Icon = group.icon
              const isExpanded = Boolean(expandedCards[group.title])
              const hasDetails = Boolean(group.details)
              // Preserve other cards' state while toggling only the selected card.
              const toggleExpanded = () =>
                setExpandedCards((current) => ({
                  ...current,
                  [group.title]: !current[group.title],
                }))

              return (
                <motion.div
                  key={group.title}
                  role={group.link && !hasDetails ? 'link' : 'button'}
                  tabIndex={0}
                  onClick={(event) => {
                    // Avoid opening a card when the user is selecting its text.
                    if (window.getSelection()?.toString()) return
                    if (group.link && !hasDetails) {
                      window.open(group.link, '_blank', 'noopener,noreferrer')
                    } else {
                      toggleExpanded()
                    }
                  }}
                  onKeyDown={(event) => {
                    // Let the card itself support keyboard activation without duplicating link actions.
                    if (event.target !== event.currentTarget) return
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault()
                      if (group.link && !hasDetails) {
                        window.open(group.link, '_blank', 'noopener,noreferrer')
                      } else {
                        toggleExpanded()
                      }
                    }
                  }}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.12 }}
                  whileHover={{ y: -8 }}
                  className="group h-full cursor-pointer rounded-3xl border border-black/10 bg-paper p-6 shadow-sm transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent dark:border-white/10 dark:bg-ink"
                >
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-black/10 bg-black/[0.03] dark:border-white/10 dark:bg-white/[0.04]">
                      <Icon className="text-2xl text-accent transition-transform duration-300 group-hover:scale-110" />
                    </div>

                    <h3 className="mt-6 font-display text-xl font-bold">
                      {group.title}
                    </h3>

                    <p className="mt-4 text-sm leading-6 text-black/60 dark:text-white/60">
                      {group.description}
                    </p>

                    {isExpanded && group.details && (
                      <p className="mt-3 whitespace-pre-line text-sm leading-6 text-black/60 dark:text-white/60">
                        {group.details}
                      </p>
                    )}

                    {group.link ? (
                      <a
                        href={group.link}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(event) => event.stopPropagation()}
                        className="mt-5 inline-flex rounded-full border border-accent/30 px-4 py-2 text-sm font-semibold text-accent transition hover:bg-accent/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                      >
                        {group.linkLabel}
                        <span className="ml-2" aria-hidden="true">↗</span>
                      </a>
                    ) : (
                      <span className="mt-5 inline-flex rounded-full border border-accent/30 px-4 py-2 text-sm font-semibold text-accent transition group-hover:bg-accent/10">
                        {isExpanded ? 'Show less' : 'More details'}
                        <span className="ml-2" aria-hidden="true">↗</span>
                      </span>
                    )}

                    <div className="mt-6 flex flex-wrap gap-2">
                      {group.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-full border border-black/10 px-3 py-1.5 text-xs font-medium dark:border-white/10"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

