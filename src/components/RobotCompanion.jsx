import { Component, lazy, Suspense, useEffect, useRef, useState } from 'react'
import { useRobotState } from './useRobotState'
import { usePrefersReducedMotion } from './usePrefersReducedMotion'

// The whole 3D stack (three, R3F, drei, model) is a separate chunk that only
// downloads once the robot is about to scroll into view.
const RobotScene = lazy(() => import('./RobotScene'))

const QUALITY = {
  high: { dpr: [1, 2], shadows: true, shadowSize: 1024, segments: 56 },
  medium: { dpr: [1, 1.5], shadows: true, shadowSize: 512, segments: 40 },
  low: { dpr: 1, shadows: false, shadowSize: 256, segments: 28 },
}

function resolveQuality(q) {
  if (q !== 'auto') return QUALITY[q] || QUALITY.high
  if (typeof window === 'undefined') return QUALITY.medium
  const small = window.matchMedia('(max-width: 768px)').matches
  const weak = (navigator.hardwareConcurrency || 8) <= 4
  return small || weak ? QUALITY.medium : QUALITY.high
}

class RobotBoundary extends Component {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  componentDidCatch(err) {
    if (import.meta.env?.DEV) console.warn('[RobotCompanion] 3D scene failed to start:', err)
  }
  render() {
    return this.state.failed ? null : this.props.children
  }
}

const clamp = (v, a, b) => Math.min(b, Math.max(a, v))

/**
 * <RobotCompanion className="absolute right-0 bottom-0 w-[320px] h-[400px]" />
 *
 * Size and position it with className/style (it has no background or panel).
 * It never captures pointer events, so buttons and links underneath keep working.
 *
 * Props
 *  state          force a state: 'idle' | 'attention' | 'greeting' | 'thinking' | 'sleeping' | 'active'
 *                 (leave undefined for automatic behaviour)
 *  onStateChange  (state) => void
 *  quality        'auto' | 'high' | 'medium' | 'low'
 *  fadeBottom     softly fades the cut-off chest into the page (default true)
 *  autoSleepAfter ms of stillness before it falls asleep (default 30000)
 *  label          accessible name; omit and the robot is treated as decorative
 */
export default function RobotCompanion({
  state: forcedState,
  onStateChange,
  quality = 'auto',
  fadeBottom = true,
  autoSleepAfter = 30000,
  label,
  className,
  style,
}) {
  const rootRef = useRef(null)
  const inputRef = useRef({ px: 0, py: 0, localX: 0, hovering: false })
  const reduced = usePrefersReducedMotion()
  const [mounted, setMounted] = useState(false) // start loading the chunk
  const [visible, setVisible] = useState(false) // on screen -> render frames
  const [ready, setReady] = useState(false)
  const [q] = useState(() => resolveQuality(quality))

  const robot = useRobotState({ state: forcedState, onChange: onStateChange, sleepAfter: autoSleepAfter })
  const { pointerMoved, pointerLeft, greet, greetOnce } = robot

  // lazy-load when near the viewport, pause rendering when off-screen
  useEffect(() => {
    const el = rootRef.current
    if (!el || !('IntersectionObserver' in window)) {
      setMounted(true)
      setVisible(true)
      return undefined
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting)
        if (entry.isIntersecting) setMounted(true)
      },
      { rootMargin: '200px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  // say hello the first time it is actually on screen
  useEffect(() => {
    if (ready && visible) greetOnce()
  }, [ready, visible, greetOnce])

  // cursor tracking: passive window listeners, so nothing underneath is blocked
  useEffect(() => {
    const el = rootRef.current
    if (!el || reduced) return undefined
    let rect = null
    let dirty = true
    const markDirty = () => {
      dirty = true
    }
    const measure = () => {
      if (dirty || !rect) {
        rect = el.getBoundingClientRect()
        dirty = false
      }
      return rect
    }
    const read = (e) => {
      const r = measure()
      const cx = r.left + r.width / 2
      const cy = r.top + r.height * 0.3 // roughly where the head sits
      const inp = inputRef.current
      inp.px = clamp((e.clientX - cx) / (window.innerWidth * 0.45), -1, 1)
      inp.py = clamp((e.clientY - cy) / (window.innerHeight * 0.45), -1, 1)
      inp.localX = clamp((e.clientX - cx) / (r.width / 2), -1, 1)
      inp.hovering = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom
      return inp.hovering
    }
    const onMove = (e) => pointerMoved(read(e))
    const onDown = (e) => {
      if (read(e)) greet() // tap / click on the robot = wave hello
    }
    const onLeave = () => {
      const inp = inputRef.current
      inp.hovering = false
      inp.px = 0
      inp.py = 0
      pointerLeft()
    }

    const ro = 'ResizeObserver' in window ? new ResizeObserver(markDirty) : null
    ro?.observe(el)
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerdown', onDown, { passive: true })
    window.addEventListener('scroll', markDirty, { passive: true, capture: true })
    window.addEventListener('resize', markDirty, { passive: true })
    document.documentElement.addEventListener('mouseleave', onLeave)
    return () => {
      ro?.disconnect()
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('scroll', markDirty, { capture: true })
      window.removeEventListener('resize', markDirty)
      document.documentElement.removeEventListener('mouseleave', onLeave)
    }
  }, [reduced, pointerMoved, pointerLeft, greet])

  const mask = fadeBottom ? 'linear-gradient(to bottom, #000 0%, #000 84%, transparent 100%)' : undefined
  const frameloop = reduced ? 'demand' : visible ? 'always' : 'never'

  return (
    <div
      ref={rootRef}
      className={className}
      data-robot-state={robot.state}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      style={{
        aspectRatio: '4 / 5', // only used if className gives no height
        pointerEvents: 'none',
        userSelect: 'none',
        background: 'transparent',
        WebkitMaskImage: mask,
        maskImage: mask,
        ...style,
      }}
    >
      {mounted && (
        <RobotBoundary>
          <Suspense fallback={null}>
            <RobotScene
              stateRef={robot.stateRef}
              state={robot.state}
              inputRef={inputRef}
              reducedMotion={reduced}
              frameloop={frameloop}
              quality={q}
              onReady={() => setReady(true)}
            />
          </Suspense>
        </RobotBoundary>
      )}
    </div>
  )
}

export { ROBOT_STATES } from './robotStates'
