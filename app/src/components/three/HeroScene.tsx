import { Suspense, useMemo, useRef } from 'react'
import { Canvas, useFrame, useLoader, useThree } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import * as THREE from 'three'

/* -------------------------------------------------- helpers -------------------------------------------------- */

function makeRadialTexture(stops: [number, string][]) {
  const c = document.createElement('canvas')
  c.width = c.height = 256
  const ctx = c.getContext('2d')!
  const g = ctx.createRadialGradient(128, 128, 0, 128, 128, 128)
  stops.forEach(([o, col]) => g.addColorStop(o, col))
  ctx.fillStyle = g
  ctx.fillRect(0, 0, 256, 256)
  return new THREE.CanvasTexture(c)
}

/* -------------------------------------------------- avatar --------------------------------------------------- */

function Avatar3D() {
  const texture = useLoader(THREE.TextureLoader, '/assets/avatar.png')
  const { viewport } = useThree()
  const group = useRef<THREE.Group>(null!)
  const ring1 = useRef<THREE.Mesh>(null!)
  const ring2 = useRef<THREE.Mesh>(null!)
  const ring3 = useRef<THREE.Mesh>(null!)

  const glowTex = useMemo(
    () =>
      makeRadialTexture([
        [0, 'rgba(163,230,53,0.55)'],
        [0.4, 'rgba(163,230,53,0.18)'],
        [1, 'rgba(163,230,53,0)'],
      ]),
    [],
  )
  const shadowTex = useMemo(
    () =>
      makeRadialTexture([
        [0, 'rgba(163,230,53,0.5)'],
        [1, 'rgba(163,230,53,0)'],
      ]),
    [],
  )

  const isMobile = viewport.width < 7.5
  const posX = isMobile ? 0 : viewport.width * 0.27
  const posY = isMobile ? -1.6 : -0.35
  const scale = isMobile ? 0.6 : 1

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime
    // pointer parallax
    group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, state.pointer.x * 0.22, 3.5, dt)
    group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, -state.pointer.y * 0.08, 3.5, dt)
    // rings
    ring1.current.rotation.z += dt * 0.45
    ring2.current.rotation.z -= dt * 0.3
    ring3.current.rotation.y += dt * 0.6
    ring3.current.rotation.x = Math.sin(t * 0.5) * 0.4 + 1.2
  })

  const h = 3.9
  const w = h * (900 / 1449)

  return (
    <group position={[posX, posY, 0]} scale={scale}>
      <Float speed={2.2} rotationIntensity={0.12} floatIntensity={0.9}>
        <group ref={group}>
          {/* glow backdrop */}
          <mesh position={[0, 0.15, -0.9]} scale={[4.6, 4.6, 1]}>
            <planeGeometry />
            <meshBasicMaterial map={glowTex} transparent depthWrite={false} />
          </mesh>

          {/* holographic rings */}
          <mesh ref={ring1} position={[0, 0.1, -0.45]}>
            <torusGeometry args={[1.85, 0.012, 12, 120]} />
            <meshBasicMaterial color="#a3e635" transparent opacity={0.85} />
          </mesh>
          <mesh ref={ring2} position={[0, 0.1, -0.5]}>
            <torusGeometry args={[2.05, 0.006, 12, 120]} />
            <meshBasicMaterial color="#a3e635" transparent opacity={0.35} />
          </mesh>
          <mesh ref={ring3} position={[0, 0.1, -0.4]} rotation={[1.2, 0, 0]}>
            <torusGeometry args={[2.3, 0.008, 12, 120]} />
            <meshBasicMaterial color="#d9f99d" transparent opacity={0.4} />
          </mesh>

          {/* the avatar */}
          <mesh position={[0, -0.05, 0]}>
            <planeGeometry args={[w, h]} />
            <meshBasicMaterial map={texture} transparent alphaTest={0.05} side={THREE.DoubleSide} />
          </mesh>
        </group>
      </Float>

      {/* floor glow */}
      <mesh position={[0, -2.35, -0.2]} rotation={[-Math.PI / 2, 0, 0]} scale={[3.4, 1.6, 1]}>
        <planeGeometry />
        <meshBasicMaterial map={shadowTex} transparent depthWrite={false} opacity={0.8} />
      </mesh>
    </group>
  )
}

/* ------------------------------------------------- particles ------------------------------------------------- */

function Particles({ count = 900 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null!)

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3)
    const col = new Float32Array(count * 3)
    const lime = new THREE.Color('#a3e635')
    const white = new THREE.Color('#e7f9d0')
    const dim = new THREE.Color('#3f6212')
    for (let i = 0; i < count; i++) {
      const r = 5.5 + Math.random() * 10
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      pos[i * 3 + 2] = r * Math.cos(phi) - 3
      const c = Math.random() < 0.28 ? lime : Math.random() < 0.6 ? white : dim
      col[i * 3] = c.r
      col[i * 3 + 1] = c.g
      col[i * 3 + 2] = c.b
    }
    return [pos, col]
  }, [count])

  useFrame((state, dt) => {
    ref.current.rotation.y += dt * 0.03
    ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.08) * 0.08
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.055} vertexColors transparent opacity={0.85} sizeAttenuation depthWrite={false} blending={THREE.AdditiveBlending} />
    </points>
  )
}

/* ---------------------------------------------- floating shapes ---------------------------------------------- */

function Shape({
  position,
  kind,
  size,
  speed,
  opacity,
}: {
  position: [number, number, number]
  kind: 'ico' | 'torus' | 'octa' | 'knot'
  size: number
  speed: number
  opacity: number
}) {
  const ref = useRef<THREE.Mesh>(null!)
  useFrame((_, dt) => {
    ref.current.rotation.x += dt * speed
    ref.current.rotation.y += dt * speed * 0.7
  })
  return (
    <Float speed={1.6} rotationIntensity={0.4} floatIntensity={1.4}>
      <mesh ref={ref} position={position}>
        {kind === 'ico' && <icosahedronGeometry args={[size, 0]} />}
        {kind === 'octa' && <octahedronGeometry args={[size, 0]} />}
        {kind === 'torus' && <torusGeometry args={[size, size * 0.35, 10, 40]} />}
        {kind === 'knot' && <torusKnotGeometry args={[size, size * 0.28, 90, 12]} />}
        <meshBasicMaterial color="#a3e635" wireframe transparent opacity={opacity} />
      </mesh>
    </Float>
  )
}

function FloatingShapes() {
  const { viewport } = useThree()
  const isMobile = viewport.width < 7.5
  const s = isMobile ? 0.65 : 1
  return (
    <group>
      <Shape position={[-viewport.width * 0.36, 1.9, -2]} kind="ico" size={0.65 * s} speed={0.35} opacity={0.4} />
      <Shape position={[-viewport.width * 0.3, -2.1, -1.5]} kind="knot" size={0.45 * s} speed={0.3} opacity={0.35} />
      <Shape position={[viewport.width * 0.08, 2.4, -3]} kind="octa" size={0.4 * s} speed={0.5} opacity={0.3} />
      <Shape position={[-viewport.width * 0.08, -2.6, -2.5]} kind="torus" size={0.38 * s} speed={0.4} opacity={0.3} />
      {!isMobile && <Shape position={[viewport.width * 0.44, 2.3, -2]} kind="torus" size={0.3} speed={0.55} opacity={0.35} />}
    </group>
  )
}

/* --------------------------------------------------- scene --------------------------------------------------- */

export default function HeroScene() {
  return (
    <div className="absolute inset-0">
      <Canvas camera={{ position: [0, 0, 8], fov: 42 }} dpr={[1, 2]} gl={{ antialias: true, alpha: true }}>
        <Suspense fallback={null}>
          <Particles />
          <FloatingShapes />
          <Avatar3D />
        </Suspense>
      </Canvas>
    </div>
  )
}
