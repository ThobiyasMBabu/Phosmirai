import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import './Phoenix3D.css'

const COLORS = ['#20E8FF', '#FF2BC2', '#F6B94A', '#8C6BFF', '#4FA8FF']
const UP = new THREE.Vector3(0, 1, 0)

function createFeatherGeometry() {
  const geometry = new THREE.BufferGeometry()
  const positions = []
  const indices = []
  const rings = 14
  const sides = 7

  for (let ring = 0; ring <= rings; ring++) {
    const t = ring / rings
    const width = 0.012 + 0.19 * Math.pow(Math.sin(Math.PI * t), 0.8)
    for (let side = 0; side < sides; side++) {
      const angle = (side / sides) * Math.PI * 2
      positions.push(Math.cos(angle) * width, t, Math.sin(angle) * width * 0.24)
    }
  }

  for (let ring = 0; ring < rings; ring++) {
    for (let side = 0; side < sides; side++) {
      const a = ring * sides + side
      const b = ring * sides + ((side + 1) % sides)
      const c = (ring + 1) * sides + side
      const d = (ring + 1) * sides + ((side + 1) % sides)
      indices.push(a, c, b, b, c, d)
    }
  }

  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
  geometry.setIndex(indices)
  geometry.computeVertexNormals()
  return geometry
}

function addFeather(group, geometry, materials, shafts, start, end, colorIndex, width = 1) {
  const direction = end.clone().sub(start)
  const length = direction.length()
  if (length < 0.05) return
  direction.normalize()

  const feather = new THREE.Mesh(geometry, materials[colorIndex % materials.length])
  feather.position.copy(start)
  feather.quaternion.setFromUnitVectors(UP, direction)
  feather.scale.set(width, length, width)
  group.add(feather)

  const shaft = new THREE.Mesh(
    shafts[colorIndex % shafts.length].geometry,
    shafts[colorIndex % shafts.length].material
  )
  shaft.position.copy(start).addScaledVector(direction, length * 0.5)
  shaft.quaternion.setFromUnitVectors(UP, direction)
  shaft.scale.y = length
  group.add(shaft)
}

function addTube(group, points, material, radius = 0.018) {
  const curve = new THREE.CatmullRomCurve3(points)
  const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 32, radius, 6, false), material)
  group.add(tube)
  return tube
}

function createPhoenix(scene) {
  const root = new THREE.Group()
  const geometry = createFeatherGeometry()
  const featherMaterials = COLORS.map(color => new THREE.MeshStandardMaterial({
    color,
    emissive: color,
    emissiveIntensity: 0.6,
    metalness: 0.35,
    roughness: 0.28,
    side: THREE.DoubleSide
  }))
  const shaftMaterials = COLORS.map(color => new THREE.MeshBasicMaterial({
    color,
    transparent: true,
    opacity: 0.82,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  }))
  const shaftGeometry = new THREE.CylinderGeometry(0.003, 0.009, 1, 5)
  const shafts = shaftMaterials.map(material => ({ geometry: shaftGeometry, material }))
  const frameMaterial = new THREE.MeshBasicMaterial({
    color: COLORS[0],
    transparent: true,
    opacity: 0.88,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  })

  scene.add(root)
  root.position.y = 0.1

  const wings = []
  for (const sign of [-1, 1]) {
    const wing = new THREE.Group()
    wing.position.set(sign * 0.17, 0.34, 0)
    wing.scale.x = sign
    wing.rotation.y = sign * 0.18
    root.add(wing)
    wings.push(wing)

    addTube(wing, [
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0.62, 0.18, 0.04),
      new THREE.Vector3(1.32, 0.3, 0.06),
      new THREE.Vector3(2.12, 0.44, 0.08)
    ], frameMaterial, 0.027)

    const primaryCount = 19
    for (let i = 0; i < primaryCount; i++) {
      const t = i / (primaryCount - 1)
      const angle = THREE.MathUtils.lerp(-0.45, 0.86, t)
      const length = 1.8 + 0.65 * Math.sin(t * Math.PI) + 0.2 * t
      const start = new THREE.Vector3(0.015, 0.015, 0.015)
      const end = new THREE.Vector3(
        Math.cos(angle) * length,
        Math.sin(angle) * length,
        0.08 + Math.sin(t * Math.PI) * 0.22 + t * 0.1
      )
      addFeather(wing, geometry, featherMaterials, shafts, start, end, i + (sign > 0 ? 0 : 2), 0.72)
    }

    for (let i = 0; i < 14; i++) {
      const t = i / 13
      const start = new THREE.Vector3(0.22 + t * 1.45, 0.12 + t * 0.29, 0.08 + t * 0.1)
      const end = new THREE.Vector3(
        start.x + 0.68 - t * 0.18,
        start.y - 0.58 - (1 - t) * 0.12,
        0.14 + t * 0.1
      )
      addFeather(wing, geometry, featherMaterials, shafts, start, end, i + 1, 0.65)
    }

    for (let i = 0; i < 8; i++) {
      const t = i / 7
      const start = new THREE.Vector3(0.18 + t * 1.5, 0.14 + t * 0.31, 0.11 + t * 0.08)
      const end = new THREE.Vector3(start.x + 0.88, start.y + 0.32 - t * 0.12, 0.18)
      addFeather(wing, geometry, featherMaterials, shafts, start, end, i + 3, 0.5)
    }
  }

  const darkMetal = new THREE.MeshStandardMaterial({
    color: '#101a32',
    emissive: '#063649',
    emissiveIntensity: 0.9,
    metalness: 0.72,
    roughness: 0.3
  })
  const body = new THREE.Mesh(new THREE.SphereGeometry(0.32, 28, 20), darkMetal)
  body.position.set(0, -0.08, 0.05)
  body.scale.set(0.68, 1.65, 0.65)
  root.add(body)

  const neckMaterial = new THREE.MeshStandardMaterial({
    color: '#1b284b',
    emissive: '#20E8FF',
    emissiveIntensity: 0.7,
    metalness: 0.6,
    roughness: 0.25
  })
  addTube(root, [
    new THREE.Vector3(0, 0.22, 0.02),
    new THREE.Vector3(0, 0.48, 0.05),
    new THREE.Vector3(0, 0.72, 0.08)
  ], neckMaterial, 0.11)

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.17, 20, 16), featherMaterials[0])
  head.position.set(0, 0.76, 0.08)
  root.add(head)

  const eyeMaterial = new THREE.MeshBasicMaterial({
    color: '#F6F8FF',
    blending: THREE.AdditiveBlending
  })
  const eyeGeometry = new THREE.SphereGeometry(0.025, 10, 8)
  for (const side of [-1, 1]) {
    const eye = new THREE.Mesh(eyeGeometry, eyeMaterial)
    eye.position.set(side * 0.075, 0.78, 0.22)
    root.add(eye)
  }

  const beak = new THREE.Mesh(
    new THREE.ConeGeometry(0.075, 0.19, 5),
    featherMaterials[2]
  )
  beak.rotation.x = Math.PI / 2
  beak.position.set(0, 0.66, 0.22)
  root.add(beak)

  for (let i = -1; i <= 1; i++) {
    const start = new THREE.Vector3(0, 0.86, 0.03)
    const end = new THREE.Vector3(i * 0.22, 1.6 + (1 - Math.abs(i)) * 0.16, 0.02)
    addFeather(root, geometry, featherMaterials, shafts, start, end, i + 3, 0.58)
  }

  const tailCount = 9
  for (let i = 0; i < tailCount; i++) {
    const t = i / (tailCount - 1)
    const spread = (t - 0.5) * 1.15
    const start = new THREE.Vector3(0, -0.48, 0.02)
    const end = new THREE.Vector3(spread, -2.62 + Math.abs(t - 0.5) * 0.6, 0.04)
    addFeather(root, geometry, featherMaterials, shafts, start, end, i + 1, 0.72)
    addTube(root, [
      start.clone(),
      new THREE.Vector3(spread * 0.35, -1.15, 0.08),
      new THREE.Vector3(spread * 0.72, -1.95, 0.1),
      end.clone()
    ], frameMaterial, 0.012)
  }

  const chest = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.16, 1),
    new THREE.MeshStandardMaterial({
      color: '#20E8FF',
      emissive: '#20E8FF',
      emissiveIntensity: 1.6,
      metalness: 0.25,
      roughness: 0.2
    })
  )
  chest.position.set(0, 0.05, 0.27)
  chest.scale.set(0.72, 1.35, 0.65)
  root.add(chest)

  const halo = new THREE.Mesh(
    new THREE.TorusGeometry(0.2, 0.01, 8, 48),
    new THREE.MeshBasicMaterial({
      color: '#FF2BC2',
      transparent: true,
      opacity: 0.84,
      blending: THREE.AdditiveBlending
    })
  )
  halo.position.set(0, 0.05, 0.25)
  root.add(halo)

  const grid = new THREE.GridHelper(12, 42, '#20E8FF', '#552052')
  grid.position.set(0, -2.82, -0.25)
  grid.material.transparent = true
  grid.material.opacity = 0.2
  grid.material.blending = THREE.AdditiveBlending
  grid.material.depthWrite = false
  scene.add(grid)

  const particleCount = 150
  const particlePositions = new Float32Array(particleCount * 3)
  for (let i = 0; i < particleCount; i++) {
    const seed = i * 12.9898
    particlePositions[i * 3] = Math.sin(seed) * 3.1
    particlePositions[i * 3 + 1] = Math.cos(seed * 1.7) * 2.65
    particlePositions[i * 3 + 2] = Math.sin(seed * 2.3) * 1.1
  }
  const particleGeometry = new THREE.BufferGeometry()
  particleGeometry.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3))
  const particles = new THREE.Points(
    particleGeometry,
    new THREE.PointsMaterial({
      color: '#75F7FF',
      size: 0.035,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      sizeAttenuation: true
    })
  )
  scene.add(particles)

  const coreLight = new THREE.PointLight('#20E8FF', 2.7, 6)
  coreLight.position.set(0, 0.1, 0.7)
  root.add(coreLight)
  const magentaLight = new THREE.PointLight('#FF2BC2', 2.2, 7)
  magentaLight.position.set(0, 0.7, -0.5)
  root.add(magentaLight)
  const keyLight = new THREE.DirectionalLight('#A5F5FF', 2.4)
  keyLight.position.set(-3, 4, 5)
  scene.add(keyLight)
  const rimLight = new THREE.DirectionalLight('#FF4DCE', 1.8)
  rimLight.position.set(3, 1, -3)
  scene.add(rimLight)
  scene.add(new THREE.HemisphereLight('#a9efff', '#090318', 1.3))
  scene.add(new THREE.AmbientLight('#4b5a9a', 0.45))

  return { root, wings, particles, coreLight, geometry, featherMaterials, shaftGeometry, shaftMaterials }
}

export default function Phoenix3D() {
  const containerRef = useRef(null)
  const [webglUnavailable, setWebglUnavailable] = useState(false)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return undefined

    let renderer
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance'
      })
    } catch (error) {
      console.error('Unable to initialize the 3D phoenix renderer.', error)
      setWebglUnavailable(true)
      return undefined
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5))
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.35
    renderer.setClearColor(0x000000, 0)
    container.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 60)
    camera.position.set(0, 0.05, 9.5)
    camera.lookAt(0, -0.12, 0)

    const model = createPhoenix(scene)
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 }
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
    let visible = true
    let disposed = false
    let raf = 0
    let elapsed = 0
    let last = performance.now()
    let burst = 0

    const resize = () => {
      const width = Math.max(1, container.clientWidth)
      const height = Math.max(1, container.clientHeight)
      renderer.setSize(width, height, false)
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      renderer.render(scene, camera)
    }

    const frame = now => {
      raf = 0
      if (disposed || !visible || document.hidden) return
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      if (!reducedMotion) {
        elapsed += dt
        pointer.x += (pointer.targetX - pointer.x) * Math.min(1, dt * 4)
        pointer.y += (pointer.targetY - pointer.y) * Math.min(1, dt * 4)
        model.root.rotation.y = pointer.x * 0.32 + Math.sin(elapsed * 0.24) * 0.06
        model.root.rotation.x = -pointer.y * 0.12
        model.root.position.y = 0.1 + Math.sin(elapsed * 1.1) * 0.045
        model.wings[0].rotation.z = -Math.sin(elapsed * 1.35) * 0.045
        model.wings[1].rotation.z = Math.sin(elapsed * 1.35) * 0.045
        model.particles.rotation.y = Math.sin(elapsed * 0.12) * 0.12
        burst *= Math.exp(-dt * 2.8)
        model.coreLight.intensity = 2.7 + burst * 3.5
      }
      renderer.render(scene, camera)
      if (!reducedMotion) raf = requestAnimationFrame(frame)
    }

    const start = () => {
      if (!raf && visible && !document.hidden && !disposed) {
        last = performance.now()
        raf = requestAnimationFrame(frame)
      }
    }

    const onPointerMove = event => {
      const rect = container.getBoundingClientRect()
      pointer.targetX = ((event.clientX - rect.left) / rect.width - 0.5) * 2
      pointer.targetY = ((event.clientY - rect.top) / rect.height - 0.5) * 2
      start()
    }
    const onPointerLeave = () => {
      pointer.targetX = 0
      pointer.targetY = 0
    }
    const onPointerDown = () => {
      if (!reducedMotion) {
        burst = 1
        start()
      }
    }
    const onVisibilityChange = () => {
      if (document.hidden) {
        cancelAnimationFrame(raf)
        raf = 0
      } else {
        start()
      }
    }

    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(container)
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) start()
      else {
        cancelAnimationFrame(raf)
        raf = 0
      }
    })
    intersectionObserver.observe(container)
    container.addEventListener('pointermove', onPointerMove, { passive: true })
    container.addEventListener('pointerleave', onPointerLeave, { passive: true })
    container.addEventListener('pointerdown', onPointerDown, { passive: true })
    document.addEventListener('visibilitychange', onVisibilityChange)
    resize()
    start()

    return () => {
      disposed = true
      cancelAnimationFrame(raf)
      resizeObserver.disconnect()
      intersectionObserver.disconnect()
      container.removeEventListener('pointermove', onPointerMove)
      container.removeEventListener('pointerleave', onPointerLeave)
      container.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('visibilitychange', onVisibilityChange)
      scene.traverse(object => {
        if (object.geometry) object.geometry.dispose()
        if (object.material) {
          const materials = Array.isArray(object.material) ? object.material : [object.material]
          materials.forEach(material => material.dispose())
        }
      })
      renderer.dispose()
      renderer.forceContextLoss()
      if (renderer.domElement.parentNode === container) container.removeChild(renderer.domElement)
    }
  }, [])

  return (
    <div
      ref={containerRef}
      className="phoenix-stage"
      role="img"
      aria-label="Interactive 3D neon phoenix with glowing wings and a digital grid"
    >
      {webglUnavailable && (
        <div className="phoenix-fallback">
          <video autoPlay loop muted playsInline aria-hidden="true">
            <source src="/videos/gemini_generated_video_20c265b7.mp4" type="video/mp4" />
          </video>
          <span role="status">Interactive 3D is unavailable; showing the reference animation.</span>
        </div>
      )}
    </div>
  )
}
