import { forwardRef, useImperativeHandle, useRef } from 'react'
import { ROBOT_THEME as T } from './robotTheme'

// Base intensities. The animator multiplies these by the state's `light` value
// (that is how "Sleeping" dims the room).
export const LIGHT_BASE = { amb: 0.25, key: 2.4, rim: 28, fill: 10 }

const RobotLights = forwardRef(function RobotLights({ shadows = true, shadowSize = 1024 }, ref) {
  const amb = useRef()
  const key = useRef()
  const rim = useRef()
  const fill = useRef()
  useImperativeHandle(ref, () => ({ amb, key, rim, fill }), [])

  return (
    <>
      <ambientLight ref={amb} intensity={LIGHT_BASE.amb} color={T.ambient} />

      {/* key light: soft self-shadowing (head onto neck/chest) */}
      <directionalLight
        ref={key}
        position={[2.6, 3.6, 3.4]}
        intensity={LIGHT_BASE.key}
        castShadow={shadows}
        shadow-mapSize={[shadowSize, shadowSize]}
        shadow-bias={-0.0004}
        shadow-normalBias={0.025}
      >
        <orthographicCamera attach="shadow-camera" args={[-2.8, 2.8, 2.8, -2.8, 0.5, 14]} />
      </directionalLight>

      {/* brand-coloured rim + fill */}
      <pointLight ref={rim} position={[-2.8, 1.6, -2.2]} intensity={LIGHT_BASE.rim} color={T.cyan} />
      <pointLight ref={fill} position={[2.6, 0.4, 2.4]} intensity={LIGHT_BASE.fill} color={T.turquoise} />
    </>
  )
})

export default RobotLights
