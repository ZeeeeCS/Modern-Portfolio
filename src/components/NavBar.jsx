// Renders responsive section navigation and theme controls.
import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiMenu, FiMoon, FiSun, FiX } from 'react-icons/fi'
import { navItems } from '../data/site'

export default function NavBar({ theme, toggleTheme, activeSection, onNavigate }) {
  // Controls whether the compact navigation links are shown on small screens.
  const [menuOpen, setMenuOpen] = useState(false)

  // Share link markup between desktop and mobile while using distinct motion IDs.
  const renderLinks = (mobile = false) =>
    navItems.map((item) => {
      const isActive = activeSection === item.href.slice(1)

      return (
        <a
          key={item.href}
          href={item.href}
          onClick={() => onNavigate(item.href.slice(1))}
          aria-current={isActive ? 'page' : undefined}
          className={`relative flex shrink-0 items-center justify-center rounded-xl px-2 py-2 text-xs font-medium transition sm:text-sm ${
            isActive
              ? 'text-black dark:text-white'
              : 'text-black/65 hover:text-black dark:text-white/65 dark:hover:text-white'
          } ${mobile ? 'px-2' : 'px-3'}`}
        >
          {isActive && (
            <motion.span
              layoutId={mobile ? 'active-nav-mobile' : 'active-nav'}
              className="absolute inset-0 rounded-xl bg-black/5 dark:bg-white/10"
            />
          )}
          <span className="relative z-10">{item.label}</span>
        </a>
      )
    })

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="site-shell pt-3 sm:pt-4">
        <div className="rounded-2xl border border-black/10 bg-paper/85 px-3 py-2.5 shadow-lg shadow-black/5 backdrop-blur-xl dark:border-white/10 dark:bg-ink/80 dark:shadow-black/20 sm:px-4 sm:py-3">
          <div className="flex items-center justify-between">
            <a href="#home" className="font-display text-lg font-bold tracking-tight">
              ^-^<span className="text-accent">.</span>
            </a>

            <div className="hidden items-center gap-1 md:flex">{renderLinks()}</div>

            {/* Functional updates always toggle the latest menu state. */}
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              className="ml-auto mr-2 grid h-10 w-10 place-items-center rounded-xl border border-black/10 transition hover:border-accent dark:border-white/10 md:hidden"
            >
              {menuOpen ? <FiX size={18} /> : <FiMenu size={18} />}
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle dark and light mode"
              className="grid h-10 w-10 place-items-center rounded-xl border border-black/10 transition hover:-translate-y-0.5 hover:border-accent dark:border-white/10"
            >
              {theme === 'dark' ? <FiSun size={17} /> : <FiMoon size={17} />}
            </button>
          </div>

          {menuOpen && (
            <nav
              id="mobile-navigation"
              aria-label="Mobile navigation"
              className="mt-2 grid grid-cols-2 gap-1 border-t border-black/10 pt-2 dark:border-white/10 md:hidden"
            >
              {navItems.map((item) => {
                const isActive = activeSection === item.href.slice(1)
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => {
                      onNavigate(item.href.slice(1))
                      setMenuOpen(false)
                    }}
                    aria-current={isActive ? 'page' : undefined}
                    className={`rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                      isActive
                        ? 'bg-black/5 text-black dark:bg-white/10 dark:text-white'
                        : 'text-black/65 hover:bg-black/5 dark:text-white/65 dark:hover:bg-white/10'
                    }`}
                  >
                    {item.label}
                  </a>
                )
              })}
            </nav>
          )}

        </div>
      </div>
    </header>
  )
}
