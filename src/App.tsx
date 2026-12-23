import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import {
  ArrowRight, ArrowUpRight, BarChart3, Bot, Briefcase, Check, ChevronDown, Cloud, Code2, Copy, FileText,
  FlaskConical, GraduationCap, Mail, MapPin, Menu, MessageSquareText, Newspaper, ScanLine, ScanSearch,
  Sparkles, Users, X, Brain,
} from 'lucide-react'
import { createPortal } from 'react-dom'
import GraphCanvas from './components/GraphCanvas'
import { GithubIcon, LinkedinIcon } from './components/BrandIcons'
import { Background, Counter, Logo, Pipeline, SpotlightCard, TechIcon, Tilt } from './components/ui'
import {
  about, education, experience, logoStrip, papers, profile, projects, skills, ui,
  type Edu, type Job, type Lang, type Project, type StepIcon, type T,
} from './content'

/* ---------- language ---------- */

const LangCtx = createContext<Lang>('en')
const useT = () => {
  const lang = useContext(LangCtx)
  return (s: T) => s[lang]
}

function initialLang(): Lang {
  const saved = localStorage.getItem('lang')
  return saved === 'pt' ? 'pt' : 'en'
}

/* ---------- shared bits ---------- */

const ease = [0.22, 1, 0.36, 1] as const
const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.6, ease },
}

function Section({ id, eyebrow, title, children, band = false }: { id: string; eyebrow: string; title: string; children: ReactNode; band?: boolean }) {
  return (
    <section id={id} className={`relative ${band ? 'border-y border-white/[0.06] bg-white/[0.02]' : ''}`}>
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-28">
        <motion.div {...fadeUp} className="mb-12">
          <p className="mb-3 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-cyan-300">
            <span className="h-px w-6 bg-gradient-to-r from-transparent to-cyan-300" />
            {eyebrow}
          </p>
          <h2 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-5xl">{title}</h2>
        </motion.div>
        {children}
      </div>
    </section>
  )
}

const projectIcons: Record<Project['icon'], typeof Bot> = {
  bot: Bot, news: Newspaper, search: ScanSearch, sparkles: Sparkles, briefcase: Briefcase,
  message: MessageSquareText, chart: BarChart3, users: Users, scan: ScanLine,
}
const skillIcons = { brain: Brain, bot: Bot, code: Code2, cloud: Cloud, chart: BarChart3, flask: FlaskConical }

/* ---------- nav ---------- */

const navIds = ['about', 'experience', 'projects', 'research', 'skills', 'contact'] as const

function Nav({ lang, setLang }: { lang: Lang; setLang: (l: Lang) => void }) {
  const t = useT()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState<string>('')
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 25 })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    navIds.forEach((id) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
    return () => {
      window.removeEventListener('scroll', onScroll)
      io.disconnect()
    }
  }, [])

  const LangToggle = (
    <div className="relative flex rounded-full border border-white/10 bg-white/[0.05] p-0.5 font-mono text-[11px]">
      {(['en', 'pt'] as const).map((l) => (
        <button
          key={l}
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          className={`relative z-10 rounded-full px-2.5 py-1 uppercase transition-colors ${lang === l ? 'text-white' : 'text-slate-400 hover:text-white'}`}
        >
          {lang === l && <motion.span layoutId="lang-pill" className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-indigo-500/70 to-cyan-500/60" />}
          {l}
        </button>
      ))}
    </div>
  )

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? 'border-b border-white/[0.07] bg-ink-950/70 backdrop-blur-xl' : ''}`}>
      <motion.div style={{ scaleX: progress }} className="absolute inset-x-0 top-0 h-[2px] origin-left bg-gradient-to-r from-violet-500 via-blue-400 to-cyan-300" />
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#top" className="font-display text-lg font-semibold tracking-tight text-white">
          antônio<span className="text-cyan-300">.</span>ramos
        </a>
        <div className="hidden items-center gap-1 md:flex">
          {navIds.map((id) => (
            <a key={id} href={`#${id}`} className={`relative rounded-full px-3 py-1.5 text-sm transition-colors ${active === id ? 'text-white' : 'text-slate-400 hover:text-white'}`}>
              {active === id && <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-full bg-white/[0.08]" />}
              {t(ui.nav[id])}
            </a>
          ))}
          <div className="ml-3">{LangToggle}</div>
        </div>
        <div className="flex items-center gap-3 md:hidden">
          {LangToggle}
          <button onClick={() => setOpen((o) => !o)} aria-label="Menu" className="text-slate-200">
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-b border-white/[0.06] bg-ink-950/95 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col px-5 py-3">
              {navIds.map((id) => (
                <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className="py-2.5 text-slate-300 hover:text-white">
                  {t(ui.nav[id])}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

/* ---------- hero ---------- */

function Hero() {
  const t = useT()
  const [i, setI] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % ui.hero.roles.length), 2600)
    return () => clearInterval(id)
  }, [])

  return (
    <section id="top" className="relative flex min-h-[100svh] flex-col overflow-hidden pt-16">
      <div className="grid-bg pointer-events-none absolute inset-0" />
      <GraphCanvas />

      <div className="relative mx-auto my-auto grid w-full max-w-6xl items-center gap-14 px-5 py-12 sm:px-8 lg:grid-cols-[1.35fr_1fr]">
        <div>
          <img src={profile.photo} alt={profile.name} className="mb-6 size-20 rounded-2xl border border-white/15 object-cover object-top lg:hidden" />
          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="font-mono text-sm text-cyan-200/80">
            {t(ui.hero.kicker)}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08 }}
            className="mt-2 font-display text-5xl font-bold tracking-tight text-white sm:text-7xl"
          >
            {profile.name}
          </motion.h1>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="mt-4 h-10 overflow-hidden font-display text-2xl font-medium sm:text-3xl">
            <AnimatePresence mode="wait">
              <motion.span
                key={i}
                initial={{ y: 28, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -28, opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="text-gradient block"
              >
                {t(ui.hero.roles[i])}
              </motion.span>
            </AnimatePresence>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-slate-300/90 sm:text-lg"
          >
            {t(ui.hero.lead)}
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.3 }} className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#experience"
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-indigo-500 via-blue-500 to-cyan-500 px-5 py-2.5 text-sm font-medium text-white shadow-lg shadow-indigo-500/30 transition hover:shadow-cyan-500/40"
            >
              {t(ui.hero.ctaPrimary)}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a href="#contact" className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-white backdrop-blur transition hover:border-white/40 hover:bg-white/10">
              <Mail className="size-4" />
              {t(ui.hero.ctaSecondary)}
            </a>
            <div className="ml-1 flex items-center gap-1">
              <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="rounded-full p-2.5 text-slate-300 transition hover:bg-white/10 hover:text-white">
                <LinkedinIcon className="size-5" />
              </a>
              <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="rounded-full p-2.5 text-slate-300 transition hover:bg-white/10 hover:text-white">
                <GithubIcon className="size-5" />
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease }}
          className="relative mx-auto hidden w-full max-w-sm lg:block"
        >
          <Tilt max={7}>
            <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-violet-500/40 via-blue-500/30 to-cyan-400/30 blur-2xl" />
            <div className="relative overflow-hidden rounded-[1.75rem] border border-white/15 bg-ink-800">
              <img src={profile.photo} alt={profile.name} className="aspect-[4/5] w-full object-cover" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink-950/95 via-ink-950/60 to-transparent p-5 pt-16">
                <div className="flex items-center gap-2 text-sm text-slate-100">
                  <MapPin className="size-4 text-cyan-300" /> {t(profile.location)}
                </div>
                <div className="mt-1 font-mono text-[11px] text-slate-300">PhD @ UPE · Professor @ PUC Minas</div>
              </div>
            </div>
            <div className="absolute -left-8 top-10 rounded-2xl border border-white/15 bg-ink-900/80 px-3 py-2 font-mono text-[11px] text-cyan-200 shadow-xl backdrop-blur">
              {'>'} model.fit(<span className="text-violet-300">data</span>)
            </div>
            <div className="absolute -right-6 bottom-24 rounded-2xl border border-white/15 bg-ink-900/80 px-3 py-2 font-mono text-[11px] text-emerald-200 shadow-xl backdrop-blur">
              F1 ↑ 0.799
            </div>
          </Tilt>
        </motion.div>
      </div>

      <LogoMarquee />
    </section>
  )
}

function LogoMarquee() {
  const t = useT()
  const items = [...logoStrip, ...logoStrip]
  return (
    <div className="relative pb-10">
      <p className="mb-5 text-center font-mono text-[11px] uppercase tracking-[0.2em] text-slate-400">{t(ui.hero.trusted)}</p>
      <div className="mask-fade-x group overflow-hidden">
        <div className="animate-marquee flex w-max gap-4 group-hover:[animation-play-state:paused]">
          {items.map((l, k) => (
            <div key={k} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.05] py-2 pl-2 pr-4 backdrop-blur">
              <Logo src={l.src} bg={l.bg} alt={l.name} size={34} />
              <span className="whitespace-nowrap text-sm text-slate-200">{l.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ---------- about ---------- */

function About() {
  const t = useT()
  return (
    <Section id="about" eyebrow="01 — about" title={t(ui.sections.about)}>
      <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
        <motion.div {...fadeUp} className="space-y-5 text-lg leading-relaxed text-slate-300/90">
          {about.paragraphs.map((p, k) => (
            <p key={k}>{t(p)}</p>
          ))}
        </motion.div>
        <div className="grid grid-cols-2 gap-4 self-start">
          {about.stats.map((s, k) => (
            <motion.div key={k} {...fadeUp} transition={{ ...fadeUp.transition, delay: k * 0.08 }}>
              <SpotlightCard className="p-6">
                <div className="text-gradient font-display text-5xl font-semibold">
                  <Counter to={s.value} suffix={s.suffix} />
                </div>
                <div className="mt-2 text-sm text-slate-300">{t(s.label)}</div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  )
}

/* ---------- experience ---------- */

function CompanyLine({ job, className = '' }: { job: Job; className?: string }) {
  const t = useT()
  return (
    <span className={`inline-flex flex-wrap items-center gap-x-1.5 ${className}`}>
      <span className="font-medium text-indigo-200">{job.client ?? job.company}</span>
      {job.client && (
        <span className="text-xs text-slate-400">
          {t(ui.via)} {job.company}
        </span>
      )}
    </span>
  )
}

function JobLogo({ job, size, badge }: { job: Job; size: number; badge: number }) {
  return (
    <div className="relative">
      <Logo src={job.logo} bg={job.logoBg} alt={job.client ?? job.company} size={size} />
      {job.clientLogo && (
        <Logo src={job.clientLogo} alt={job.company} size={badge} className="absolute -bottom-1.5 -right-1.5 rounded-lg ring-2 ring-ink-900" />
      )}
    </div>
  )
}

function ActiveCard({ job, onOpen, i }: { job: Job; onOpen: () => void; i: number }) {
  const t = useT()
  return (
    <motion.div {...fadeUp} transition={{ ...fadeUp.transition, delay: i * 0.08 }} className="h-full">
      <SpotlightCard as="article" className="group flex h-full cursor-pointer flex-col p-6" onClick={onOpen} role="button" tabIndex={0} onKeyDown={(e: React.KeyboardEvent) => e.key === 'Enter' && onOpen()}>
        <div className="flex items-start justify-between gap-3">
          <JobLogo job={job} size={52} badge={24} />
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-emerald-200">
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
              <span className="relative inline-flex size-1.5 rounded-full bg-emerald-400" />
            </span>
            {t(ui.current)}
          </span>
        </div>
        <h3 className="mt-5 line-clamp-2 min-h-[3.5rem] font-display text-xl font-semibold leading-7 text-white">{t(job.role)}</h3>
        <CompanyLine job={job} className="mt-1" />
        <div className="mt-1 font-mono text-xs text-slate-400">{t(job.period)}</div>
        <p className="mt-4 line-clamp-4 min-h-[5.75rem] text-sm leading-relaxed text-slate-300/90">{t(job.summary)}</p>
        {job.highlight && (
          <p className="mt-5 flex min-h-[6.5rem] gap-2.5 rounded-xl border border-cyan-300/15 bg-cyan-300/[0.06] px-4 py-3 text-sm leading-relaxed text-cyan-50/90">
            <Sparkles className="mt-1 size-3.5 shrink-0 text-cyan-300" />
            <span>{t(job.highlight)}</span>
          </p>
        )}
        <div className="mt-auto pt-5">
          <div className="flex h-[1.75rem] flex-wrap gap-1.5 overflow-hidden">
            {job.tags.slice(0, 3).map((tag) => (
              <span key={tag} className="chip">{tag}</span>
            ))}
          </div>
          <div className="mt-5 flex items-center justify-between border-t border-white/[0.08] pt-4 text-sm text-cyan-200">
            {t(ui.details)}
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </div>
        </div>
      </SpotlightCard>
    </motion.div>
  )
}

/** Previous roles as a vertical timeline (not cards), so the section reads differently. */
function Timeline({ jobs, onOpen }: { jobs: Job[]; onOpen: (id: string) => void }) {
  const t = useT()
  return (
    <ol className="relative ml-2 border-l border-white/10 sm:ml-[11rem]">
      {jobs.map((job, k) => (
        <motion.li
          key={job.id}
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: k * 0.05 }}
          className="relative pb-3 pl-6 last:pb-0 sm:pl-8"
        >
          <span className="absolute -left-[5px] top-6 size-2.5 rounded-full bg-gradient-to-br from-violet-400 to-cyan-300 ring-4 ring-ink-950" />
          <span className="absolute -left-[11rem] top-5 hidden w-[9.5rem] whitespace-nowrap text-right font-mono text-xs text-slate-400 sm:block">{t(job.period)}</span>
          <button
            onClick={() => onOpen(job.id)}
            className="group flex w-full items-center gap-4 rounded-2xl px-3 py-3 text-left transition hover:bg-white/[0.05]"
          >
            <JobLogo job={job} size={40} badge={18} />
            <div className="min-w-0 flex-1">
              <div className="font-display font-semibold text-white transition group-hover:text-cyan-100">{t(job.role)}</div>
              <div className="flex flex-wrap items-center gap-x-2 text-sm">
                <CompanyLine job={job} />
                <span className="font-mono text-xs text-slate-400 sm:hidden">{t(job.period)}</span>
              </div>
              <p className="mt-1 line-clamp-1 text-sm text-slate-400">{t(job.summary)}</p>
            </div>
            <ArrowUpRight className="size-4 shrink-0 text-slate-500 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan-200" />
          </button>
        </motion.li>
      ))}
    </ol>
  )
}

/* ---------- detail modal, shared by jobs and degrees ---------- */

type Detail = {
  key: string
  title: T
  logo: ReactNode
  subtitle: ReactNode
  meta: string
  summary: T
  metrics?: { value: string; label: T }[]
  figure?: { title: T; steps: { label: T; icon: StepIcon }[] }
  main: { label: T; items: T[] }
  side?: { label: T; items: T[] }
  stack: string[]
}

function jobDetail(job: Job, t: (s: T) => string): Detail {
  return {
    key: job.id,
    title: job.role,
    logo: <JobLogo job={job} size={64} badge={28} />,
    subtitle: <CompanyLine job={job} />,
    meta: `${t(job.period)} · ${t(job.place)}`,
    summary: job.summary,
    metrics: job.metrics,
    figure: job.figure,
    main: { label: ui.responsibilities, items: job.details.responsibilities },
    side: job.details.achievements && { label: ui.achievements, items: job.details.achievements },
    stack: job.details.stack,
  }
}

function eduDetail(e: Edu, t: (s: T) => string): Detail {
  return {
    key: e.id,
    title: e.degree,
    logo: <Logo src={e.logo} bg={e.logoBg} alt={e.school} size={64} />,
    subtitle: <span className="font-medium text-indigo-200">{e.school}</span>,
    meta: `${e.period} · ${t(e.place)}`,
    summary: e.summary,
    metrics: e.metrics,
    figure: e.figure,
    main: { label: ui.topics, items: e.details.topics },
    side: e.details.outputs && { label: ui.outputs, items: e.details.outputs },
    stack: e.details.stack,
  }
}

function DetailModal({ d, onClose }: { d: Detail; onClose: () => void }) {
  const t = useT()
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [onClose])

  return (
    <motion.div
      className="fixed inset-0 z-[60] flex items-end justify-center p-0 sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="absolute inset-0 bg-ink-950/70 backdrop-blur-md" onClick={onClose} />
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={t(d.title)}
        initial={{ y: 40, opacity: 0, scale: 0.98 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 40, opacity: 0, scale: 0.98 }}
        transition={{ duration: 0.4, ease }}
        className="relative max-h-[92svh] w-full max-w-3xl overflow-y-auto rounded-t-3xl border border-white/10 bg-gradient-to-b from-ink-800 to-ink-900 shadow-2xl shadow-black/50 sm:rounded-3xl"
      >
        <button onClick={onClose} aria-label={t(ui.close)} className="absolute right-4 top-4 z-10 grid size-9 place-items-center rounded-full border border-white/10 bg-ink-900/60 text-slate-300 transition hover:text-white">
          <X className="size-4" />
        </button>

        <div className="border-b border-white/10 bg-gradient-to-br from-violet-600/25 via-blue-600/15 to-cyan-500/20 px-6 py-6 sm:px-8 sm:py-7">
          <div className="flex items-center gap-4">
            {d.logo}
            <div className="min-w-0 pr-8">
              <h3 className="font-display text-2xl font-semibold text-white">{t(d.title)}</h3>
              {d.subtitle}
              <div className="mt-0.5 font-mono text-xs text-slate-400">{d.meta}</div>
            </div>
          </div>
        </div>

        <div className="relative p-6 sm:p-8">
          <p className="leading-relaxed text-slate-200">{t(d.summary)}</p>

          {d.metrics && (
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {d.metrics.map((m, k) => (
                <motion.div
                  key={k}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + k * 0.08 }}
                  className="rounded-2xl border border-white/10 bg-white/[0.04] p-4"
                >
                  <div className="text-gradient font-display text-3xl font-semibold">{m.value}</div>
                  <div className="mt-1 text-xs text-slate-300">{t(m.label)}</div>
                </motion.div>
              ))}
            </div>
          )}

          {d.figure && (
            <div className="mt-7">
              <div className="mb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-cyan-300">
                {t(ui.howItWorks)} · {t(d.figure.title)}
              </div>
              <Pipeline steps={d.figure.steps} t={t} />
            </div>
          )}

          <div className={`mt-7 grid gap-6 ${d.side ? 'md:grid-cols-[1.4fr_1fr]' : ''}`}>
            <div>
              <div className="mb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-slate-400">{t(d.main.label)}</div>
              <ul className="space-y-2.5">
                {d.main.items.map((r, k) => (
                  <li key={k} className="flex gap-3 text-sm leading-relaxed text-slate-300">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-gradient-to-br from-indigo-400 to-cyan-300" />
                    {t(r)}
                  </li>
                ))}
              </ul>
            </div>
            {d.side && (
              <div>
                <div className="mb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-slate-400">{t(d.side.label)}</div>
                <ul className="space-y-2.5">
                  {d.side.items.map((r, k) => (
                    <li key={k} className="flex gap-2.5 rounded-xl border border-emerald-300/15 bg-emerald-300/[0.05] p-3 text-sm leading-relaxed text-emerald-50/90">
                      <Check className="mt-0.5 size-4 shrink-0 text-emerald-300" />
                      {t(r)}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="mt-7">
            <div className="mb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-slate-400">{t(ui.stack)}</div>
            <div className="flex flex-wrap gap-2">
              {d.stack.map((s) => (
                <span key={s} className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.05] px-3 py-1.5 text-sm text-slate-200">
                  <TechIcon name={s} className="size-3.5" />
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

/* ---------- education: a left-to-right degree path ---------- */

const eduAccent = ['from-amber-400 to-orange-500', 'from-sky-400 to-blue-600', 'from-violet-400 to-fuchsia-500']

function EducationPath({ onOpen }: { onOpen: (id: string) => void }) {
  const t = useT()
  return (
    <div className="relative">
      <div className="pointer-events-none absolute left-[16%] right-[16%] top-[38px] hidden h-[2px] lg:block">
        <div className="flow-line h-full w-full rounded-full" />
      </div>
      <div className="grid gap-5 lg:grid-cols-3">
        {education.map((e, k) => (
          <motion.div key={e.id} {...fadeUp} transition={{ ...fadeUp.transition, delay: k * 0.12 }} className="flex flex-col items-center">
            <div className={`relative z-[1] grid size-[76px] place-items-center rounded-full bg-gradient-to-br p-[2px] shadow-lg shadow-black/30 ${eduAccent[k % 3]}`}>
              <div className="grid size-full place-items-center rounded-full bg-ink-900 font-display text-lg font-bold text-white">{e.level}</div>
              {e.current && (
                <span className="absolute -right-1 -top-1 flex size-3.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                  <span className="relative inline-flex size-3.5 rounded-full border-2 border-ink-950 bg-emerald-400" />
                </span>
              )}
            </div>
            <button
              onClick={() => onOpen(e.id)}
              className="group relative mt-5 w-full flex-1 overflow-hidden rounded-3xl border border-white/10 bg-ink-900/50 p-6 text-left backdrop-blur transition hover:-translate-y-1 hover:border-white/25"
            >
              <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${eduAccent[k % 3]}`} />
              <span className="pointer-events-none absolute -bottom-6 -right-2 select-none font-display text-[7rem] font-bold leading-none text-white/[0.04]">{e.level}</span>
              <div className="flex items-center gap-3">
                <Logo src={e.logo} bg={e.logoBg} alt={e.school} size={40} />
                <div className="min-w-0">
                  <div className="truncate text-sm text-indigo-200">{e.school}</div>
                  <div className="font-mono text-xs text-slate-400">
                    {e.period}
                    {e.current && <span className="ml-2 text-emerald-300">· {t(ui.current)}</span>}
                  </div>
                </div>
              </div>
              <div className="mt-4 font-display text-lg font-semibold text-white">{t(e.degree)}</div>
              <p className="mt-2 text-sm leading-relaxed text-slate-300/90">{t(e.note)}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm text-cyan-200 transition-all group-hover:gap-2">
                {t(ui.details)} <ArrowRight className="size-4" />
              </span>
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

function Experience() {
  const t = useT()
  const [all, setAll] = useState(false)
  const [open, setOpen] = useState<string | null>(null)
  const active = experience.filter((j) => j.current)
  const past = experience.filter((j) => !j.current)

  const openJob = experience.find((j) => `job:${j.id}` === open)
  const openEdu = education.find((e) => `edu:${e.id}` === open)
  const detail = openJob ? jobDetail(openJob, t) : openEdu ? eduDetail(openEdu, t) : null

  return (
    <Section id="experience" eyebrow="02 — career" title={t(ui.sections.experience)}>
      <motion.div {...fadeUp} className="mb-5 font-mono text-[11px] uppercase tracking-[0.18em] text-slate-400">
        {t(ui.activeNow)}
      </motion.div>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {active.map((job, k) => (
          <ActiveCard key={job.id} job={job} i={k} onOpen={() => setOpen(`job:${job.id}`)} />
        ))}
      </div>

      <div className="mt-10 flex justify-center">
        <button
          onClick={() => setAll((v) => !v)}
          className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-2.5 text-sm text-slate-200 backdrop-blur transition hover:border-cyan-300/40 hover:text-white"
        >
          {all ? t(ui.showLess) : `${t(ui.showAll)} (+${past.length})`}
          <ChevronDown className={`size-4 transition-transform ${all ? 'rotate-180' : ''}`} />
        </button>
      </div>

      <AnimatePresence initial={false}>
        {all && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.5, ease }}
            className="overflow-hidden"
          >
            <div className="mx-auto max-w-4xl pt-10">
              <div className="mb-5 font-mono text-[11px] uppercase tracking-[0.18em] text-slate-400 sm:pl-[11rem]">{t(ui.previous)}</div>
              <Timeline jobs={past} onOpen={(id) => setOpen(`job:${id}`)} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div {...fadeUp} className="mb-10 mt-24 text-center">
        <h3 className="inline-flex items-center gap-2 font-display text-2xl font-semibold text-white sm:text-3xl">
          <GraduationCap className="size-7 text-cyan-300" /> {t(ui.sections.education)}
        </h3>
        <p className="mt-2 text-sm text-slate-400">{t(ui.degreePath)}</p>
      </motion.div>
      <EducationPath onOpen={(id) => setOpen(`edu:${id}`)} />

      {createPortal(
        <AnimatePresence>{detail && <DetailModal key={detail.key} d={detail} onClose={() => setOpen(null)} />}</AnimatePresence>,
        document.body,
      )}
    </Section>
  )
}

/* ---------- projects: bento with a colour per project ---------- */

const accents = [
  { grad: 'from-violet-500 to-fuchsia-500', text: 'text-fuchsia-200', glow: 'bg-fuchsia-500/25' },
  { grad: 'from-cyan-400 to-blue-500', text: 'text-cyan-200', glow: 'bg-cyan-500/25' },
  { grad: 'from-amber-400 to-orange-500', text: 'text-amber-200', glow: 'bg-amber-500/20' },
  { grad: 'from-emerald-400 to-teal-500', text: 'text-emerald-200', glow: 'bg-emerald-500/20' },
  { grad: 'from-rose-400 to-pink-500', text: 'text-rose-200', glow: 'bg-rose-500/20' },
  { grad: 'from-indigo-400 to-violet-500', text: 'text-indigo-200', glow: 'bg-indigo-500/25' },
  { grad: 'from-sky-400 to-cyan-500', text: 'text-sky-200', glow: 'bg-sky-500/20' },
  { grad: 'from-lime-400 to-emerald-500', text: 'text-lime-200', glow: 'bg-lime-500/20' },
]

function ProjectLink({ p }: { p: Project }) {
  const t = useT()
  if (!p.link) return null
  return (
    <a
      href={p.link.href}
      target="_blank"
      rel="noreferrer"
      aria-label={t(p.link.kind === 'code' ? ui.code : ui.site)}
      className="relative z-10 rounded-full p-1.5 text-slate-300 transition hover:bg-white/10 hover:text-white"
    >
      {p.link.kind === 'code' ? <GithubIcon className="size-4" /> : <ArrowUpRight className="size-4" />}
    </a>
  )
}

function Projects() {
  const t = useT()
  return (
    <Section id="projects" eyebrow="03 — projects" title={t(ui.sections.projects)} band>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-flow-dense lg:grid-cols-4">
        {projects.map((p, k) => {
          const Icon = projectIcons[p.icon]
          const a = accents[k % accents.length]
          const big = k === 0
          const wide = k === 1
          const [metricHead, ...metricRest] = p.metric ? t(p.metric).split(' · ') : []
          return (
            <motion.div
              key={k}
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: (k % 4) * 0.06 }}
              className={big ? 'sm:col-span-2 lg:row-span-2' : wide ? 'sm:col-span-2' : ''}
            >
              <SpotlightCard as="article" className={`flex h-full overflow-hidden ${big ? 'flex-col p-7 sm:p-8' : wide ? 'flex-col gap-5 p-6 sm:flex-row' : 'flex-col p-5'}`}>
                <div className={`pointer-events-none absolute -right-20 -top-20 size-56 rounded-full blur-3xl ${a.glow}`} />

                {big ? (
                  <>
                    <div className="relative flex items-center justify-between">
                      <div className={`grid size-14 place-items-center rounded-2xl bg-gradient-to-br text-white shadow-lg ${a.grad}`}>
                        <Icon className="size-7" />
                      </div>
                      <ProjectLink p={p} />
                    </div>
                    <div className={`relative mt-6 font-mono text-xs uppercase tracking-wider ${a.text}`}>{p.context}</div>
                    <h3 className="relative mt-2 font-display text-2xl font-semibold leading-snug text-white sm:text-3xl">{t(p.title)}</h3>
                    <p className="relative mt-3 max-w-md leading-relaxed text-slate-300/90">{t(p.summary)}</p>
                    {metricHead && (
                      <div className="relative mt-auto pt-8">
                        <div className={`bg-gradient-to-r bg-clip-text font-display text-6xl font-bold text-transparent sm:text-7xl ${a.grad}`}>{metricHead.split(' ')[0]}</div>
                        <div className="mt-1 text-sm text-slate-300">
                          {metricHead.split(' ').slice(1).join(' ')}
                          {metricRest.length > 0 && <span className="text-slate-400"> · {metricRest.join(' · ')}</span>}
                        </div>
                      </div>
                    )}
                    <div className="relative mt-6 flex flex-wrap gap-1.5">
                      {p.tags.map((tag) => <span key={tag} className="chip">{tag}</span>)}
                    </div>
                  </>
                ) : wide ? (
                  <>
                    <div className={`relative grid size-16 shrink-0 place-items-center rounded-2xl bg-gradient-to-br text-white shadow-lg ${a.grad}`}>
                      <Icon className="size-8" />
                    </div>
                    <div className="relative flex min-w-0 flex-1 flex-col">
                      <div className="flex items-start justify-between gap-2">
                        <div className={`font-mono text-[11px] uppercase tracking-wider ${a.text}`}>{p.context}</div>
                        <ProjectLink p={p} />
                      </div>
                      <h3 className="mt-1 font-display text-xl font-semibold text-white">{t(p.title)}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-300/90">{t(p.summary)}</p>
                      <div className="mt-auto flex flex-wrap items-center gap-1.5 pt-4">
                        {p.metric && <span className={`mr-2 text-sm font-semibold ${a.text}`}>{t(p.metric)}</span>}
                        {p.tags.map((tag) => <span key={tag} className="chip">{tag}</span>)}
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <div className={`absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r ${a.grad}`} />
                    <div className="relative flex items-center justify-between">
                      <Icon className={`size-6 ${a.text}`} />
                      <ProjectLink p={p} />
                    </div>
                    <div className="relative mt-4 font-mono text-[11px] uppercase tracking-wider text-slate-400">{p.context}</div>
                    <h3 className="relative mt-1 font-display font-semibold leading-snug text-white">{t(p.title)}</h3>
                    <p className="relative mt-2 text-sm leading-relaxed text-slate-300/90">{t(p.summary)}</p>
                    {p.metric && <p className={`relative mt-3 text-sm font-semibold ${a.text}`}>{t(p.metric)}</p>}
                    <div className="relative mt-auto flex flex-wrap gap-1.5 pt-4">
                      {p.tags.map((tag) => <span key={tag} className="chip">{tag}</span>)}
                    </div>
                  </>
                )}
              </SpotlightCard>
            </motion.div>
          )
        })}
      </div>
    </Section>
  )
}

/* ---------- research: editorial list instead of cards ---------- */

function Research() {
  const t = useT()
  return (
    <Section id="research" eyebrow="04 — research" title={t(ui.sections.research)}>
      <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
        {papers.map((p, k) => (
          <motion.article
            key={p.title}
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: k * 0.08 }}
            className="group relative grid gap-5 py-8 transition-colors md:grid-cols-[8rem_1fr_auto] md:gap-8"
          >
            <div className="pointer-events-none absolute inset-y-0 -left-4 -right-4 rounded-2xl bg-gradient-to-r from-violet-500/0 via-blue-500/[0.06] to-cyan-400/0 opacity-0 transition-opacity group-hover:opacity-100" />
            <div className="relative">
              <div className="text-gradient font-display text-5xl font-bold leading-none">{p.year}</div>
              <div className="mt-2 font-mono text-[11px] uppercase tracking-wider text-cyan-200/80">{p.venue.split(' · ')[0]}</div>
              <div className="font-mono text-[11px] text-slate-500">{p.venue.split(' · ')[1]}</div>
            </div>
            <div className="relative min-w-0">
              <a href={p.url} target="_blank" rel="noreferrer" className="font-display text-xl font-semibold leading-snug text-white transition hover:text-cyan-200">
                {p.title}
              </a>
              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-300/90">{t(p.summary)}</p>
              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
                {p.metric && (
                  <span className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-300">
                    <BarChart3 className="size-4" /> {t(p.metric)}
                  </span>
                )}
                <span className="flex flex-wrap gap-1.5">
                  {p.tags.map((tag) => <span key={tag} className="chip">{tag}</span>)}
                </span>
              </div>
            </div>
            <div className="relative flex items-start gap-2 md:flex-col md:items-stretch">
              <a
                href={p.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-500 px-4 py-2 text-sm font-medium text-white shadow-md shadow-indigo-500/25 transition hover:brightness-110"
              >
                <FileText className="size-4" /> {t(ui.paper)}
              </a>
              {p.code && (
                <a
                  href={p.code}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-sm text-slate-200 transition hover:border-white/30 hover:text-white"
                >
                  <GithubIcon className="size-4" /> {t(ui.code)}
                </a>
              )}
            </div>
          </motion.article>
        ))}
      </div>
    </Section>
  )
}

/* ---------- skills ---------- */

function Skills() {
  const t = useT()
  return (
    <Section id="skills" eyebrow="05 — stack" title={t(ui.sections.skills)} band>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {skills.map((g, k) => {
          const Icon = skillIcons[g.icon]
          return (
            <motion.div key={k} {...fadeUp} transition={{ ...fadeUp.transition, delay: (k % 3) * 0.06 }} className={g.wide ? 'lg:col-span-2' : ''}>
              <SpotlightCard className="h-full overflow-hidden p-6">
                <div className="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full bg-gradient-to-br from-violet-500/20 to-cyan-400/10 blur-2xl" />
                <div className="relative flex items-start gap-4">
                  <div className="grid size-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-violet-500 via-blue-500 to-cyan-400 text-white shadow-lg shadow-blue-500/30">
                    <Icon className="size-6" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-white">{t(g.group)}</h3>
                    <p className="text-sm text-slate-400">{t(g.blurb)}</p>
                  </div>
                </div>
                <div className="relative mt-5 flex flex-wrap gap-2">
                  {g.items.map((s, j) => (
                    <motion.span
                      key={s}
                      initial={{ opacity: 0, scale: 0.85 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.1 + j * 0.03 }}
                      whileHover={{ y: -3 }}
                      className="inline-flex cursor-default items-center gap-2 rounded-xl border border-white/10 bg-ink-900/70 px-3 py-2 text-sm text-slate-100 shadow-sm transition-colors hover:border-cyan-300/40 hover:bg-ink-800"
                    >
                      <TechIcon name={s} />
                      {s}
                    </motion.span>
                  ))}
                </div>
              </SpotlightCard>
            </motion.div>
          )
        })}
      </div>
    </Section>
  )
}

/* ---------- contact ---------- */

function Contact() {
  const t = useT()
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <section id="contact" className="relative mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-28">
      <motion.div {...fadeUp} className="relative overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-br from-violet-600/30 via-blue-600/20 to-cyan-500/25 px-6 py-14 text-center sm:px-14 sm:py-20">
        <div className="grid-bg pointer-events-none absolute inset-0 opacity-80" />
        <div className="relative">
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-cyan-200">06 — contact</p>
          <h2 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-5xl">{t(ui.sections.contact)}</h2>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-slate-200/90">{t(ui.contactLead)}</p>
          <a
            href={`mailto:${profile.email}`}
            className="mt-8 inline-block font-display text-xl font-medium text-white underline decoration-cyan-300/50 underline-offset-8 transition hover:decoration-cyan-300 sm:text-2xl"
          >
            {profile.email}
          </a>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <button onClick={copy} className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-ink-950 transition hover:bg-cyan-100">
              {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
              {t(copied ? ui.copied : ui.copy)}
            </button>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-white/15">
              <LinkedinIcon className="size-4" /> LinkedIn
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-white/15">
              <GithubIcon className="size-4" /> GitHub
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  )
}

/* ---------- app ---------- */

export default function App() {
  const [lang, setLangState] = useState<Lang>(initialLang)
  const setLang = (l: Lang) => {
    setLangState(l)
    localStorage.setItem('lang', l)
  }
  useEffect(() => {
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en'
  }, [lang])

  return (
    <LangCtx.Provider value={lang}>
      <Background />
      <Nav lang={lang} setLang={setLang} />
      <main className="relative z-[1]">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Research />
        <Skills />
        <Contact />
      </main>
      <footer className="relative z-[1] mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 border-t border-white/[0.08] px-5 py-8 text-sm text-slate-400 sm:flex-row sm:px-8">
        <span>© {new Date().getFullYear()} · {ui.footer[lang]}</span>
        <span className="font-mono text-xs">{profile.location[lang]}</span>
      </footer>
    </LangCtx.Provider>
  )
}
