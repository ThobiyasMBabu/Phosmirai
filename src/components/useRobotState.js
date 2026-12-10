import { useCallback, useEffect, useMemo, useRef, useState } from 'react'

const GREETING_MS = 2400
const WAKE_MS = 1800

/**
 * Decides *which* state the robot is in. It knows nothing about 3D.
 *
 * - Pass `state` to force a state (e.g. 'thinking' while a request is running).
 *   Pass undefined/null to let the robot manage itself.
 * - Automatic behaviour: greeting on first appearance or tap, attention when the
 *   cursor moves, active while hovered, idle after `idleAfter` ms of stillness,
 *   sleeping after `sleepAfter` ms; any cursor movement wakes it up.
 */
export function useRobotState({ state: forced, idleAfter = 3500, sleepAfter = 30000, onChange } = {}) {
  const [auto, setAuto] = useState('idle')
  const autoRef = useRef('idle')
  const lastActivity = useRef(0)
  const wakeUntil = useRef(0)
  const hovering = useRef(false)
  const greeted = useRef(false)
  const timers = useRef([])
  const onChangeRef = useRef(onChange)
  onChangeRef.current = onChange

  const state = forced || auto
  const stateRef = useRef(state)
  stateRef.current = state

  useEffect(() => {
    onChangeRef.current?.(state)
  }, [state])

  const go = useCallback((next) => {
    if (autoRef.current !== next) {
      autoRef.current = next
      setAuto(next)
    }
  }, [])

  const later = useCallback((fn, ms) => {
    timers.current.push(setTimeout(fn, ms))
  }, [])

  const settle = useCallback(() => go(hovering.current ? 'active' : 'attention'), [go])

  const greet = useCallback(() => {
    lastActivity.current = performance.now()
    go('greeting')
    later(() => {
      if (autoRef.current === 'greeting') settle()
    }, GREETING_MS)
  }, [go, later, settle])

  const greetOnce = useCallback(() => {
    if (greeted.current) return
    greeted.current = true
    later(greet, 350)
  }, [greet, later])

  const pointerMoved = useCallback(
    (inside) => {
      const now = performance.now()
      hovering.current = inside
      lastActivity.current = now
      const s = autoRef.current
      if (s === 'sleeping') {
        wakeUntil.current = now + WAKE_MS
        go('active')
        later(() => {
          if (autoRef.current === 'active') settle()
        }, WAKE_MS)
      } else if (s === 'idle') {
        go(inside ? 'active' : 'attention')
      } else if (s === 'attention' && inside) {
        go('active')
      } else if (s === 'active' && !inside && now > wakeUntil.current) {
        go('attention')
      }
    },
    [go, later, settle],
  )

  const pointerLeft = useCallback(() => {
    hovering.current = false
  }, [])

  // stillness -> idle -> sleeping
  useEffect(() => {
    lastActivity.current = performance.now()
    const id = setInterval(() => {
      const quiet = performance.now() - lastActivity.current
      const s = autoRef.current
      if ((s === 'attention' || s === 'active') && quiet > idleAfter) go('idle')
      else if (s === 'idle' && quiet > sleepAfter) go('sleeping')
    }, 500)
    return () => clearInterval(id)
  }, [go, idleAfter, sleepAfter])

  useEffect(
    () => () => {
      timers.current.forEach(clearTimeout)
      timers.current = []
    },
    [],
  )

  return useMemo(
    () => ({ state, stateRef, pointerMoved, pointerLeft, greet, greetOnce }),
    [state, pointerMoved, pointerLeft, greet, greetOnce],
  )
}
