// Renders the introduction, profile image, and primary portfolio links.
import { FiArrowUpRight, FiDownload, FiMapPin, FiTerminal } from 'react-icons/fi'
import { site } from '../data/site'

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pb-16 pt-24 sm:pb-20 sm:pt-36">
      <div className="pointer-events-none absolute -right-24 top-28 h-72 w-72 rounded-full bg-accent/10 blur-3xl" />
      <div className="site-shell">
        <div className="grid grid-cols-[minmax(0,1fr)_minmax(80px,0.55fr)] items-center gap-x-3 gap-y-8 sm:grid-cols-2 sm:gap-8 lg:min-h-[calc(100svh-9rem)] lg:gap-x-12 lg:gap-y-0">
          <div className="py-5 sm:py-10 lg:py-14">
            <div className="mb-5 inline-flex max-w-full items-center gap-1.5 rounded-full border border-black/10 bg-black/[0.025] px-2.5 py-1.5 text-[9px] font-medium leading-4 dark:border-white/10 dark:bg-white/[0.03] sm:mb-7 sm:gap-2 sm:px-3 sm:py-2 sm:text-xs">
              <FiTerminal className="shrink-0 text-accent" />
              <span>Alexandria, Egypt · Open to opportunities</span>
            </div>

            <h1 className="font-display text-3xl font-bold leading-[0.94] tracking-[-0.055em] sm:text-6xl lg:text-7xl">
              Hi, I’m <span className="text-accent">Ali.</span>
              <br />
              I build
              <br />
              <span className="text-black/85 dark:text-white/85">AI-models.</span>
            </h1>
          </div>

          <figure className="mx-auto mt-12 w-full max-w-[160px] self-start sm:mt-14 sm:max-w-[220px] lg:max-w-[260px] lg:justify-self-center">
            <div className="relative overflow-hidden rounded-[1.75rem] border border-black/10 bg-black/[0.025] p-2 shadow-xl shadow-black/10 dark:border-white/10 dark:bg-white/[0.025]">
              <img
                src="/profile-event.jpg"
                alt="Ali Youssef at a technology event"
                className="aspect-[3/4] w-full rounded-[1.25rem] object-cover object-center"
              />
              
            </div>
            <figcaption className="relative left-1/2 mt-2 w-max max-w-none -translate-x-1/2 whitespace-nowrap text-center font-display text-[10px] font-bold uppercase tracking-[0.08em] text-accent sm:text-sm sm:tracking-[0.2em] lg:text-lg">
              {/* Pull the role label from shared site data to keep it consistent. */}
              {site.role}
            </figcaption>
          </figure>
          <div id="about" className="col-span-2 scroll-mt-28">
            <p className="eyebrow">01 · About</p>
            <h2 className="mt-3 font-display text-2xl font-bold tracking-tight sm:text-4xl">
              A Software Engineer.
            </h2>
            <p className="mt-4 max-w-3xl text-sm leading-6 text-black/60 dark:text-white/60 sm:text-base sm:leading-8">
              I enjoy turning ideas into useful applications, from building a
              clinic RAG bot with trusted medical data to creating analysis and
              dashboards, testing models, and shipping a usable result. Outside
              the terminal, I sharpen my problem-solving skills and explore
              tools and Linux distributions such as Fedora and Ubuntu.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#projects" className="group inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3.5 text-sm font-bold text-black transition hover:-translate-y-1 hover:shadow-glow">
                View Projects
                <FiArrowUpRight className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
              <a href={site.resume} className="inline-flex items-center justify-center gap-2 rounded-xl border border-black/15 px-5 py-3.5 text-sm font-bold transition hover:-translate-y-1 hover:border-accent dark:border-white/15">
                <FiDownload /> Download Resume
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
