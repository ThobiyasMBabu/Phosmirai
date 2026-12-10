import { forwardRef, createRef, useEffect, useImperativeHandle, useMemo } from 'react'
import {
  AdditiveBlending,
  CanvasTexture,
  CircleGeometry,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  PlaneGeometry,
  Shape,
  ShapeGeometry,
  SRGBColorSpace,
} from 'three'
import { ROBOT_THEME as T } from './robotTheme'

/**
 * Pure model: geometry + materials. No animation logic lives here.
 * It exposes a "rig" (via ref) that useRobotAnimator drives:
 *   float, torso, neck, head, shoulderL/R, eyeL/R, haloL/R, mouth, antennaBulb, mats
 */

const R = 0.62 // head radius
const CAP = 0.85 // helmet cap opening (radians from the top)
const EYE_YAW = 0.34
const SMILE_ARC = Math.PI * 0.62
const HALF_PI = Math.PI / 2

const RIG_KEYS = [
  'float', 'torso', 'neck', 'head', 'shoulderL', 'shoulderR',
  'eyeL', 'eyeR', 'haloL', 'haloR', 'mouth', 'antennaBulb',
]

function pill(w, h) {
  const r = Math.min(w, h) / 2
  const x = -w / 2
  const y = -h / 2
  const s = new Shape()
  s.moveTo(x + r, y)
  s.lineTo(x + w - r, y)
  s.absarc(x + w - r, y + r, r, -HALF_PI, 0, false)
  s.lineTo(x + w, y + h - r)
  s.absarc(x + w - r, y + h - r, r, 0, HALF_PI, false)
  s.lineTo(x + r, y + h)
  s.absarc(x + r, y + h - r, r, HALF_PI, Math.PI, false)
  s.lineTo(x, y + r)
  s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5, false)
  return s
}

function glowTexture() {
  const size = 128
  const c = document.createElement('canvas')
  c.width = c.height = size
  const g = c.getContext('2d')
  const grad = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
  grad.addColorStop(0, 'rgba(255,255,255,1)')
  grad.addColorStop(0.35, 'rgba(255,255,255,0.35)')
  grad.addColorStop(1, 'rgba(255,255,255,0)')
  g.fillStyle = grad
  g.fillRect(0, 0, size, size)
  const t = new CanvasTexture(c)
  t.colorSpace = SRGBColorSpace
  return t
}

function makeMaterials() {
  const unlit = (color) => new MeshBasicMaterial({ color, toneMapped: false })
  return {
    shell: new MeshPhysicalMaterial({ color: T.shell, metalness: 0.35, roughness: 0.28, clearcoat: 1, clearcoatRoughness: 0.06 }),
    navy: new MeshPhysicalMaterial({ color: T.navy, metalness: 0.9, roughness: 0.3, clearcoat: 0.5, clearcoatRoughness: 0.2 }),
    graphite: new MeshPhysicalMaterial({ color: T.graphite, metalness: 0.95, roughness: 0.38 }),
    visor: new MeshPhysicalMaterial({ color: T.visor, metalness: 0.3, roughness: 0.05, clearcoat: 1, clearcoatRoughness: 0.03 }),
    // reflection-only sheen over the face glass (additive, so it never veils the eyes)
    gloss: new MeshPhysicalMaterial({
      color: '#ffffff', metalness: 1, roughness: 0.03, transparent: true, opacity: 0.4,
      blending: AdditiveBlending, depthWrite: false,
    }),
    gold: new MeshPhysicalMaterial({ color: T.gold, metalness: 1, roughness: 0.28 }),
    glass: new MeshPhysicalMaterial({
      color: T.glass, transparent: true, opacity: 0.42, metalness: 0, roughness: 0.03,
      clearcoat: 1, depthWrite: false,
    }),
    led: unlit(T.turquoise),
    eyeOuter: unlit(T.cyan),
    eyeInner: unlit(T.white),
    spark: unlit('#ffffff'),
    mouth: unlit(T.turquoise),
    antenna: unlit(T.cyan),
    core: unlit(T.cyan),
    halo: new MeshBasicMaterial({
      map: glowTexture(), color: T.cyan, transparent: true, opacity: 0.5,
      blending: AdditiveBlending, depthWrite: false, toneMapped: false,
    }),
  }
}

function makeGeometry() {
  return {
    eye: new ShapeGeometry(pill(0.15, 0.21), 24),
    eyeInner: new ShapeGeometry(pill(0.085, 0.135), 24),
    spark: new CircleGeometry(0.0175, 16),
    halo: new PlaneGeometry(0.62, 0.62),
  }
}

const RobotModel = forwardRef(function RobotModel({ segments = 48 }, ref) {
  const seg = segments
  const nodes = useMemo(() => Object.fromEntries(RIG_KEYS.map((k) => [k, createRef()])), [])
  const mats = useMemo(makeMaterials, [])
  const geo = useMemo(makeGeometry, [])

  useImperativeHandle(
    ref,
    () => {
      const api = { mats }
      RIG_KEYS.forEach((k) => Object.defineProperty(api, k, { get: () => nodes[k].current, enumerable: true }))
      return api
    },
    [nodes, mats],
  )

  useEffect(
    () => () => {
      Object.values(mats).forEach((m) => {
        m.map?.dispose()
        m.dispose()
      })
      Object.values(geo).forEach((g) => g.dispose())
    },
    [mats, geo],
  )

  const capR = R + 0.014

  return (
    <group ref={nodes.float}>
      <group ref={nodes.torso}>
        {/* ── upper chest + body (fades out via the container mask) ── */}
        <mesh material={mats.shell} scale={[0.84, 0.55, 0.5]} castShadow receiveShadow>
          <sphereGeometry args={[1, seg, Math.round(seg * 0.7)]} />
        </mesh>
        <mesh material={mats.shell} position={[0, -0.7, 0]} scale={[0.76, 0.85, 0.47]} castShadow receiveShadow>
          <sphereGeometry args={[1, seg, Math.round(seg * 0.7)]} />
        </mesh>

        {/* chest badge + core */}
        <group position={[0, 0.06, 0.497]}>
          <mesh material={mats.visor} rotation-x={HALF_PI}>
            <cylinderGeometry args={[0.175, 0.175, 0.03, 48]} />
          </mesh>
          <mesh material={mats.core} position={[0, 0, 0.017]}>
            <circleGeometry args={[0.075, 32]} />
          </mesh>
          <mesh material={mats.gold} position={[0, 0, 0.016]}>
            <torusGeometry args={[0.108, 0.006, 12, 64]} />
          </mesh>
          <mesh material={mats.led} position={[0, 0, 0.016]}>
            <torusGeometry args={[0.145, 0.004, 8, 64]} />
          </mesh>
        </group>

        {/* ── shoulders ── */}
        {[-1, 1].map((side) => (
          <group key={side} ref={side < 0 ? nodes.shoulderL : nodes.shoulderR} position={[side * 0.84, 0.2, 0]}>
            <mesh material={mats.shell} castShadow receiveShadow>
              <sphereGeometry args={[0.27, seg, Math.round(seg * 0.7)]} />
            </mesh>
            <mesh material={mats.led} position={[side * 0.19, 0, 0]} rotation-y={HALF_PI}>
              <torusGeometry args={[0.19, 0.008, 8, 48]} />
            </mesh>
            <mesh material={mats.navy} position={[side * 0.04, -0.45, 0]} rotation-z={side * 0.05} castShadow>
              <cylinderGeometry args={[0.14, 0.12, 0.7, 32]} />
            </mesh>
          </group>
        ))}

        {/* ── neck ── */}
        <group ref={nodes.neck} position={[0, 0.5, 0]}>
          <mesh material={mats.graphite} position={[0, 0.11, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.14, 0.16, 0.26, 32]} />
          </mesh>
          {[0.04, 0.11, 0.18].map((y) => (
            <mesh key={y} material={mats.navy} position={[0, y, 0]} rotation-x={HALF_PI}>
              <torusGeometry args={[0.15, 0.017, 12, 40]} />
            </mesh>
          ))}
          <mesh material={mats.gold} rotation-x={HALF_PI}>
            <torusGeometry args={[0.2, 0.011, 10, 48]} />
          </mesh>

          {/* ── head ── */}
          <group ref={nodes.head} position={[0, 0.22, 0]}>
            <group position={[0, 0.6, 0]}>
              {/* smooth pearl shell */}
              <mesh material={mats.shell} castShadow receiveShadow>
                <sphereGeometry args={[R, seg, Math.round(seg * 0.75)]} />
              </mesh>

              {/* helmet cap + glowing seam */}
              <mesh material={mats.navy} castShadow>
                <sphereGeometry args={[capR, seg, seg, 0, Math.PI * 2, 0, CAP]} />
              </mesh>
              <mesh material={mats.led} position={[0, capR * Math.cos(CAP), 0]} rotation-x={HALF_PI}>
                <torusGeometry args={[capR * Math.sin(CAP), 0.006, 8, 96]} />
              </mesh>

              {/* face: frame, dark glass, reflection sheen */}
              <mesh material={mats.navy}>
                <sphereGeometry args={[R + 0.007, seg, seg, HALF_PI - 1.06, 2.12, 0.93, 1.24]} />
              </mesh>
              <mesh material={mats.visor} receiveShadow>
                <sphereGeometry args={[capR, seg, seg, HALF_PI - 0.98, 1.96, 1.0, 1.1]} />
              </mesh>
              <mesh material={mats.gloss} renderOrder={4}>
                <sphereGeometry args={[R + 0.03, seg, seg, HALF_PI - 0.98, 1.96, 1.0, 1.1]} />
              </mesh>

              {/* eyes (LED pills) + soft halos */}
              {[-1, 1].map((side) => (
                <group key={side} rotation={[0.03, side * EYE_YAW, 0]}>
                  <group ref={side < 0 ? nodes.eyeL : nodes.eyeR} position={[0, 0, R + 0.019]}>
                    <mesh material={mats.eyeOuter} geometry={geo.eye} />
                    <mesh material={mats.eyeInner} geometry={geo.eyeInner} position={[0, 0, 0.001]} />
                    <mesh material={mats.spark} geometry={geo.spark} position={[-0.028, 0.05, 0.002]} />
                  </group>
                  <mesh
                    ref={side < 0 ? nodes.haloL : nodes.haloR}
                    material={mats.halo}
                    geometry={geo.halo}
                    position={[0, 0, R + 0.016]}
                    renderOrder={2}
                  />
                </group>
              ))}

              {/* gentle smile */}
              <group rotation={[0.36, 0, 0]}>
                <group ref={nodes.mouth} position={[0, 0, R + 0.019]}>
                  <mesh material={mats.mouth} position={[0, 0.05, 0]} rotation-z={Math.PI * 1.5 - SMILE_ARC / 2}>
                    <torusGeometry args={[0.065, 0.007, 8, 32, SMILE_ARC]} />
                  </mesh>
                </group>
              </group>

              {/* ear pods: navy ring, translucent glass cap, LED core */}
              {[-1, 1].map((side) => (
                <group key={side} position={[side * 0.625, -0.03, 0]} rotation-z={HALF_PI}>
                  <mesh material={mats.navy} castShadow>
                    <cylinderGeometry args={[0.15, 0.15, 0.1, 40]} />
                  </mesh>
                  <mesh material={mats.led} position={[0, -side * 0.04, 0]}>
                    <cylinderGeometry args={[0.07, 0.07, 0.02, 32]} />
                  </mesh>
                  <mesh material={mats.glass} position={[0, -side * 0.052, 0]}>
                    <cylinderGeometry args={[0.105, 0.105, 0.03, 32]} />
                  </mesh>
                  <mesh material={mats.gold} position={[0, -side * 0.05, 0]} rotation-x={HALF_PI}>
                    <torusGeometry args={[0.122, 0.005, 8, 48]} />
                  </mesh>
                </group>
              ))}

              {/* antenna */}
              <group position={[0, capR, 0]}>
                <mesh material={mats.gold} position={[0, 0.005, 0]}>
                  <cylinderGeometry args={[0.04, 0.05, 0.016, 24]} />
                </mesh>
                <mesh material={mats.graphite} position={[0, 0.07, 0]}>
                  <cylinderGeometry args={[0.01, 0.012, 0.12, 12]} />
                </mesh>
                <mesh material={mats.glass} position={[0, 0.155, 0]}>
                  <sphereGeometry args={[0.04, 24, 16]} />
                </mesh>
                <mesh ref={nodes.antennaBulb} material={mats.antenna} position={[0, 0.155, 0]}>
                  <sphereGeometry args={[0.022, 16, 12]} />
                </mesh>
              </group>
            </group>
          </group>
        </group>
      </group>
    </group>
  )
})

export default RobotModel
