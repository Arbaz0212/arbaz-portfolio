import { Float, MeshDistortMaterial, Stars } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import { useReducedMotion } from 'framer-motion'
import { useRef } from 'react'
import type { Group } from 'three'

function Orb() {
  const group = useRef<Group>(null)

  useFrame((state, delta) => {
    if (!group.current) return
    group.current.rotation.y += delta * 0.12
    group.current.position.y = 0.25 + Math.sin(state.clock.elapsedTime * 0.5) * 0.12
  })

  return (
    <group ref={group} position={[1.5, 0.25, -0.4]}>
      <Float speed={1.6} rotationIntensity={0.5} floatIntensity={1}>
        <mesh>
          <sphereGeometry args={[1.2, 64, 64]} />
          <MeshDistortMaterial
            color="#14181f"
            emissive="#0a0d14"
            emissiveIntensity={0.35}
            roughness={0.22}
            metalness={0.7}
            distort={0.38}
            speed={1.5}
          />
        </mesh>
        <mesh scale={1.65}>
          <icosahedronGeometry args={[1.2, 1]} />
          <meshBasicMaterial color="#94a3b8" wireframe transparent opacity={0.07} />
        </mesh>
        <mesh rotation={[Math.PI / 2.3, 0.3, 0]} scale={1.35}>
          <torusGeometry args={[1.2, 0.005, 16, 160]} />
          <meshBasicMaterial color="#67e8f9" transparent opacity={0.2} />
        </mesh>
        <mesh rotation={[Math.PI / 2.8, -0.4, 0.4]} scale={1.55}>
          <torusGeometry args={[1.2, 0.004, 16, 160]} />
          <meshBasicMaterial color="#c084fc" transparent opacity={0.13} />
        </mesh>
      </Float>
    </group>
  )
}

export function Hero3D() {
  const reduce = useReducedMotion()

  if (reduce) return null

  return (
    <div className="pointer-events-none absolute inset-0 z-0 hidden md:block" aria-hidden>
      <Canvas
        camera={{ position: [0, 0, 5.4], fov: 45 }}
        dpr={[1, 1.75]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[3, 4, 5]} intensity={1.4} />
        <pointLight position={[6, 4, 6]} intensity={20} color="#67e8f9" />
        <pointLight position={[-6, -3, -2]} intensity={14} color="#a855f7" />
        <Stars radius={70} depth={45} count={1400} factor={3.5} saturation={0} fade speed={0.5} />
        <Orb />
      </Canvas>
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, rgba(2,3,6,0.7) 0%, rgba(2,3,6,0.3) 42%, transparent 68%)',
        }}
      />
    </div>
  )
}
