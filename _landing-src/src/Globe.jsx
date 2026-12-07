import { Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useLoader } from '@react-three/fiber'
import { EffectComposer, Bloom } from '@react-three/postprocessing'
import * as THREE from 'three'

// lat/lon -> point on a sphere that lines up with three's SphereGeometry UVs
function ll(lat, lon, r = 1) {
  const phi = (90 - lat) * (Math.PI / 180)
  const theta = (lon + 180) * (Math.PI / 180)
  return new THREE.Vector3(-r * Math.sin(phi) * Math.cos(theta), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(theta))
}

const earthVert = /* glsl */ `
  varying vec2 vUv; varying vec3 vN;
  void main() { vUv = uv; vN = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
`
const earthFrag = /* glsl */ `
  uniform sampler2D dayMap; uniform sampler2D nightMap;
  varying vec2 vUv; varying vec3 vN;
  void main() {
    vec3 n = normalize(vN);
    float facing = clamp(n.z, 0.0, 1.0);
    vec3 day = texture2D(dayMap, vUv).rgb;
    float lights = texture2D(nightMap, vUv).r;
    float land = smoothstep(0.02, 0.12, day.r + day.g - day.b * 0.9);
    vec3 base = mix(vec3(0.001, 0.002, 0.008), vec3(0.006, 0.012, 0.034), land) + day * vec3(0.006, 0.010, 0.02);
    vec3 city = vec3(1.0, 0.66, 0.30) * pow(lights, 1.6) * 2.0;
    float rim = pow(1.0 - facing, 4.0);
    vec3 col = base + city * (0.4 + 0.6 * facing) + vec3(0.20, 0.30, 1.0) * rim * 0.55;
    gl_FragColor = vec4(col, 1.0);
  }
`
const atmoFrag = /* glsl */ `
  varying vec3 vN;
  void main() {
    float i = pow(max(0.64 - dot(normalize(vN), vec3(0.0, 0.0, 1.0)), 0.0), 2.2);
    gl_FragColor = vec4(0.30, 0.42, 1.0, 1.0) * i * 1.1;
  }
`
// A pulse of light running along each arc (uv.x = 0..1 along the tube)
const arcFrag = /* glsl */ `
  uniform float uTime; uniform float uOffset; uniform vec3 uColor;
  varying vec2 vUv;
  void main() {
    float t = fract(uTime * 0.22 + uOffset);
    float d = vUv.x - t;
    float head = smoothstep(0.18, 0.0, abs(d)) * step(d, 0.0) + smoothstep(0.02, 0.0, abs(d));
    float base = 0.22;
    gl_FragColor = vec4(uColor * (base + head * 2.2), base + head);
  }
`
const arcVert = /* glsl */ `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`

function Arc({ a, b, i, mobile }) {
  const geo = useMemo(() => {
    const A = ll(a[0], a[1], 1.005), B = ll(b[0], b[1], 1.005)
    const dist = A.distanceTo(B)
    const mid = A.clone().add(B).multiplyScalar(0.5).normalize().multiplyScalar(1 + dist * 0.38)
    const c1 = A.clone().lerp(mid, 0.66).normalize().multiplyScalar(mid.length())
    const c2 = B.clone().lerp(mid, 0.66).normalize().multiplyScalar(mid.length())
    const curve = new THREE.CubicBezierCurve3(A, c1, c2, B)
    return new THREE.TubeGeometry(curve, mobile ? 48 : 80, 0.006, 6, false)
  }, [a, b, mobile])
  const mat = useMemo(() => new THREE.ShaderMaterial({
    uniforms: { uTime: { value: 0 }, uOffset: { value: (i * 0.137) % 1 }, uColor: { value: new THREE.Color(i % 3 === 0 ? '#3ee6d0' : i % 3 === 1 ? '#34d399' : '#8e9bff') } },
    vertexShader: arcVert, fragmentShader: arcFrag, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
  }), [i])
  useFrame(({ clock }) => { mat.uniforms.uTime.value = clock.elapsedTime })
  return <mesh geometry={geo} material={mat} />
}

function Point({ lat, lon, i, c = 1 }) {
  const k = 1 + Math.min(c, 8) * 0.14
  const ring = useRef()
  const pos = useMemo(() => ll(lat, lon, 1.004), [lat, lon])
  const q = useMemo(() => new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), pos.clone().normalize()), [pos])
  useFrame(({ clock }) => {
    const t = (clock.elapsedTime * 0.6 + i * 0.29) % 1
    ring.current.scale.setScalar(0.4 + t * 1.6)
    ring.current.material.opacity = (1 - t) * 0.8
  })
  return (
    <group position={pos} quaternion={q}>
      <mesh><circleGeometry args={[0.016 * k, 16]} /><meshBasicMaterial color="#d9fff6" toneMapped={false} /></mesh>
      <mesh ref={ring}><ringGeometry args={[0.022 * k, 0.03 * k, 24]} /><meshBasicMaterial color="#3ee6d0" transparent depthWrite={false} toneMapped={false} /></mesh>
    </group>
  )
}

function Earth({ mobile }) {
  const [day, night] = useLoader(THREE.TextureLoader, [
    import.meta.env.BASE_URL + 'textures/earth_atmos_2048.jpg',
    import.meta.env.BASE_URL + 'textures/earth_lights_2048.jpg',
  ])
  const mat = useMemo(() => new THREE.ShaderMaterial({ uniforms: { dayMap: { value: day }, nightMap: { value: night } }, vertexShader: earthVert, fragmentShader: earthFrag }), [day, night])
  const seg = mobile ? 64 : 112
  return <mesh material={mat}><sphereGeometry args={[1, seg, seg / 2]} /></mesh>
}

function World({ mobile, drag, places }) {
  const spin = useRef()
  const atmo = useMemo(() => new THREE.ShaderMaterial({ vertexShader: earthVert, fragmentShader: atmoFrag, side: THREE.BackSide, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false }), [])
  // Hub-and-spoke links from the busiest city to the others (same approach as the live site)
  const links = useMemo(() => places.slice(1, 9).map((p) => [places[0], p]), [places])
  useFrame((_, dtRaw) => {
    const dt = Math.min(dtRaw, 0.05)
    const d = drag.current
    if (!d.down) {
      d.vy *= Math.pow(0.04, dt); d.vx *= Math.pow(0.04, dt)
      d.ty += d.vy * dt + (d.idle ? 0.09 * dt : 0)
      d.tx += d.vx * dt
    }
    d.tx = Math.max(-0.7, Math.min(0.7, d.tx))
    d.ry += (d.ty - d.ry) * (1 - Math.exp(-dt * 10))
    d.rx += (d.tx - d.rx) * (1 - Math.exp(-dt * 10))
    spin.current.rotation.set(0.28 + d.rx, d.ry, 0)
    window.__pifGlobe = { ry: d.ry, rx: d.rx }
  })
  return (
    <group ref={spin}>
      <Suspense fallback={<mesh><sphereGeometry args={[1, 48, 24]} /><meshBasicMaterial color="#060b1c" /></mesh>}>
        <Earth mobile={mobile} />
      </Suspense>
      <mesh material={atmo} scale={1.06}><sphereGeometry args={[1, 64, 32]} /></mesh>
      {places.map((p, i) => <Point key={p.city} lat={p.lat} lon={p.lon} i={i} c={p.c} />)}
      {links.map(([x, y], i) => <Arc key={x.city + y.city} a={[x.lat, x.lon]} b={[y.lat, y.lon]} i={i} mobile={mobile} />)}
    </group>
  )
}

export default function Globe({ places = [] }) {
  const mobile = typeof window !== 'undefined' && (window.innerWidth < 768 || window.matchMedia('(pointer: coarse)').matches)
  const wrap = useRef()
  const [visible, setVisible] = useState(false)
  // Start facing Europe / Africa
  const drag = useRef({ down: false, x: 0, y: 0, ry: -1.75, ty: -1.75, rx: 0, tx: 0, vx: 0, vy: 0, idle: true, last: 0 })

  useEffect(() => {
    const el = wrap.current
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: '200px' })
    io.observe(el)
    const d = drag.current
    let idleT
    const down = (e) => {
      d.down = true; d.idle = false; d.x = e.clientX; d.y = e.clientY; d.vx = d.vy = 0; d.last = performance.now()
      clearTimeout(idleT); el.classList.add('grabbing')
      if (e.pointerType === 'mouse') el.setPointerCapture?.(e.pointerId)
    }
    const move = (e) => {
      if (!d.down) return
      const now = performance.now(), dt = Math.max(1, now - d.last) / 1000
      const dx = (e.clientX - d.x) / el.clientWidth * 3.4
      const dy = (e.clientY - d.y) / el.clientHeight * 2.4
      d.ty += dx; d.vy = dx / dt
      if (e.pointerType === 'mouse') { d.tx += dy; d.vx = dy / dt }
      d.x = e.clientX; d.y = e.clientY; d.last = now
    }
    const up = () => {
      if (!d.down) return
      d.down = false; el.classList.remove('grabbing')
      d.vy = Math.max(-6, Math.min(6, d.vy)); d.vx = Math.max(-4, Math.min(4, d.vx))
      idleT = setTimeout(() => { d.idle = true }, 2500)
    }
    el.addEventListener('pointerdown', down)
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
    window.addEventListener('pointercancel', up)
    return () => {
      io.disconnect(); clearTimeout(idleT)
      el.removeEventListener('pointerdown', down)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
      window.removeEventListener('pointercancel', up)
    }
  }, [])

  return (
    <div ref={wrap} className="globe-canvas" role="img" aria-label="Interactive globe. Drag to spin.">
      <Canvas frameloop={visible ? 'always' : 'never'} dpr={mobile ? [1, 1.5] : [1, 2]}
        camera={{ position: [0, 0, mobile ? 3.75 : 3.45], fov: 38 }}
        gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}>
        <color attach="background" args={['#05060f']} />
        <World mobile={mobile} drag={drag} places={places} />
        <EffectComposer multisampling={0}>
          <Bloom intensity={mobile ? 0.7 : 0.85} luminanceThreshold={0.62} luminanceSmoothing={0.3} mipmapBlur />
        </EffectComposer>
      </Canvas>
    </div>
  )
}
