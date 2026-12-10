import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion'
import { ArrowRight, CheckCircle2, Globe, Instagram, Linkedin, Mail, MapPin, Phone, Send } from 'lucide-react'
import { about, activities, contact, gallery, site } from '../content'
import { Img, Logo, Magnetic, Reveal, SectionHead, Tilt } from './ui'
import FlexCarousel from './FlexCarousel'
import GradientASCII from './GradientASCII'
import ElectricLogo from './ElectricLogo'

/* ---------------- HOME ---------------- */
export function Home() {
  const dots = useMemo(() => Array.from({ length: 22 }, (_, i) => ({ l: (i * 47) % 100, t: 40 + ((i * 29) % 55), d: (i % 7) * 1.1 })), [])
  const taglineParts = site.tagline.split(' Securing ')
  return (
    <section id="home" className="relative isolate flex min-h-screen flex-col overflow-hidden bg-navy2 px-5 pb-10 pt-24 md:px-10 md:pb-0 md:pt-24">
      {dots.map((d, i) => <span key={i} className="dot" style={{ left: `${d.l}%`, top: `${d.t}%`, animationDelay: `${d.d}s` }} />)}
      <GradientASCII
        aria-hidden="true"
        className="pointer-events-none opacity-10"
        style={{ position: 'absolute', inset: 0, zIndex: 0 }}
        colors={['#8B1B73', '#FF2BC2', '#20E8FF', '#F6F8FF']}
        shape="horizon"
        cellSize={22}
        density={0.55}
        glyphOpacity={0.6}
        gradientOpacity={0.45}
        glow={0.16}
        flow={0.4}
        speed={0.45}
        grain={0.03}
        mouseInteraction={false}
        clickEffect="none"
      />
      <motion.div aria-hidden className="glass absolute left-[8%] top-[22%] hidden h-28 w-28 rotate-12 !rounded-3xl lg:block" animate={{ y: [0, -22, 0], rotateX: [12, -12, 12], rotateY: [-18, 18, -18], rotate: [12, 20, 12] }} transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }} style={{ transformPerspective: 700, transformStyle: 'preserve-3d' }} />
      <motion.div aria-hidden className="glass absolute bottom-[16%] right-[9%] hidden h-20 w-20 rounded-full lg:block" animate={{ y: [0, 26, 0], rotateX: [0, 180, 360], rotateY: [0, 90, 180] }} transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }} style={{ transformPerspective: 700, transformStyle: 'preserve-3d' }} />
      <motion.div aria-hidden className="glass absolute right-[14%] top-[20%] hidden h-16 w-36 -rotate-6 !rounded-2xl lg:block" animate={{ y: [0, -16, 0], rotateX: [0, 14, 0], rotateY: [0, -20, 0] }} transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }} style={{ transformPerspective: 700, transformStyle: 'preserve-3d' }} />

      <Tilt className="relative z-20 mx-auto flex h-14 w-40 items-center justify-center" max={6}>
        <motion.div initial={{ opacity: 0, scale: 0.8, filter: 'blur(12px)' }} animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }} whileHover={{ rotateY: 12, rotateX: -8, scale: 1.08, transition: { duration: 0.25 } }} transition={{ delay: 1.6, duration: 1 }} className="flex h-full w-full items-center justify-center" style={{ transformPerspective: 600, transformStyle: 'preserve-3d' }}>
          <Logo className="max-h-8 w-[82%] object-contain" />
        </motion.div>
      </Tilt>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 items-center gap-8 py-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.4fr)_minmax(0,0.9fr)] md:items-stretch md:gap-4 md:py-0 lg:gap-5 xl:gap-8">
        <div className="relative z-20 py-2 text-center md:text-left">
          <h1 className="max-w-none font-display text-3xl font-extrabold uppercase leading-[1.08] tracking-[-0.045em] sm:text-4xl md:text-2xl xl:text-3xl" aria-label={site.tagline}>
            <motion.span
              aria-hidden
              className="block"
              initial={{ opacity: 0, y: 40, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              whileHover={{ y: -7, rotateY: 22, scale: 1.02, transition: { duration: 0.2 } }}
              transition={{ delay: 1.8, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformPerspective: 500, transformStyle: 'preserve-3d' }}
            >
              {taglineParts[0]}
              {taglineParts.length > 1 && ' '}
              {taglineParts.length > 1 && (
                <span className="block">Securing {taglineParts.slice(1).join(' Securing ')}</span>
              )}
            </motion.span>
          </h1>

          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.9, duration: 0.8 }} className="mt-7 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center md:justify-start">
            <Magnetic><motion.a href="#about" whileHover={{ rotateX: -8, rotateY: 7, scale: 1.04 }} whileTap={{ scale: 0.97 }} style={{ transformPerspective: 600, transformStyle: 'preserve-3d' }} className="btn btn-primary w-full !px-4 !py-2.5 text-xs justify-center sm:w-auto">Explore More <ArrowRight size={16} /></motion.a></Magnetic>
            <Magnetic><motion.a href="#contact" whileHover={{ rotateX: -8, rotateY: -7, scale: 1.04 }} whileTap={{ scale: 0.97 }} style={{ transformPerspective: 600, transformStyle: 'preserve-3d' }} className="btn btn-glass w-full !px-4 !py-2.5 text-xs justify-center sm:w-auto">Contact Us</motion.a></Magnetic>
          </motion.div>
        </div>

        <div className="relative mx-auto aspect-square w-[min(88vw,540px)] max-w-full md:w-full md:max-w-[560px] md:self-center md:translate-y-2">
          <div aria-hidden="true" className="hero-robot-aura pointer-events-none absolute inset-[12%] rounded-full bg-[radial-gradient(circle,rgba(255,43,194,.28),rgba(32,232,255,.16)_38%,transparent_72%)] blur-3xl" />
          <motion.div
            role="img"
            aria-label="Electric Phosmirai bird mark"
            className="hero-bird absolute inset-0 h-full w-full"
            initial={{ opacity: 0, scale: 0.82, filter: 'blur(12px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)', y: [0, -8, 0] }}
            transition={{
              opacity: { delay: 1.4, duration: 0.9 },
              scale: { delay: 1.4, duration: 0.9, ease: [0.22, 1, 0.36, 1] },
              filter: { delay: 1.4, duration: 0.9 },
              y: { duration: 5, repeat: Infinity, ease: 'easeInOut' }
            }}
          >
            <ElectricLogo
              src="/images/hero-bird.png"
              color="#20E8FF"
              glowColor="#FF2BC2"
              scale={0.9}
              intensity={1.2}
              glow={1.15}
              thickness={1.8}
              strands={4}
              bend={0.5}
              crackle={1.4}
              arcs={1}
              flicker={0.55}
              fill={0.16}
              speed={2}
              interactive
              cursorIntensity={0.75}
              cursorRadius={110}
            />
          </motion.div>
        </div>

        <div className="relative z-20 flex h-full flex-col items-center justify-end py-2 text-center md:items-end md:text-right">
          <motion.p initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.8, duration: 0.8 }} className="mx-auto max-w-[360px] text-sm leading-7 text-white/85 sm:text-base sm:leading-8 md:mx-0 md:text-sm md:leading-7 xl:text-base">
            {site.intro}
          </motion.p>
          <motion.a href="#about" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.5, duration: 0.8 }} whileHover={{ scale: 1.05, boxShadow: '0 0 28px rgba(255,43,194,.4)' }} whileTap={{ scale: 0.97 }} className="btn btn-primary mt-6 !px-4 !py-2.5 text-xs justify-center">
            Read More <ArrowRight size={16} />
          </motion.a>
        </div>
      </div>
    </section>
  )
}

/* ---------------- ABOUT ---------------- */
export function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-navy px-5 py-20 sm:py-24 lg:py-28">
      <div className="relative z-10 mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20">
        <div>
          <SectionHead title="About Us" className="mb-0" size="large" />
        </div>
        <div className="grid gap-x-12">
          {about.map((a, i) => (
            <Reveal key={a.title} delay={i * 0.07}>
              <Tilt className="h-full border-t border-white/20 py-6 sm:py-7">
                <div className="grid gap-3 sm:grid-cols-[minmax(8rem,0.65fr)_1.35fr] sm:gap-7">
                  <h3 className="font-display text-xl font-bold leading-tight text-white sm:text-2xl">{a.title}</h3>
                  <p className="max-w-prose leading-7 text-white/85">{a.text}</p>
                </div>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------------- WHAT WE DO ---------------- */
export function WhatWeDo() {
  return (
    <section id="what" className="relative overflow-hidden bg-[#08050b] px-5 py-20 text-white sm:py-24 lg:py-28">
      <div className="relative z-10 mx-auto max-w-6xl">
        <SectionHead title="What We Do" />
        <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-14">
          {activities.map((a, i) => (
            <Reveal key={a.title + i} delay={(i % 3) * 0.08} className={i === 0 ? 'lg:col-span-7' : i === 1 ? 'lg:col-span-5' : 'lg:col-span-4'}>
              <Tilt className="group h-full">
                <div className="overflow-hidden rounded-2xl">
                  <Img src={a.image} alt={a.title} className={`w-full object-cover transition-transform duration-700 group-hover:scale-110 ${i < 2 ? 'aspect-[16/10]' : 'aspect-[4/3]'}`} />
                </div>
                <div className="pt-5">
                  <h3 className="font-display text-xl font-bold leading-tight text-white sm:text-2xl">{a.title}</h3>
                  <p className="mt-3 max-w-prose leading-7 text-white/75">{a.text}</p>
                  <a href={a.link} className="mt-5 inline-flex items-center gap-2 rounded-full border border-turq/60 bg-white/5 px-5 py-2 text-sm font-semibold text-white transition hover:bg-turq hover:text-navy">
                    Learn More <ArrowRight size={14} />
                  </a>
                </div>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------------- JOURNEY / GALLERY ---------------- */
function StudentLiquidStat({ totalStudents }) {
  const ref = useRef(null)
  const [count, setCount] = useState(0)
  const reducedMotion = useReducedMotion()

  const inView = useInView(ref, { once: true, amount: 0.35 })

  useEffect(() => {
    if (!inView) return
    if (reducedMotion) {
      setCount(totalStudents)
      return
    }

    const duration = 2000
    const startedAt = performance.now()
    let frame
    const tick = (now) => {
      const progress = Math.min((now - startedAt) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 4)
      setCount(Math.round(totalStudents * eased))
      if (progress < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [inView, reducedMotion, totalStudents])

  return (
    <motion.div
      ref={(node) => { ref.current = node }}
      initial={reducedMotion ? false : { opacity: 0, scale: 0.82, y: 30 }}
      animate={inView ? { opacity: 1, scale: 1, y: 0 } : undefined}
      transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto mt-10 flex w-full max-w-xl flex-col items-center"
    >
      <div
        className="relative aspect-square w-[220px] rounded-full sm:w-[280px]"
        role="img"
        aria-label={`${totalStudents} students trained`}
      >
        <div className="absolute inset-[-12px] rounded-full border border-cyan/30 bg-cyan/10 blur-[1px]" />
        <div className="absolute inset-[-4px] rounded-full border border-turq/70 shadow-[0_0_38px_rgba(255,43,194,.32),inset_0_0_28px_rgba(32,232,255,.12)]" />
        <div className="glass relative h-full w-full overflow-hidden rounded-full border-cyan/40 bg-white/[0.07] shadow-[inset_20px_18px_45px_rgba(255,255,255,.08),inset_-18px_-20px_40px_rgba(0,0,0,.18)]">
          <div className="absolute left-[18%] top-[8%] h-[30%] w-[18%] -rotate-[38deg] rounded-full bg-gradient-to-b from-white/35 via-white/10 to-transparent blur-[1px]" />
          <motion.div
            initial={reducedMotion ? false : { y: '100%' }}
            animate={inView ? { y: '22%' } : { y: '100%' }}
            transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }}
            className="absolute -left-[12%] bottom-[-14%] h-[82%] w-[124%]"
          >
            <motion.div
              animate={reducedMotion ? undefined : { y: [0, -5, 0], rotate: [0, 0.8, 0, -0.8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute inset-0 rounded-[42%_58%_48%_52%/45%_48%_52%_55%] bg-gradient-to-b from-cyan/90 via-turq/90 to-[#7c145f] shadow-[0_-10px_28px_rgba(255,43,194,.48),inset_0_18px_30px_rgba(220,255,255,.24)]"
            >
              <div className="absolute -left-[2%] -top-[6%] h-[15%] w-[104%] rounded-[50%] border-t border-white/50 bg-cyan/35 blur-[1px]" />
              {[18, 36, 58, 72, 48].map((left, index) => (
                <motion.span
                  key={left}
                  aria-hidden="true"
                  initial={{ y: 12, opacity: 0 }}
                  animate={reducedMotion ? undefined : { y: [-8, -90 - index * 12], opacity: [0, 0.75, 0] }}
                  transition={{
                    duration: 3.5 + index * 0.45,
                    delay: index * 0.55,
                    repeat: Infinity,
                    ease: 'easeInOut'
                  }}
                  className="absolute bottom-[12%] h-2 w-2 rounded-full border border-white/55 bg-white/20 shadow-[0_0_8px_rgba(255,255,255,.5)]"
                  style={{ left: `${left}%`, bottom: `${18 + (index % 3) * 9}%` }}
                />
              ))}
            </motion.div>
          </motion.div>

          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center px-5 text-center">
            <motion.span
              initial={reducedMotion ? false : { scale: 0.92 }}
              animate={inView ? { scale: 1 } : undefined}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="font-display text-5xl font-extrabold tabular-nums tracking-tight text-white drop-shadow-[0_4px_18px_rgba(0,18,39,.75)] sm:text-6xl"
            >
              {count}
            </motion.span>
            <span className="mt-2 text-[11px] font-bold tracking-[0.26em] text-cyan drop-shadow-[0_2px_8px_rgba(0,18,39,.8)] sm:text-xs">
              STUDENTS TRAINED
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export function Journey() {
  const totalStudents = 680
  const items = gallery.map((g) => ({
    src: g.src,
    alt: g.caption,
    title: g.caption,
    subtitle: g.category
  }))

  return (
    <section id="journey" className="relative overflow-hidden bg-navy px-5 py-20 sm:py-24 lg:py-28">
      <div className="relative z-10 mx-auto max-w-7xl">
        <SectionHead title="Our Journey" className="mb-3" size="large" />
        <FlexCarousel
          items={items}
          preset="liquid"
          intro="rise"
          cardHeight={0.5}
          gap={12}
          radius={18}
          squeeze={0.2}
          focusOnClick
          captions
          className="h-[380px] w-full sm:h-[470px] lg:h-[560px]"
        />
        <StudentLiquidStat totalStudents={totalStudents} />
      </div>
    </section>
  )
}

/* ---------------- CONTACT ---------------- */
const icons = { instagram: Instagram, linkedin: Linkedin, globe: Globe }
const empty = { name: '', email: '', subject: '', message: '' }

export function Contact() {
  const [f, setF] = useState(empty)
  const [err, setErr] = useState({})
  const [sent, setSent] = useState(false)
  const [busy, setBusy] = useState(false)
  const validate = () => {
    const e = {}
    if (f.name.trim().length < 2) e.name = 'Enter your name.'
    if (!/^\S+@\S+\.\S+$/.test(f.email)) e.email = 'Enter a valid email address.'
    if (f.subject.trim().length < 3) e.subject = 'Enter a subject.'
    if (f.message.trim().length < 10) e.message = 'Write at least 10 characters.'
    return e
  }
  const submit = async (ev) => {
    ev.preventDefault()
    const e = validate(); setErr(e)
    if (Object.keys(e).length) return
    setBusy(true)
    try {
      if (contact.formEndpoint) {
        const r = await fetch(contact.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(f) })
        if (!r.ok) throw new Error()
      }
      setSent(true); setF(empty)
    } catch { setErr({ form: 'Message not sent. Check your connection and try again.' }) }
    setBusy(false)
  }
  const field = (k, label, props = {}) => (
    <div>
      <label htmlFor={k} className="mb-1.5 block text-sm font-medium text-white/90">{label}</label>
      {k === 'message'
        ? <textarea id={k} rows={5} className="field" value={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.value })} aria-invalid={!!err[k]} />
        : <input id={k} className="field" value={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.value })} aria-invalid={!!err[k]} {...props} />}
      {err[k] && <p role="alert" className="mt-1 text-sm text-gold">{err[k]}</p>}
    </div>
  )
  const rows = [[Mail, contact.email, `mailto:${contact.email}`], [Phone, contact.phone, `tel:${contact.phone}`], [MapPin, contact.location]]
  return (
    <section id="contact" className="relative overflow-hidden bg-navy2 px-5 py-20 sm:py-24 lg:py-28">
      <div className="relative z-10 mx-auto max-w-7xl">
        <SectionHead title="Contact Us" />
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal>
            <Tilt className="h-full border-t border-white/20 pt-3">
              <ul>
                {rows.map(([Icon, text, href], k) => (
                  <li key={k} className="flex items-center gap-4 border-b border-white/20 py-5">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-cyan/40 bg-white/10"><Icon size={18} className="text-cyan" /></span>
                    {href ? <a href={href} className="break-all hover:text-cyan">{text}</a> : <span>{text}</span>}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                {contact.socials.map((s) => { const Icon = icons[s.icon] || Globe; return (
                  <Magnetic key={s.label}><a href={s.href} aria-label={s.label} target="_blank" rel="noreferrer" className="grid h-11 w-11 place-items-center rounded-full border border-white/25 bg-white/10 transition hover:border-gold hover:text-gold"><Icon size={18} /></a></Magnetic>
                ) })}
              </div>
            </Tilt>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="glass p-6 sm:p-8 lg:p-10">
              <AnimatePresence mode="wait">
                {sent ? (
                  <motion.div key="ok" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} role="status" className="grid min-h-[22rem] place-items-center text-center">
                    <div>
                      <CheckCircle2 size={56} className="mx-auto text-cyan" />
                      <p className="mt-4 font-display text-2xl font-bold">Message sent</p>
                      <p className="mt-2 text-white/80">Thank you. We will reply to your email address.</p>
                      <button onClick={() => setSent(false)} className="btn btn-glass mt-6">Send another message</button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form key="form" onSubmit={submit} noValidate className="space-y-5" exit={{ opacity: 0 }}>
                    <div className="grid gap-5 sm:grid-cols-2">{field('name', 'Name', { autoComplete: 'name' })}{field('email', 'Email', { type: 'email', autoComplete: 'email' })}</div>
                    {field('subject', 'Subject')}
                    {field('message', 'Message')}
                    {err.form && <p role="alert" className="text-gold">{err.form}</p>}
                    <button disabled={busy} className="btn btn-primary disabled:opacity-60"><Send size={16} /> {busy ? 'Sending…' : 'Send message'}</button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export function ElectricLogoSection() {
  return (
    <section aria-label={`${site.name} logo`} className="relative overflow-hidden border-t border-white/10 bg-[#08050b] px-5 py-8 sm:py-10">
      <div className="mx-auto flex h-48 max-w-5xl items-center justify-center sm:h-56 lg:h-64">
        <div role="img" aria-label={`${site.name} logo with electric effects`} className="h-full w-full">
          <ElectricLogo
            src={site.logo}
            color="#20E8FF"
            glowColor="#FF2BC2"
            scale={0.85}
            intensity={1.15}
            glow={1.15}
            thickness={1.8}
            strands={4}
            bend={0.45}
            crackle={1.4}
            arcs={1}
            flicker={0.55}
            fill={0.18}
            speed={2}
            interactive
          />
        </div>
      </div>
      <footer className="mx-auto mt-4 max-w-7xl border-t border-white/20 pt-6 text-left text-sm text-white/60 sm:text-right">
        © {new Date().getFullYear()} {site.name}
      </footer>
    </section>
  )
}
