import { useEffect, useRef, useState } from 'react'
import Contact from './components/Contact'
import Hero from './components/Hero'
import NavBar from './components/NavBar'
import Projects from './components/Projects'
import Internship from './components/Internship'
import Skills from './components/Skills'
import Work from './components/Work'
import { useTheme } from './hooks/useTheme'
import { navItems } from './data/site'

export default function App() {
  const { theme, toggleTheme } = useTheme()
  const [activeSection, setActiveSection] = useState('home')
  const pendingNavTarget = useRef(null)

  useEffect(() => {
    const sections = navItems.map((item) => document.getElementById(item.href.slice(1))).filter(Boolean)
    const observer = new IntersectionObserver((entries) => {
      const activeLine = window.innerHeight * 0.3
      const pendingTarget = sections.find((section) => section.id === pendingNavTarget.current)

      if (pendingTarget) {
        const rect = pendingTarget.getBoundingClientRect()
        if (rect.top <= activeLine && rect.bottom > activeLine) {
          setActiveSection(pendingTarget.id)
          pendingNavTarget.current = null
        }
        return
      }

      if (!entries.some((entry) => entry.isIntersecting)) return

      const current = sections
        .map((section) => ({ section, rect: section.getBoundingClientRect() }))
        .filter(({ rect }) => rect.top <= activeLine && rect.bottom > activeLine)
        .sort((a, b) => Math.abs(a.rect.top - activeLine) - Math.abs(b.rect.top - activeLine))[0]

      if (current) setActiveSection(current.section.id)
    }, { threshold: 0, rootMargin: '-30% 0px -60% 0px' })

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return (
    <div className="min-h-screen bg-paper text-ink transition-colors dark:bg-ink dark:text-paper">
      <NavBar
        theme={theme}
        toggleTheme={toggleTheme}
        activeSection={activeSection}
        onNavigate={(sectionId) => {
          pendingNavTarget.current = sectionId
          setActiveSection(sectionId)
        }}
      />
      <main>
        <Hero />
        <Work />
        <Internship />
        <Skills />

        <Projects />
        <Contact />
      </main>
      <footer className="site-shell border-t border-black/10 py-8 text-xs text-black/40 dark:border-white/10 dark:text-white/40">
        © {new Date().getFullYear()} Ali Ahmed. Built with React, Tailwind & Framer Motion.
      </footer>
    </div>
  )
}
