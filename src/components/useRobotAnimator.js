import { useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Color, MathUtils as M } from 'three'
import { STATE_CONFIG, PARAM_KEYS, easeInOutSine } from './robotStates'
import { LIGHT_BASE } from './RobotLights'
import { ROBOT_THEME as T } from './robotTheme'

const TAU = Math.PI * 2
const HALF = Math.PI / 2
const clamp = M.clamp
const COLOR = {
  dim: new Color(T.ledDim),
  turquoise: new Color(T.turquoise),
  cyan: new Color(T.cyan),
  white: new Color(T.white),
}

const createRuntime = () => ({
  ready: false,
  state: null,
  stateAt: 0,
  cur: { ...STATE_CONFIG.idle }, // current eased parameters
  look: { x: 0, y: 0 },
  hover: 0,
  localX: 0,
  think: 0,
  phase: 0, // float phase (accumulated so speed changes never jump)
  blinkAt: 1.6,
  blinkStart: -1,
  doubleNext: false,
})

// Natural blink: quick ease-in close, slightly slower ease-out open, occasional double blink.
function blink(r, t, allowed) {
  if (!allowed) {
    r.blinkStart = -1
    return 0
  }
  if (r.blinkStart < 0) {
    if (t < r.blinkAt) return 0
    r.blinkStart = t
  }
  const p = (t - r.blinkStart) / 0.18
  if (p >= 1) {
    r.blinkStart = -1
    if (r.doubleNext) {
      r.blinkAt = t + 0.1
      r.doubleNext = false
    } else {
      r.blinkAt = t + 2.4 + Math.random() * 3.6
      r.doubleNext = Math.random() < 0.18
    }
    return 0
  }
  return p < 0.4 ? easeInOutSine(p / 0.4) : 1 - easeInOutSine((p - 0.4) / 0.6)
}

function placeEye(eye, halo, x, y, sx, sy) {
  eye.position.x = x
  eye.position.y = y
  eye.scale.set(sx, sy, 1)
  halo.position.x = x
  halo.position.y = y
}

const setIntensity = (ref, v) => {
  if (ref?.current) ref.current.intensity = v
}

/**
 * Drives the rig every frame.
 *  - stateRef.current : 'idle' | 'attention' | 'greeting' | 'thinking' | 'sleeping' | 'active'
 *  - inputRef.current : { px, py, localX, hovering }  (cursor, normalised to -1..1)
 *  - reducedMotion    : snap to poses, no idle motion, no cursor tracking
 */
export function useRobotAnimator({ rigRef, lightsRef, stateRef, inputRef, reducedMotion = false }) {
  const scene = useThree((s) => s.scene)
  const rt = useRef(null)
  if (rt.current === null) rt.current = createRuntime()

  useFrame(({ clock }, rawDt) => {
    const rig = rigRef.current
    if (!rig || !rig.head) return
    const r = rt.current
    const input = inputRef.current
    const t = clock.elapsedTime
    const dt = Math.min(rawDt, 0.05)
    const m = reducedMotion ? 0 : 1

    if (!r.ready) {
      rig.head.rotation.order = 'YXZ'
      rig.neck.rotation.order = 'YXZ'
      rig.shoulderL.userData.y = rig.shoulderL.position.y
      rig.shoulderR.userData.y = rig.shoulderR.position.y
      r.ready = true
    }

    // ── state change bookkeeping ─────────────────────────────────────────
    const name = stateRef.current in STATE_CONFIG ? stateRef.current : 'idle'
    if (name !== r.state) {
      r.state = name
      r.stateAt = t
    }
    const cfg = STATE_CONFIG[name]
    const st = t - r.stateAt
    const awake = name === 'idle' || name === 'attention' || name === 'active'

    // ── ease every parameter toward the state's targets ─────────────────
    const c = r.cur
    for (const k of PARAM_KEYS) c[k] = reducedMotion ? cfg[k] : M.damp(c[k], cfg[k], cfg.response, dt)

    // cursor + hover, smoothed
    r.look.x = M.damp(r.look.x, reducedMotion ? 0 : input.px, 5, dt)
    r.look.y = M.damp(r.look.y, reducedMotion ? 0 : input.py, 5, dt)
    r.hover = M.damp(r.hover, !reducedMotion && awake && input.hovering ? 1 : 0, 6, dt)
    r.localX = M.damp(r.localX, input.localX, 6, dt)
    r.think = M.damp(r.think, name === 'thinking' ? m : 0, 3, dt)
    r.phase += dt * c.floatSpeed

    // timelines: greeting is a one-shot 2.4s sequence with a sine envelope
    const g = name === 'greeting' ? clamp(st / 2.4, 0, 1) : 0
    const env = Math.sin(Math.PI * g) * m
    const greetPulse = (0.5 + 0.5 * Math.sin(g * TAU * 2 - HALF)) * env // eye-light pulses
    const thinkPulse = (0.5 + 0.5 * Math.sin(t * 2.4)) * r.think

    // ── head / neck / torso ──────────────────────────────────────────────
    const idleYaw = (Math.sin(t * 0.33) * 0.38 + Math.sin(t * 0.11 + 1.3) * 0.12) * c.idleLook * m
    const idlePitch = Math.sin(t * 0.27 + 0.5) * 0.05 * c.idleLook * m
    const yaw =
      r.look.x * 0.7 * c.follow + idleYaw + Math.sin(g * TAU) * env * 0.12 + Math.sin(t * 0.8) * 0.06 * r.think
    const pitch =
      r.look.y * 0.38 * c.follow + idlePitch + c.pitch + Math.sin(g * TAU * 1.5) * env * 0.16
    const hoverRoll = -r.hover * 0.2 * Math.tanh(r.localX * 3) // curious tilt toward the cursor
    const roll = c.roll + hoverRoll + Math.sin(t * 0.5) * 0.015 * c.sway * m

    rig.torso.rotation.set(c.lean * 0.05, yaw * 0.16, -r.look.x * 0.025 * c.follow + Math.sin(t * 0.7) * 0.01 * c.sway * m)
    rig.torso.scale.y = 1 + Math.sin(t * 1.5) * 0.006 * c.breath * m
    rig.neck.rotation.set(pitch * 0.3, yaw * 0.3, roll * 0.25)
    rig.head.rotation.set(pitch * 0.7, yaw * 0.54, roll * 0.75)

    // floating + shoulders
    rig.float.position.y = Math.sin(r.phase * 1.05) * 0.045 * c.floatAmp * m
    rig.float.rotation.z = Math.sin(r.phase * 0.6 + 1) * 0.012 * c.floatAmp * m
    const shrug = c.shrug * 0.035
    const sy = rig.shoulderL.userData.y
    rig.shoulderL.position.y = sy + Math.sin(t * 1.3) * 0.01 * c.sway * m + shrug
    rig.shoulderR.position.y = sy + Math.sin(t * 1.3 + 1.7) * 0.01 * c.sway * m + shrug
    rig.shoulderL.rotation.z = Math.sin(t * 1.1) * 0.02 * c.sway * m
    rig.shoulderR.rotation.z = -Math.sin(t * 1.1 + 1.2) * 0.02 * c.sway * m

    // ── eyes: blink, gaze (eyes lead the head), glow ────────────────────
    const closed = blink(r, t, !reducedMotion && c.eyeOpen > 0.5)
    const open = clamp(c.eyeOpen * (1 - 0.96 * closed), 0.035, 1.2)
    const wide = c.eyeWide * (1 + (1 - Math.min(open, 1)) * 0.1)
    const gx = (r.look.x * 0.7 * c.follow + c.gazeX * 0.8) * 0.05
    const gy = (-r.look.y * 0.5 * c.follow + c.gazeY) * 0.04
    placeEye(rig.eyeL, rig.haloL, gx, gy, wide, open)
    placeEye(rig.eyeR, rig.haloR, gx, gy, wide, open)

    const glow = clamp(c.glow + greetPulse * 0.35 + thinkPulse * 0.18, 0, 1.2)
    const g1 = Math.min(glow, 1)
    const { mats } = rig
    mats.eyeOuter.color.copy(COLOR.dim).lerp(COLOR.cyan, g1)
    mats.eyeInner.color.copy(COLOR.turquoise).lerp(COLOR.white, g1)
    mats.mouth.color.copy(COLOR.dim).lerp(COLOR.turquoise, g1)
    mats.led.color.copy(COLOR.dim).lerp(COLOR.turquoise, 0.25 + 0.75 * g1)
    mats.halo.opacity = glow * 0.5
    const hs = 1 + greetPulse * 0.35 + thinkPulse * 0.15 + glow * 0.1
    rig.haloL.scale.setScalar(hs)
    rig.haloR.scale.setScalar(hs)

    const s = clamp(c.smile, 0.3, 1.6)
    rig.mouth.scale.set(s, s, 1)

    const core = clamp(c.core * (0.85 + 0.15 * Math.sin(t * 1.6) * m), 0, 1)
    mats.core.color.copy(COLOR.dim).lerp(COLOR.cyan, core)

    const ant = clamp(c.antenna + thinkPulse * 0.4 + greetPulse * 0.3, 0, 1)
    mats.antenna.color.copy(COLOR.dim).lerp(COLOR.cyan, ant)
    rig.antennaBulb.scale.setScalar(1 + ant * 0.15 + thinkPulse * 0.2)

    // ── lighting: Sleeping dims the whole scene ──────────────────────────
    const L = lightsRef.current
    if (L) {
      setIntensity(L.amb, LIGHT_BASE.amb * c.light)
      setIntensity(L.key, LIGHT_BASE.key * c.light)
      setIntensity(L.rim, LIGHT_BASE.rim * c.light)
      setIntensity(L.fill, LIGHT_BASE.fill * c.light)
    }
    if ('environmentIntensity' in scene) scene.environmentIntensity = c.light
  })
}

