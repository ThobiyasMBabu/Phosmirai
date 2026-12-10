import { useEffect, useRef } from 'react'
import { Canvas, useThree } from '@react-three/fiber'
import { Environment, Lightformer } from '@react-three/drei'
import RobotModel from './RobotModel'
import RobotLights from './RobotLights'
import { useRobotAnimator } from './useRobotAnimator'
import { ROBOT_THEME as T } from './robotTheme'

// The model spans roughly 2.25 wide x 2.85 tall (head + antenna + shoulders + chest).
// Scale it to always fit whatever box the page gives us (desktop, tablet, phone).
const FIT_W = 2.25
const FIT_H = 2.85
const CENTER_Y = 0.78

function Rig({ stateRef, state, inputRef, reducedMotion, quality }) {
  const rigRef = useRef(null)
  const lightsRef = useRef(null)
  const viewport = useThree((s) => s.viewport)
  const invalidate = useThree((s) => s.invalidate)

  useRobotAnimator({ rigRef, lightsRef, stateRef, inputRef, reducedMotion })

  // In reduced-motion we render on demand, so redraw when the pose or size changes.
  useEffect(() => {
    invalidate()
  }, [state, viewport.width, viewport.height, invalidate])

  const s = Math.min(viewport.width / FIT_W, viewport.height / FIT_H)

  return (
    <>
      <RobotLights shadows={quality.shadows} shadowSize={quality.shadowSize} />
      <group scale={s} position={[0, -CENTER_Y * s, 0]}>
        <RobotModel ref={rigRef} segments={quality.segments} />
      </group>
    </>
  )
}

export default function RobotScene({ stateRef, state, inputRef, reducedMotion, frameloop, quality, onReady }) {
  return (
    <Canvas
      frameloop={frameloop}
      dpr={quality.dpr}
      shadows={quality.shadows}
      camera={{ position: [0, 0, 7], fov: 26, near: 0.5, far: 30 }}
      gl={{ alpha: true, antialias: true, powerPreference: 'high-performance', stencil: false }}
      resize={{ scroll: false }}
      style={{ background: 'transparent' }}
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0) // fully transparent: blends into the page
        onReady?.()
      }}
    >
      {/* procedural studio reflections: no HDR download, rendered once */}
      <Environment resolution={256} frames={1}>
        <Lightformer form="rect" intensity={3.2} position={[0, 5, 3]} scale={[10, 3, 1]} color="#ffffff" />
        <Lightformer form="rect" intensity={2.4} position={[-5, 1, -1]} scale={[6, 3, 1]} color={T.turquoise} />
        <Lightformer form="rect" intensity={1.8} position={[5, 0.5, 2]} scale={[6, 3, 1]} color="#d6e8ff" />
        <Lightformer form="rect" intensity={0.6} position={[0, 0, 10]} scale={[14, 10, 1]} color="#8fb0d8" />
        <Lightformer form="ring" intensity={1.4} position={[0, 1, -6]} scale={5} color={T.cyan} />
        <Lightformer form="rect" intensity={0.7} position={[0, -4, 2]} scale={[8, 2, 1]} color={T.gold} />
      </Environment>

      <Rig
        stateRef={stateRef}
        state={state}
        inputRef={inputRef}
        reducedMotion={reducedMotion}
        quality={quality}
      />
    </Canvas>
  )
}
