import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { Menu, Moon, Sun, X } from 'lucide-react'
import gsap from 'gsap'
import { nav } from '../content'
import { Logo } from './ui'
import { useTheme } from '../theme'

function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  const [transition, setTransition] = useState(null)
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const toggle = (event) => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark'
    const rect = event.currentTarget.getBoundingClientRect()
    setTheme(nextTheme)
    if (reducedMotion) return
    setTransition({
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
      target: nextTheme,
    })
  }

  return (
    <>
      <button
        type="button"
        onClick={toggle}
        aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
        className="theme-toggle"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={theme}
            initial={{ opacity: 0, rotate: -90, scale: 0.7 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, rotate: 90, scale: 0.7 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          >
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </motion.span>
        </AnimatePresence>
      </button>
      <AnimatePresence>
        {transition && (
          <motion.span
            aria-hidden
            className="theme-transition-overlay"
            initial={{ scale: 0, opacity: 1 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.82, ease: [0.22, 1, 0.36, 1] }}
            style={{
              left: transition.x,
              top: transition.y,
              background: transition.target === 'light' ? '#F5F8FC' : '#050505',
            }}
            onAnimationComplete={() => setTransition(null)}
          />
        )}
      </AnimatePresence>
    </>
  )
}

export function Loader({ onDone }) {
  const r = useRef(null)
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.timeline({ onComplete: () => gsap.to(r.current, { opacity: 0, duration: 0.7, onComplete: onDone }) })
        .from('.ld-logo', { scale: 0.6, opacity: 0, filter: 'blur(20px)', duration: 1.1, ease: 'power3.out' })
        .to('.ld-bar', { scaleX: 1, duration: 0.9, ease: 'power2.inOut' }, 0.2)
    }, r)
    return () => ctx.revert()
  }, [onDone])
  return (
    <div ref={r} className="theme-loader fixed inset-0 z-[100] grid place-items-center">
      <div className="flex flex-col items-center gap-8">
        <div className="ld-logo"><Logo className="h-20" /></div>
        <div className="h-[3px] w-48 overflow-hidden rounded-full bg-white/15">
          <div className="ld-bar h-full origin-left scale-x-0 bg-gradient-to-r from-turq to-gold" />
        </div>
      </div>
    </div>
  )
}

export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24 })
  return <motion.div style={{ scaleX }} className="fixed left-0 top-0 z-[60] h-[3px] w-full origin-left bg-gradient-to-r from-turq via-cyan to-gold" />
}

export function CursorGlow() {
  const ripples = useRef(null)
  useEffect(() => {
    let lastRipple = 0
    const m = (e) => {
      if (e.pointerType === 'touch' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

      const now = performance.now()
      if (now - lastRipple < 90) return
      lastRipple = now

      for (let i = 0; i < 2; i++) {
        const ring = document.createElement('span')
        ring.className = 'cursor-ripple-ring'
        ring.style.left = `${e.clientX}px`
        ring.style.top = `${e.clientY}px`
        ring.style.animationDelay = `${i * 110}ms`
        ripples.current.appendChild(ring)
        ring.addEventListener('animationend', () => ring.remove(), { once: true })
      }
    }
    window.addEventListener('pointermove', m)
    return () => window.removeEventListener('pointermove', m)
  }, [])
  return (
    <div ref={ripples} aria-hidden className="pointer-events-none fixed inset-0 z-[6] hidden overflow-hidden md:block" />
  )
}

export function Navbar() {
  const [active, setActive] = useState('home')
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-45% 0px -50% 0px' })
    nav.forEach((n) => { const el = document.getElementById(n.id); el && io.observe(el) })
    return () => io.disconnect()
  }, [])
  return (
    <header className="theme-nav fixed inset-x-0 top-0 z-50 border-b border-white/10 backdrop-blur-xl">
      <nav aria-label="Main" className="mx-auto flex h-20 max-w-6xl items-center justify-between px-5 lg:px-10">
        <a href="#home" aria-label="PHOSMIRAI home" className="rounded px-1"><Logo className="h-9" /></a>
        <ul className="hidden items-center gap-1 md:flex">
          {nav.map((n) => (
            <li key={n.id}>
              <a href={`#${n.id}`} aria-current={active === n.id ? 'page' : undefined}
                className={`relative block rounded-full px-4 py-2 text-sm font-medium transition-colors ${active === n.id ? 'text-white' : 'text-white/75 hover:text-white'}`}>
                {active === n.id && <motion.span layoutId="pill" className="absolute inset-0 rounded-full border border-cyan/50 bg-white/15" />}
                <span className="relative">{n.label}</span>
                {active === n.id && <span className="absolute bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-gold" />}
              </a>
            </li>
          ))}
          <li><ThemeToggle /></li>
        </ul>
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button className="rounded-full p-2" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.ul initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}
            className="glass mx-auto mt-2 max-w-5xl !bg-navy/70 p-3 md:hidden">
            {nav.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} onClick={() => setOpen(false)} className={`block rounded-xl px-4 py-3 ${active === n.id ? 'bg-white/15 text-cyan' : 'text-white'}`}>{n.label}</a>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  )
}
