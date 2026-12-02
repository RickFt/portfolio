import { Bloom, EffectComposer, Noise, Vignette } from "@react-three/postprocessing"
import { Canvas, useFrame, useThree } from "@react-three/fiber"
import { useEffect, useMemo, useRef, useState } from "react"
import type { RefObject } from "react"
import * as THREE from "three"

const WATER = -0.42
const MOON = new THREE.Vector3(24, 14.5, 6)

function hash(ix: number, iz: number) {
  let n = Math.imul(ix, 374761393) + Math.imul(iz, 668265263)
  n = Math.imul(n ^ (n >>> 13), 1274126177)
  return ((n ^ (n >>> 16)) >>> 0) / 4294967295
}

function valueNoise(x: number, z: number) {
  const x0 = Math.floor(x)
  const z0 = Math.floor(z)
  const fx = x - x0
  const fz = z - z0
  const ux = fx * fx * (3 - 2 * fx)
  const uz = fz * fz * (3 - 2 * fz)
  const a = hash(x0, z0)
  const b = hash(x0 + 1, z0)
  const c = hash(x0, z0 + 1)
  const d = hash(x0 + 1, z0 + 1)
  return a + (b - a) * ux + (c - a) * uz + (a - b - c + d) * ux * uz
}

function fbm(x: number, z: number) {
  let value = 0
  let amplitude = 0.5
  let frequency = 1
  let weight = 0
  for (let octave = 0; octave < 5; octave += 1) {
    value += amplitude * (valueNoise(x * frequency, z * frequency) * 2 - 1)
    weight += amplitude
    frequency *= 2.03
    amplitude *= 0.5
  }
  return value / weight
}

function terrainHeight(x: number, z: number) {
  const warp = fbm(x * 0.16, z * 0.16)
  const warpZ = fbm(x * 0.16 + 19.2, z * 0.16 - 7.4)
  const hills = fbm(x * 0.045 + warp * 0.85, z * 0.045 + warpZ * 0.85)
  const ridge = Math.abs(fbm(x * 0.09 + 4.0, z * 0.09))
  const detail = fbm(x * 0.38, z * 0.38) * 0.16
  return hills * 4.4 - ridge * 1.15 + detail * 1.4
}

function flightHeight(x: number, z: number) {
  const warp = fbm(x * 0.16, z * 0.16)
  const warpZ = fbm(x * 0.16 + 19.2, z * 0.16 - 7.4)
  const hills = fbm(x * 0.045 + warp * 0.85, z * 0.045 + warpZ * 0.85)
  return hills * 4.4
}

const springA = new THREE.Vector3()
const springB = new THREE.Vector3()

function springToward(
  current: THREE.Vector3,
  velocity: THREE.Vector3,
  target: THREE.Vector3,
  omega: number,
  dt: number,
) {
  const decay = Math.exp(-omega * dt)
  springA.copy(current).sub(target)
  springB.copy(velocity).addScaledVector(springA, omega)
  springA.addScaledVector(springB, dt).multiplyScalar(decay)
  velocity.copy(springB).multiplyScalar(decay).addScaledVector(springA, -omega)
  current.copy(target).add(springA)
}

const ROUTE = new THREE.CatmullRomCurve3(
  [
    new THREE.Vector3(-10, 0, 24),
    new THREE.Vector3(-4, 0, 14),
    new THREE.Vector3(3, 0, 6),
    new THREE.Vector3(-1, 0, -4),
    new THREE.Vector3(7, 0, -14),
    new THREE.Vector3(2, 0, -24),
    new THREE.Vector3(9, 0, -34),
  ],
  false,
  "catmullrom",
  0.45,
)

const TERRAIN_VERT = `
  attribute float aHeight;
  attribute float aRegion;
  varying vec3 vNormal;
  varying vec3 vWorld;
  varying float vHeight;
  varying float vRegion;
  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vWorld = world.xyz;
    vNormal = normalize(mat3(modelMatrix) * normal);
    vHeight = aHeight;
    vRegion = aRegion;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`

const TERRAIN_FRAG = `
  uniform vec3 uLight;
  uniform vec3 uFill;
  uniform vec3 uLow;
  uniform vec3 uMid;
  uniform vec3 uPeak;
  uniform vec3 uRock;
  uniform vec3 uFog;
  uniform float uWater;
  varying vec3 vNormal;
  varying vec3 vWorld;
  varying float vHeight;
  varying float vRegion;
  void main() {
    vec3 normal = normalize(vNormal);
    float key = clamp(dot(normal, uLight), 0.0, 1.0);
    float fill = clamp(dot(normal, uFill), 0.0, 1.0);
    float slope = 1.0 - clamp(normal.y, 0.0, 1.0);
    float h = smoothstep(-1.5, 2.1, vHeight);
    vec3 soil = mix(uLow, uMid, smoothstep(0.12, 0.72, h));
    soil = mix(soil, uRock, smoothstep(0.35, 0.85, slope));
    soil = mix(soil, uPeak, smoothstep(0.2, 0.85, vRegion) * smoothstep(0.45, 0.9, h) * 0.35);
    vec3 color = soil * (0.16 + key * 1.25 + fill * 0.1);
    float crest = pow(key, 3.0) * smoothstep(0.5, 1.0, h) * (1.0 - slope);
    color += uPeak * crest * 0.7;
    float shore = 1.0 - smoothstep(0.02, 0.22, abs(vHeight - uWater));
    color += vec3(0.72, 0.84, 0.78) * shore * key * 0.45;
    float band = smoothstep(0.46, 0.5, fract(vHeight * 2.8));
    color += vec3(0.55, 0.78, 0.68) * (1.0 - band) * 0.045;
    float dist = distance(cameraPosition, vWorld);
    float fog = smoothstep(28.0, 96.0, dist);
    color = mix(color, uFog, fog);
    gl_FragColor = vec4(color, 1.0);
  }
`

const SKY_VERT = `
  varying vec3 vDir;
  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vDir = world.xyz - cameraPosition;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`

const SKY_FRAG = `
  uniform vec3 uMoon;
  varying vec3 vDir;
  void main() {
    vec3 dir = normalize(vDir);
    float height = dir.y;
    vec3 top = vec3(0.004, 0.006, 0.007);
    vec3 mid = vec3(0.012, 0.016, 0.016);
    vec3 horizon = vec3(0.05, 0.032, 0.026);
    vec3 color = mix(horizon, mid, smoothstep(0.0, 0.12, height));
    color = mix(color, top, smoothstep(0.08, 0.45, height));
    float moon = pow(clamp(dot(dir, normalize(uMoon)), 0.0, 1.0), 64.0);
    color += vec3(0.95, 0.75, 0.55) * moon * 0.45;
    gl_FragColor = vec4(color, 1.0);
  }
`

const WATER_VERT = `
  varying vec2 vUv;
  varying vec3 vWorld;
  void main() {
    vUv = uv;
    vec4 world = modelMatrix * vec4(position, 1.0);
    vWorld = world.xyz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`

const WATER_FRAG = `
  uniform float uTime;
  varying vec2 vUv;
  varying vec3 vWorld;
  void main() {
    vec2 p = vWorld.xz * 0.35;
    float wave = sin(p.x * 1.7 + uTime * 0.35) * sin(p.y * 1.3 - uTime * 0.28);
    float sheen = smoothstep(0.55, 1.0, wave);
    vec3 deep = vec3(0.02, 0.06, 0.065);
    vec3 light = vec3(0.45, 0.7, 0.62);
    vec3 color = deep + light * sheen * 0.18;
    float dist = distance(cameraPosition, vWorld);
    color = mix(color, vec3(0.22, 0.12, 0.08), smoothstep(18.0, 50.0, dist));
    gl_FragColor = vec4(color, 0.78);
  }
`

const GLOW_FRAG = `
  varying vec2 vUv;
  void main() {
    float dist = length(vUv - 0.5);
    float alpha = smoothstep(0.5, 0.05, dist);
    gl_FragColor = vec4(0.96, 0.78, 0.58, alpha * 0.62);
  }
`

const GLOW_VERT = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

function lightThread() {
  const points: THREE.Vector3[] = []
  for (let index = 0; index <= 140; index += 1) {
    const t = index / 140
    const point = ROUTE.getPointAt(t)
    point.y = terrainHeight(point.x, point.z) + 0.16
    points.push(point)
  }
  const curve = new THREE.CatmullRomCurve3(points, false, "catmullrom", 0.15)
  return new THREE.TubeGeometry(curve, 420, 0.11, 8, false)
}

function Terrain({ lite }: { lite: boolean }) {
  const geometry = useMemo(() => {
    const segments = lite ? 96 : 180
    const geo = new THREE.PlaneGeometry(150, 150, segments, segments)
    geo.rotateX(-Math.PI / 2)
    const position = geo.attributes.position
    const heights = new Float32Array(position.count)
    const regions = new Float32Array(position.count)
    for (let index = 0; index < position.count; index += 1) {
      const x = position.getX(index)
      const z = position.getZ(index)
      const height = terrainHeight(x, z)
      position.setY(index, height)
      heights[index] = height
      regions[index] = fbm(x * 0.03 + 8, z * 0.03 - 3)
    }
    geo.setAttribute("aHeight", new THREE.BufferAttribute(heights, 1))
    geo.setAttribute("aRegion", new THREE.BufferAttribute(regions, 1))
    geo.computeVertexNormals()
    return geo
  }, [lite])

  useEffect(() => () => geometry.dispose(), [geometry])

  const uniforms = useMemo(
    () => ({
      uLight: { value: MOON.clone().normalize() },
      uFill: { value: new THREE.Vector3(-0.4, 0.6, 0.5).normalize() },
      uLow: { value: new THREE.Color("#071411") },
      uMid: { value: new THREE.Color("#1c3a32") },
      uPeak: { value: new THREE.Color("#e7b39a") },
      uRock: { value: new THREE.Color("#2a2420") },
      uFog: { value: new THREE.Color("#101614") },
      uWater: { value: WATER },
    }),
    [],
  )

  return (
    <mesh geometry={geometry} receiveShadow>
      <shaderMaterial uniforms={uniforms} vertexShader={TERRAIN_VERT} fragmentShader={TERRAIN_FRAG} />
    </mesh>
  )
}

function Sky() {
  const mesh = useRef<THREE.Mesh>(null)
  const material = useRef<THREE.ShaderMaterial>(null)
  const camera = useThree((state) => state.camera)
  const moon = useMemo(() => new THREE.Vector3(), [])
  useFrame(() => {
    mesh.current?.position.copy(camera.position)
    if (material.current) material.current.uniforms.uMoon.value.copy(MOON).sub(camera.position)
  })
  return (
    <mesh ref={mesh} renderOrder={-2}>
      <sphereGeometry args={[180, 48, 32]} />
      <shaderMaterial
        ref={material}
        side={THREE.BackSide}
        depthWrite={false}
        uniforms={{ uMoon: { value: moon } }}
        vertexShader={SKY_VERT}
        fragmentShader={SKY_FRAG}
      />
    </mesh>
  )
}

function Water() {
  const material = useRef<THREE.ShaderMaterial>(null)
  useFrame((_, delta) => {
    if (material.current) material.current.uniforms.uTime.value += delta * 0.55
  })
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, WATER, 0]} renderOrder={1}>
      <circleGeometry args={[70, 96]} />
      <shaderMaterial
        ref={material}
        transparent
        depthWrite={false}
        uniforms={{ uTime: { value: 0 } }}
        vertexShader={WATER_VERT}
        fragmentShader={WATER_FRAG}
      />
    </mesh>
  )
}

function River() {
  const thread = useMemo(() => lightThread(), [])
  useEffect(() => () => thread.dispose(), [thread])
  return (
    <mesh geometry={thread} renderOrder={3}>
      <meshBasicMaterial color="#f3fff8" toneMapped={false} />
    </mesh>
  )
}

function Moon() {
  const glow = useRef<THREE.Mesh>(null)
  const camera = useThree((state) => state.camera)
  useFrame(() => glow.current?.lookAt(camera.position))
  return (
    <group position={MOON}>
      <mesh>
        <sphereGeometry args={[4.6, 48, 48]} />
        <meshBasicMaterial color="#f7f1e6" toneMapped={false} />
      </mesh>
      <mesh ref={glow}>
        <planeGeometry args={[26, 26]} />
        <shaderMaterial
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          vertexShader={GLOW_VERT}
          fragmentShader={GLOW_FRAG}
        />
      </mesh>
    </group>
  )
}

function Stars({ lite }: { lite: boolean }) {
  const positions = useMemo(() => {
    const count = lite ? 280 : 620
    const array = new Float32Array(count * 3)
    for (let index = 0; index < count; index += 1) {
      const radius = 120 + Math.random() * 40
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(Math.random() * 0.65 + 0.35)
      array[index * 3] = radius * Math.sin(phi) * Math.cos(theta)
      array[index * 3 + 1] = radius * Math.cos(phi)
      array[index * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta)
    }
    return array
  }, [lite])
  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#f7f4ee" size={lite ? 1.7 : 2} sizeAttenuation={false} transparent opacity={0.78} />
    </points>
  )
}

function Flight({ progress }: { progress: RefObject<number> }) {
  const camera = useThree((state) => state.camera)
  const smooth = useRef(0)
  const ready = useRef(false)
  const reduce = useRef(false)
  const lastTarget = useRef(0)
  const scrollDir = useRef(1)
  const point = useMemo(() => new THREE.Vector3(), [])
  const ahead = useMemo(() => new THREE.Vector3(), [])
  const tangent = useMemo(() => new THREE.Vector3(), [])
  const desired = useMemo(() => new THREE.Vector3(), [])
  const gaze = useMemo(() => new THREE.Vector3(0.9, 0, 0), [])
  const look = useMemo(() => new THREE.Vector3(), [])
  const lookCurrent = useMemo(() => new THREE.Vector3(), [])
  const velocity = useMemo(() => new THREE.Vector3(), [])
  const lookVelocity = useMemo(() => new THREE.Vector3(), [])

  useEffect(() => {
    reduce.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches
  }, [])

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.033)
    const target = reduce.current ? 0.05 : THREE.MathUtils.clamp(progress.current, 0, 1)
    const targetDelta = target - lastTarget.current
    if (Math.abs(targetDelta) > 0.22) {
      velocity.set(0, 0, 0)
      lookVelocity.set(0, 0, 0)
      smooth.current = THREE.MathUtils.lerp(smooth.current, target, 0.35)
    }
    if (Math.abs(targetDelta) > 0.0008) {
      const nextDir = Math.sign(targetDelta)
      if (nextDir !== 0 && nextDir !== scrollDir.current) {
        scrollDir.current = nextDir
        velocity.multiplyScalar(0.08)
        lookVelocity.multiplyScalar(0.08)
      } else if (nextDir !== 0) {
        scrollDir.current = nextDir
      }
    }
    lastTarget.current = target

    const next = THREE.MathUtils.damp(smooth.current, target, reduce.current ? 8 : 2.4, dt)
    const maxStep = (Math.abs(target - smooth.current) > 0.18 ? 0.55 : 0.9) * dt
    const step = THREE.MathUtils.clamp(next - smooth.current, -maxStep, maxStep)
    if (Math.abs(step) >= maxStep - 1e-6) {
      velocity.multiplyScalar(0.35)
      lookVelocity.multiplyScalar(0.35)
    }
    smooth.current += step

    const t = smooth.current
    const travel = Math.min(Math.max(t, 0), 0.985)
    const lookLead = scrollDir.current * 0.1
    const lookT = THREE.MathUtils.clamp(travel + lookLead, 0, 1)
    ROUTE.getPointAt(travel, point)
    ROUTE.getPointAt(lookT, ahead)
    ROUTE.getTangentAt(travel, tangent)
    if (scrollDir.current < 0) tangent.multiplyScalar(-1)

    const cruise = THREE.MathUtils.smoothstep(t, 0.0, 0.7)
    const lift = THREE.MathUtils.lerp(11.2, 7.1, cruise)
    const back = THREE.MathUtils.lerp(7.2, 5.6, cruise)
    desired.copy(point).addScaledVector(tangent, -back)
    desired.y = flightHeight(desired.x, desired.z) + lift
    ahead.y = flightHeight(ahead.x, ahead.z) + THREE.MathUtils.lerp(8.4, 3.4, cruise)
    look.copy(ahead).add(gaze)

    if (!ready.current || reduce.current) {
      camera.position.copy(desired)
      lookCurrent.copy(look)
      velocity.set(0, 0, 0)
      lookVelocity.set(0, 0, 0)
      ready.current = true
    } else {
      springToward(camera.position, velocity, desired, 2.05, dt)
      springToward(lookCurrent, lookVelocity, look, 2.25, dt)
      const maxSpeed = 18
      if (velocity.length() > maxSpeed) velocity.setLength(maxSpeed)
      if (lookVelocity.length() > maxSpeed) lookVelocity.setLength(maxSpeed)
    }
    camera.up.set(0, 1, 0)
    camera.lookAt(lookCurrent)
  })

  return null
}

function PostFX({ lite }: { lite: boolean }) {
  if (lite) {
    return (
      <EffectComposer multisampling={0} enableNormalPass={false}>
        <Vignette eskil={false} offset={0.18} darkness={0.48} />
      </EffectComposer>
    )
  }
  return (
    <EffectComposer multisampling={0} enableNormalPass={false}>
      <Bloom intensity={0.22} luminanceThreshold={0.72} luminanceSmoothing={0.28} mipmapBlur />
      <Noise opacity={0.018} />
      <Vignette eskil={false} offset={0.16} darkness={0.5} />
    </EffectComposer>
  )
}

function Scene({ progress, lite }: { progress: RefObject<number>; lite: boolean }) {
  return (
    <>
      <Sky />
      <Stars lite={lite} />
      <Moon />
      <Terrain lite={lite} />
      <Water />
      <River />
      <Flight progress={progress} />
      <PostFX lite={lite} />
    </>
  )
}

export function PathScene() {
  const progress = useRef(0)
  const lite = useRef(false)
  const [, bump] = useState(0)

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 900px), (prefers-reduced-motion: reduce)")
    const sync = () => {
      lite.current = mq.matches
      bump((value) => value + 1)
    }
    sync()
    mq.addEventListener("change", sync)

    let ticking = false
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      progress.current = max > 0 ? window.scrollY / max : 0
      ticking = false
    }
    const onScroll = () => {
      if (ticking) return
      ticking = true
      window.requestAnimationFrame(update)
    }
    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", update)
    return () => {
      mq.removeEventListener("change", sync)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", update)
    }
  }, [])

  return (
    <div className="path-scene" aria-hidden="true">
      <Canvas
        camera={{ position: [-10, 14, 36], fov: 48, near: 0.1, far: 400 }}
        dpr={lite.current ? [1, 1] : [1, 1.35]}
        gl={{
          antialias: !lite.current,
          alpha: false,
          powerPreference: "high-performance",
          toneMapping: THREE.ACESFilmicToneMapping,
        }}
        onCreated={({ gl }) => {
          gl.toneMappingExposure = 0.94
        }}
      >
        <Scene progress={progress} lite={lite.current} />
      </Canvas>
    </div>
  )
}
