import { useEffect, useRef, useState, type ReactNode, type PointerEvent as RPointerEvent } from 'react'
import { animate, motion, useInView, useMotionValue, useSpring, useTransform } from 'framer-motion'
import {
  BarChart3, BookOpen, Bot, Braces, Brain, Check, Clock, Code2, Database, Eye, Factory, FileText,
  Filter, Gauge, Image, Layers, MessageSquare, Newspaper, Rocket, Route, ScanLine, Search, Sprout,
  Target, Users, Wrench, Sparkles, SquareTerminal,
} from 'lucide-react'
import { techIcons } from './techIcons'
import type { StepIcon, T } from '../content'

/* ---------- spotlight card: sets --x/--y for the CSS glow ---------- */

export function SpotlightCard({
  children, className = '', as = 'div', onClick, ...rest
}: { children: ReactNode; className?: string; as?: 'div' | 'article' | 'button'; onClick?: () => void } & Record<string, unknown>) {
  const ref = useRef<HTMLElement>(null)
  const onMove = (e: RPointerEvent<HTMLElement>) => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    el.style.setProperty('--x', `${e.clientX - r.left}px`)
    el.style.setProperty('--y', `${e.clientY - r.top}px`)
  }
  const Tag = as as 'div'
  return (
    <Tag ref={ref as never} onPointerMove={onMove} onClick={onClick} className={`card ${className}`} {...rest}>
      {children}
    </Tag>
  )
}

/* ---------- 3D tilt wrapper ---------- */

export function Tilt({ children, className = '', max = 8 }: { children: ReactNode; className?: string; max?: number }) {
  const x = useMotionValue(0.5)
  const y = useMotionValue(0.5)
  const rx = useSpring(useTransform(y, [0, 1], [max, -max]), { stiffness: 200, damping: 20 })
  const ry = useSpring(useTransform(x, [0, 1], [-max, max]), { stiffness: 200, damping: 20 })
  return (
    <motion.div
      className={className}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        x.set((e.clientX - r.left) / r.width)
        y.set((e.clientY - r.top) / r.height)
      }}
      onPointerLeave={() => {
        x.set(0.5)
        y.set(0.5)
      }}
    >
      {children}
    </motion.div>
  )
}

/* ---------- company logo tile ---------- */

export function Logo({ src, bg, alt, size = 44, className = '' }: { src: string; bg?: string; alt: string; size?: number; className?: string }) {
  const contain = src.endsWith('.svg') || !!bg
  return (
    <div
      className={`grid shrink-0 place-items-center overflow-hidden rounded-xl border border-white/10 shadow-lg shadow-black/20 ${className}`}
      style={{ width: size, height: size, background: bg ?? (contain ? '#0f172a' : '#fff') }}
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className={contain ? 'h-[70%] w-[70%] object-contain' : 'h-full w-full object-cover'}
      />
    </div>
  )
}

/* ---------- technology icon from simple-icons ---------- */

function luminance(hex: string) {
  const n = parseInt(hex, 16)
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255]
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255
}

export function TechIcon({ name, className = 'size-4' }: { name: string; className?: string }) {
  const icon = techIcons[name]
  if (!icon) {
    // No brand icon in simple-icons for these: use a generic glyph.
    if (name === 'Codex') return <SquareTerminal className={`${className} text-slate-100`} aria-hidden />
    return <Sparkles className={`${className} text-indigo-300`} aria-hidden />
  }
  const color = luminance(icon.hex) < 0.28 ? '#e2e8f0' : `#${icon.hex}`
  return (
    <svg viewBox="0 0 24 24" className={className} fill={color} aria-hidden>
      <path d={icon.path} />
    </svg>
  )
}

/* ---------- animated counter ---------- */

export function Counter({ to, suffix = '' }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const [v, setV] = useState(0)
  useEffect(() => {
    if (!inView) return
    const c = animate(0, to, { duration: 1.4, ease: 'easeOut', onUpdate: (n) => setV(Math.round(n)) })
    return () => c.stop()
  }, [inView, to])
  return (
    <span ref={ref}>
      {v}
      {suffix}
    </span>
  )
}

/* ---------- pipeline figure ---------- */

const stepIcons: Record<StepIcon, typeof Brain> = {
  file: FileText, scan: ScanLine, eye: Eye, brain: Brain, braces: Braces, database: Database, filter: Filter,
  layers: Layers, target: Target, search: Search, image: Image, news: Newspaper, clock: Clock,
  message: MessageSquare, bot: Bot, wrench: Wrench, check: Check, users: Users, chart: BarChart3,
  book: BookOpen, code: Code2, rocket: Rocket, factory: Factory, sprout: Sprout, route: Route, gauge: Gauge,
}

export function Pipeline({ steps, t }: { steps: { label: T; icon: StepIcon }[]; t: (s: T) => string }) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-indigo-500/10 via-ink-900/60 to-cyan-500/10 p-5 sm:px-4 sm:py-6">
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-60" />
      {/* Equal columns on desktop, so every connector has the same length. */}
      <div className="relative flex flex-col sm:grid" style={{ gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))` }}>
        {steps.map((s, i) => {
          const Icon = stepIcons[s.icon]
          const last = i === steps.length - 1
          return (
            <div key={i} className="relative flex flex-col sm:items-center">
              {!last && (
                <div className="flow-line absolute top-6 hidden h-[2px] rounded-full sm:block" style={{ left: 'calc(50% + 34px)', right: 'calc(-50% + 34px)' }} />
              )}
              <motion.div
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.15 + i * 0.15, type: 'spring', stiffness: 260, damping: 18 }}
                className="flex flex-row items-center gap-3 sm:flex-col sm:gap-2.5 sm:text-center"
              >
                <div className="relative grid size-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-indigo-500 to-cyan-400 p-[1.5px] shadow-lg shadow-cyan-500/20">
                  <div className="grid size-full place-items-center rounded-[14px] bg-ink-900">
                    <Icon className="size-5 text-cyan-200" />
                  </div>
                  <span className="absolute -right-1.5 -top-1.5 grid size-5 place-items-center rounded-full bg-indigo-500 font-mono text-[10px] font-semibold text-white">
                    {i + 1}
                  </span>
                </div>
                <span className="text-sm leading-tight text-slate-200 sm:px-1 sm:text-xs">{t(s.label)}</span>
              </motion.div>
              {!last && <div className="flow-line-v my-1 ml-6 h-6 w-[2px] rounded-full sm:hidden" />}
            </div>
          )
        })}
      </div>
    </div>
  )
}

/* ---------- page background: aurora blobs + cursor glow ---------- */

export function Background() {
  const glow = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return
    const onMove = (e: PointerEvent) => {
      if (glow.current) glow.current.style.transform = `translate(${e.clientX - 300}px, ${e.clientY - 300}px)`
    }
    window.addEventListener('pointermove', onMove)
    return () => window.removeEventListener('pointermove', onMove)
  }, [])
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,#1a2156_0%,#0a0f24_55%)]" />
      <div className="animate-blob1 absolute -left-[10%] top-[5%] h-[45vw] w-[45vw] rounded-full bg-violet-600/35 blur-[120px]" />
      <div className="animate-blob2 absolute right-[-10%] top-[30%] h-[40vw] w-[40vw] rounded-full bg-blue-600/30 blur-[120px]" />
      <div className="animate-blob3 absolute bottom-[-10%] left-[30%] h-[40vw] w-[40vw] rounded-full bg-teal-500/25 blur-[120px]" />
      <div
        ref={glow}
        className="absolute left-0 top-0 hidden size-[600px] rounded-full bg-[radial-gradient(circle,rgb(99_102_241/0.12),transparent_60%)] transition-transform duration-200 ease-out md:block"
      />
    </div>
  )
}
