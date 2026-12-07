import { useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Sparkles, AdaptiveDpr, PerformanceMonitor } from '@react-three/drei'
import { EffectComposer, Bloom, DepthOfField, Vignette } from '@react-three/postprocessing'
import * as THREE from 'three'
import { useState } from 'react'

// Deterministic pseudo-random so the network looks the same every load
function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const ACCENT = new THREE.Color('#6d7cff')
const TEAL = new THREE.Color('#3ee6d0')

function useNetwork(count) {
  return useMemo(() => {
    const rand = mulberry32(7)
    const nodes = []
    // Points on a fibonacci sphere, pushed in/out for an organic shell
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2
      const r = Math.sqrt(1 - y * y)
      const theta = Math.PI * (3 - Math.sqrt(5)) * i
      const radius = 2.6 + (rand() - 0.5) * 1.1
      const p = new THREE.Vector3(Math.cos(theta) * r, y, Math.sin(theta) * r).multiplyScalar(radius)
      nodes.push({ p, size: 0.022 + rand() * 0.05, phase: rand() * Math.PI * 2, teal: rand() > 0.78 })
    }
    // Link each node to its 2-3 nearest neighbours
    const edges = []
    const seen = new Set()
    nodes.forEach((n, i) => {
      const d = nodes
        .map((m, j) => ({ j, d: n.p.distanceTo(m.p) }))
        .filter((x) => x.j !== i)
        .sort((a, b) => a.d - b.d)
        .slice(0, 2 + (i % 2))
      d.forEach(({ j }) => {
        const key = i < j ? `${i}-${j}` : `${j}-${i}`
        if (!seen.has(key)) { seen.add(key); edges.push([i, j]) }
      })
    })
    return { nodes, edges }
  }, [count])
}

// A "deal" pulse travelling along an edge
function Pulses({ nodes, edges, count = 14 }) {
  const ref = useRef()
  const dummy = useMemo(() => new THREE.Object3D(), [])
  const state = useMemo(() => {
    const rand = mulberry32(42)
    return Array.from({ length: count }, () => ({
      edge: Math.floor(rand() * edges.length),
      t: rand(),
      speed: 0.12 + rand() * 0.18,
    }))
  }, [edges.length, count])
  const rand = useMemo(() => mulberry32(99), [])
  useFrame((_, dt) => {
    state.forEach((s, i) => {
      s.t += s.speed * Math.min(dt, 0.05)
      if (s.t > 1) { s.t = 0; s.edge = Math.floor(rand() * edges.length) }
      const [a, b] = edges[s.edge]
      dummy.position.lerpVectors(nodes[a].p, nodes[b].p, s.t)
      const sc = Math.sin(s.t * Math.PI) * 0.06 + 0.01
      dummy.scale.setScalar(sc)
      dummy.updateMatrix()
      ref.current.setMatrixAt(i, dummy.matrix)
    })
    ref.current.instanceMatrix.needsUpdate = true
  })
  return (
    <instancedMesh ref={ref} args={[null, null, count]}>
      <sphereGeometry args={[1, 12, 12]} />
      <meshBasicMaterial color={TEAL} toneMapped={false} />
    </instancedMesh>
  )
}

function Network({ mobile }) {
  const group = useRef()
  const nodesRef = useRef()
  const { nodes, edges } = useNetwork(mobile ? 70 : 110)
  const dummy = useMemo(() => new THREE.Object3D(), [])

  const lineGeo = useMemo(() => {
    const pos = new Float32Array(edges.length * 6)
    edges.forEach(([a, b], k) => {
      nodes[a].p.toArray(pos, k * 6)
      nodes[b].p.toArray(pos, k * 6 + 3)
    })
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    return g
  }, [nodes, edges])

  const colors = useMemo(() => {
    const c = new Float32Array(nodes.length * 3)
    nodes.forEach((n, i) => (n.teal ? TEAL : ACCENT).clone().multiplyScalar(1.9).toArray(c, i * 3))
    return c
  }, [nodes])

  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    // Big things move slowly
    group.current.rotation.y = t * 0.045
    group.current.rotation.x = Math.sin(t * 0.08) * 0.08
    nodes.forEach((n, i) => {
      dummy.position.copy(n.p)
      dummy.scale.setScalar(n.size * (1 + Math.sin(t * 1.2 + n.phase) * 0.18))
      dummy.updateMatrix()
      nodesRef.current.setMatrixAt(i, dummy.matrix)
    })
    nodesRef.current.instanceMatrix.needsUpdate = true
  })

  return (
    <group ref={group}>
      <instancedMesh ref={nodesRef} args={[null, null, nodes.length]}>
        <sphereGeometry args={[1, 16, 16]}>
          <instancedBufferAttribute attach="attributes-color" args={[colors, 3]} />
        </sphereGeometry>
        <meshBasicMaterial vertexColors toneMapped={false} />
      </instancedMesh>
      <lineSegments geometry={lineGeo}>
        <lineBasicMaterial color={ACCENT} transparent opacity={0.28} depthWrite={false} />
      </lineSegments>
      <Pulses nodes={nodes} edges={edges} count={mobile ? 8 : 16} />
      <Core />
    </group>
  )
}

// The weighty centre: a slow faceted core inside a wire shell
function Core() {
  const inner = useRef()
  const shell = useRef()
  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    inner.current.rotation.set(t * 0.07, t * 0.1, 0)
    shell.current.rotation.set(-t * 0.03, -t * 0.05, 0)
  })
  return (
    <group>
      <mesh ref={inner}>
        <icosahedronGeometry args={[1.05, 1]} />
        <meshStandardMaterial color="#141a4a" emissive="#2a33a8" emissiveIntensity={0.4} roughness={0.3} metalness={0.9} flatShading />
      </mesh>
      <mesh ref={shell} scale={1.45}>
        <icosahedronGeometry args={[1, 2]} />
        <meshBasicMaterial color={ACCENT} wireframe transparent opacity={0.16} />
      </mesh>
      <pointLight color="#6d7cff" intensity={30} distance={8} />
    </group>
  )
}

// Mouse parallax: the camera drifts gently toward the pointer
function Rig() {
  const { camera, pointer } = useThree()
  const target = useMemo(() => new THREE.Vector3(0, -0.4, 0), [])
  useFrame((_, dt) => {
    const k = 1 - Math.exp(-dt * 2)
    camera.position.x += (pointer.x * 1.1 - camera.position.x) * k
    camera.position.y += (pointer.y * 0.6 - 0.9 - camera.position.y) * k
    camera.lookAt(target)
  })
  return null
}

export default function Scene() {
  const mobile = typeof window !== 'undefined' && (window.innerWidth < 768 || window.matchMedia('(pointer: coarse)').matches)
  const [fx, setFx] = useState(true)
  return (
    <Canvas
      dpr={mobile ? [1, 1.5] : [1, 2]}
      camera={{ position: [0, -0.9, 6.2], fov: mobile ? 55 : 42, near: 0.1, far: 40 }}
      gl={{ antialias: false, powerPreference: 'high-performance', alpha: false }}
    >
      <color attach="background" args={['#05060f']} />
      <fog attach="fog" args={['#05060f', 5, 12]} />
      <ambientLight intensity={0.3} />
      <directionalLight position={[4, 6, 3]} intensity={2.2} color="#9aa6ff" />
      <directionalLight position={[-5, -2, 2]} intensity={1.2} color="#3ee6d0" />
      <PerformanceMonitor onDecline={() => setFx(false)} />
      <AdaptiveDpr pixelated={false} />
      {/* Sit the cluster low so it fills the frame from below — a scale cue */}
      {/* Phones: lift the cluster (and shrink it a touch) so the whole ball sits in frame under the copy */}
      <group position={[mobile ? 0 : 1.6, mobile ? -1.45 : -0.6, 0]} scale={mobile ? 0.82 : 1}>
        <Network mobile={mobile} />
      </group>
      {/* Near and far dust gives the eye a sense of depth */}
      <Sparkles count={mobile ? 60 : 140} scale={[14, 8, 10]} size={1.6} speed={0.25} opacity={0.5} color="#8e9bff" />
      <Sparkles count={mobile ? 20 : 40} scale={[6, 4, 4]} position={[0, 0, 2.5]} size={3.5} speed={0.15} opacity={0.35} color="#3ee6d0" />
      <Rig />
      {fx && (
        <EffectComposer multisampling={0}>
          {!mobile && <DepthOfField focusDistance={0.012} focalLength={0.05} bokehScale={3} />}
          <Bloom intensity={mobile ? 0.8 : 0.9} luminanceThreshold={0.35} luminanceSmoothing={0.4} mipmapBlur />
          <Vignette offset={0.25} darkness={0.75} />
        </EffectComposer>
      )}
    </Canvas>
  )
}
