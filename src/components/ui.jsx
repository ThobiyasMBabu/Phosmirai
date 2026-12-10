import { useRef, useState } from 'react'
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion'
import { ImageOff } from 'lucide-react'
import { site } from '../content'

export function Logo({ className = 'h-9' }) {
  const [bad, setBad] = useState(false)
  if (bad) return <span className="font-display text-lg font-bold tracking-[0.18em]">{site.name}</span>
  return <img src={site.logo} alt={`${site.name} logo`} className={`brand-logo ${className}`} onError={() => setBad(true)} />
}

export function Img({ src, alt, className = '' }) {
  const [bad, setBad] = useState(false)
  if (bad)
    return (
      <div role="img" aria-label={alt} className={`grid place-items-center bg-gradient-to-br from-navy2 to-turq/40 text-white/60 ${className}`}>
        <ImageOff size={28} />
      </div>
    )
  return <img src={src} alt={alt} loading="lazy" onError={() => setBad(true)} className={className} />
}

export function Reveal({ children, delay = 0, className = '' }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  )
}

// 3D tilt + sets --lx/--ly so the glass lights up where the pointer is
export function Tilt({ children, className = '', max = 7 }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const rx = useMotionValue(0), ry = useMotionValue(0)
  const sx = useSpring(rx, { stiffness: 180, damping: 18 }), sy = useSpring(ry, { stiffness: 180, damping: 18 })
  const move = (e) => {
    const r = ref.current.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height
    ref.current.style.setProperty('--lx', `${x * 100}%`)
    ref.current.style.setProperty('--ly', `${y * 100}%`)
    if (!reduce) { ry.set((x - 0.5) * max * 2); rx.set(-(y - 0.5) * max * 2) }
  }
  return (
    <motion.div ref={ref} onPointerMove={move} onPointerLeave={() => { rx.set(0); ry.set(0) }}
      style={{ rotateX: sx, rotateY: sy, transformPerspective: 900 }} className={className}>
      {children}
    </motion.div>
  )
}

export function Magnetic({ children }) {
  const ref = useRef(null)
  const x = useMotionValue(0), y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 250, damping: 16 }), sy = useSpring(y, { stiffness: 250, damping: 16 })
  return (
    <motion.div ref={ref} style={{ x: sx, y: sy, display: 'inline-block' }}
      onPointerMove={(e) => { const r = ref.current.getBoundingClientRect(); x.set((e.clientX - r.left - r.width / 2) * 0.25); y.set((e.clientY - r.top - r.height / 2) * 0.25) }}
      onPointerLeave={() => { x.set(0); y.set(0) }}>
      {children}
    </motion.div>
  )
}

export function SectionHead({ title, light = false, size = 'default', className = 'mb-12' }) {
  return (
    <Reveal className={className}>
      <h2 className={`font-display font-bold leading-[1.05] tracking-[-0.035em] ${size === 'large' ? 'text-4xl sm:text-5xl lg:text-6xl' : 'text-3xl sm:text-4xl lg:text-5xl'} ${light ? 'text-navy' : 'text-white'}`}>{title}</h2>
      <div className="mt-4 h-[3px] w-16 rounded-full bg-gold" />
    </Reveal>
  )
}
