import { useRef, useMemo, type MutableRefObject } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import * as THREE from 'three'

// ─── Materials ────────────────────────────────────────────────
function useMats() {
  return useMemo(() => ({
    building: new THREE.MeshStandardMaterial({ color: '#141726', roughness: 0.55, metalness: 0.35 }),
    buildingLit: new THREE.MeshStandardMaterial({ color: '#1b2238', roughness: 0.45, metalness: 0.45 }),
    road: new THREE.MeshStandardMaterial({ color: '#09090c', roughness: 0.92, metalness: 0.05 }),
    pavement: new THREE.MeshStandardMaterial({ color: '#101015', roughness: 0.88, metalness: 0.05 }),
    orange: new THREE.MeshStandardMaterial({
      color: '#FF5C1A',
      roughness: 0.25,
      metalness: 0.5,
      emissive: '#FF5C1A',
      emissiveIntensity: 0.45,
    }),
    truckBody: new THREE.MeshStandardMaterial({ color: '#FF5C1A', roughness: 0.22, metalness: 0.55 }),
    truckCabin: new THREE.MeshStandardMaterial({ color: '#c94712', roughness: 0.25, metalness: 0.65 }),
    glass: new THREE.MeshStandardMaterial({ color: '#8cc2ff', transparent: true, opacity: 0.55, roughness: 0.06, metalness: 0.2 }),
    tire: new THREE.MeshStandardMaterial({ color: '#121216', roughness: 0.92 }),
    rim: new THREE.MeshStandardMaterial({ color: '#9ca3af', roughness: 0.22, metalness: 0.85 }),
    chrome: new THREE.MeshStandardMaterial({ color: '#d4d4d8', roughness: 0.14, metalness: 0.92 }),
    light: new THREE.MeshStandardMaterial({ color: '#fff8db', emissive: '#fff4c4', emissiveIntensity: 3.2 }),
    windowGlow: new THREE.MeshStandardMaterial({
      color: '#ffd28a',
      emissive: '#ffb85c',
      emissiveIntensity: 0.65,
      transparent: true,
      opacity: 0.85,
    }),
    tree: new THREE.MeshStandardMaterial({ color: '#182b1d', roughness: 0.9 }),
    treeTrunk: new THREE.MeshStandardMaterial({ color: '#2b1b0e', roughness: 1 }),
    white: new THREE.MeshStandardMaterial({ color: '#f4f4f5', roughness: 0.5 }),
  }), [])
}

// ─── Building (deterministic windows, no Math.random() flicker) ──
function Building({ x, z, w, d, h, mats, seed = 1, windows = true }: {
  x: number; z: number; w: number; d: number; h: number
  mats: ReturnType<typeof useMats>; seed?: number; windows?: boolean
}) {
  const windowGrid = useMemo(() => {
    if (!windows) return []
    const rows = Math.floor(h / 0.5)
    const cols = Math.floor(w / 0.35)
    const items: { key: string; pos: [number, number, number]; lit: boolean }[] = []
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const hash = Math.sin((row + 1) * 12.9898 + (col + 1) * 78.233 + seed * 37.719) * 43758.5453
        const frac = hash - Math.floor(hash)
        items.push({
          key: `${row}-${col}`,
          pos: [
            -w / 2 + 0.25 + col * 0.35,
            -h / 2 + 0.35 + row * 0.5,
            d / 2 + 0.01,
          ],
          lit: frac > 0.36,
        })
      }
    }
    return items
  }, [w, d, h, seed, windows])

  return (
    <group position={[x, h / 2, z]}>
      <mesh material={mats.building} castShadow receiveShadow>
        <boxGeometry args={[w, h, d]} />
      </mesh>
      <mesh material={mats.chrome} position={[0, h / 2 + 0.03, 0]}>
        <boxGeometry args={[w + 0.05, 0.06, d + 0.05]} />
      </mesh>
      {windowGrid.map(win => (
        <mesh
          key={win.key}
          material={win.lit ? mats.windowGlow : mats.buildingLit}
          position={win.pos}
        >
          <boxGeometry args={[0.18, 0.22, 0.02]} />
        </mesh>
      ))}
    </group>
  )
}

// ─── Tree ────────────────────────────────────────────────────
function Tree({ x, z, mats }: { x: number; z: number; mats: ReturnType<typeof useMats> }) {
  return (
    <group position={[x, 0, z]}>
      <mesh material={mats.treeTrunk} position={[0, 0.2, 0]}>
        <cylinderGeometry args={[0.04, 0.06, 0.4, 6]} />
      </mesh>
      <mesh material={mats.tree} position={[0, 0.65, 0]}>
        <coneGeometry args={[0.22, 0.6, 7]} />
      </mesh>
      <mesh material={mats.tree} position={[0, 0.95, 0]}>
        <coneGeometry args={[0.16, 0.45, 7]} />
      </mesh>
    </group>
  )
}

// ─── Truck ────────────────────────────────────────────────────
function Truck({ mats, mouseRef }: {
  mats: ReturnType<typeof useMats>
  mouseRef: MutableRefObject<{ x: number; y: number }>
}) {
  const ref = useRef<THREE.Group>(null)
  const wheelsRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (!ref.current) return
    const t = state.clock.getElapsedTime()
    ref.current.position.y = 0.36 + Math.sin(t * 1.4) * 0.02
    ref.current.rotation.y += (mouseRef.current.x * 0.28 - ref.current.rotation.y) * 0.045
    ref.current.rotation.x += (mouseRef.current.y * 0.07 - ref.current.rotation.x) * 0.045
    if (wheelsRef.current) {
      wheelsRef.current.children.forEach(w => { w.rotation.z += 0.035 })
    }
  })

  const Wheel = ({ x, y, z }: { x: number; y: number; z: number }) => (
    <group position={[x, y, z]}>
      <mesh material={mats.tire}>
        <torusGeometry args={[0.26, 0.1, 10, 24]} />
      </mesh>
      <mesh material={mats.rim} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.17, 0.17, 0.11, 10]} />
      </mesh>
      {[0, 1, 2, 3, 4].map(i => (
        <mesh key={i} material={mats.rim} rotation={[0, 0, (i * Math.PI * 2) / 5]}>
          <boxGeometry args={[0.03, 0.3, 0.04]} />
        </mesh>
      ))}
    </group>
  )

  return (
    <group ref={ref} position={[0, 0.36, 0]}>
      {/* Trailer */}
      <mesh material={mats.truckBody} position={[0.65, 0.65, 0]} castShadow>
        <boxGeometry args={[2.4, 1.1, 1.0]} />
      </mesh>
      <mesh material={mats.chrome} position={[0.65, 1.21, 0]}>
        <boxGeometry args={[2.42, 0.04, 1.02]} />
      </mesh>
      <mesh material={mats.orange} position={[0.65, 0.12, 0.51]}>
        <boxGeometry args={[2.42, 0.07, 0.01]} />
      </mesh>
      <mesh material={mats.orange} position={[0.65, 0.12, -0.51]}>
        <boxGeometry args={[2.42, 0.07, 0.01]} />
      </mesh>

      {/* Cabin */}
      <mesh material={mats.truckCabin} position={[-1.0, 0.52, 0]} castShadow>
        <boxGeometry args={[0.75, 0.9, 0.98]} />
      </mesh>
      <mesh material={mats.glass} position={[-1.38, 0.68, 0]}>
        <boxGeometry args={[0.03, 0.5, 0.78]} />
      </mesh>
      <mesh material={mats.glass} position={[-1.0, 0.75, 0.5]}>
        <boxGeometry args={[0.45, 0.32, 0.03]} />
      </mesh>
      <mesh material={mats.glass} position={[-1.0, 0.75, -0.5]}>
        <boxGeometry args={[0.45, 0.32, 0.03]} />
      </mesh>
      <mesh material={mats.chrome} position={[-1.4, 0.18, 0]}>
        <boxGeometry args={[0.06, 0.2, 1.0]} />
      </mesh>
      <mesh material={mats.light} position={[-1.4, 0.5, 0.35]}>
        <boxGeometry args={[0.03, 0.14, 0.2]} />
      </mesh>
      <mesh material={mats.light} position={[-1.4, 0.5, -0.35]}>
        <boxGeometry args={[0.03, 0.14, 0.2]} />
      </mesh>
      <mesh material={mats.chrome} position={[-0.7, 1.2, 0.4]}>
        <cylinderGeometry args={[0.03, 0.03, 0.55, 6]} />
      </mesh>

      {/* Wheels */}
      <group ref={wheelsRef}>
        <Wheel x={-1.1} y={-0.1} z={0.57} />
        <Wheel x={-1.1} y={-0.1} z={-0.57} />
        <Wheel x={0.3}  y={-0.1} z={0.62} />
        <Wheel x={0.3}  y={-0.1} z={-0.62} />
        <Wheel x={1.0}  y={-0.1} z={0.62} />
        <Wheel x={1.0}  y={-0.1} z={-0.62} />
      </group>

      {/* Headlight glow */}
      <pointLight position={[-2.2, 0.55, 0]} color="#fff5d6" intensity={4.5} distance={6} />
    </group>
  )
}

// ─── Animated road dashes ─────────────────────────────────────
function RoadDashes() {
  const ref = useRef<THREE.InstancedMesh>(null)
  const dummy = useMemo(() => new THREE.Object3D(), [])
  const count = 20

  useFrame((state) => {
    if (!ref.current) return
    const t = state.clock.getElapsedTime()
    const spacing = 1.6
    const total = count * spacing
    for (let i = 0; i < count; i++) {
      const raw = (i * spacing + t * 2.2) % total
      const offset = raw - total / 2
      dummy.position.set(offset, 0, 0.002)
      dummy.updateMatrix()
      ref.current.setMatrixAt(i, dummy.matrix)
    }
    ref.current.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh ref={ref} args={[undefined, undefined, count]}>
      <planeGeometry args={[0.75, 0.07]} />
      <meshBasicMaterial color="#ffffff" transparent opacity={0.28} />
    </instancedMesh>
  )
}

// ─── Floating logistics icons ─────────────────────────────────
function FloatingObjects({ mats }: { mats: ReturnType<typeof useMats> }) {
  return (
    <>
      <Float speed={1.2} floatIntensity={0.45} rotationIntensity={0.35}>
        <group position={[-4.5, 1.85, -1]}>
          <mesh material={mats.truckBody} castShadow>
            <boxGeometry args={[0.55, 0.55, 0.55]} />
          </mesh>
          <mesh material={mats.orange} position={[0, 0, 0.285]}>
            <planeGeometry args={[0.55, 0.06]} />
          </mesh>
          <mesh material={mats.orange} position={[0, 0, 0.285]} rotation={[0, 0, Math.PI / 2]}>
            <planeGeometry args={[0.55, 0.06]} />
          </mesh>
        </group>
      </Float>

      <Float speed={0.85} floatIntensity={0.5} rotationIntensity={0.2}>
        <group position={[-5.4, 2.75, -0.5]} rotation={[0.1, 0.4, 0.15]}>
          <mesh material={mats.white}>
            <capsuleGeometry args={[0.08, 0.6, 4, 8]} />
          </mesh>
          <mesh material={mats.chrome} position={[0, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <boxGeometry args={[0.08, 0.95, 0.12]} />
          </mesh>
          <mesh material={mats.chrome} position={[0.28, 0.1, 0]}>
            <boxGeometry args={[0.06, 0.35, 0.08]} />
          </mesh>
        </group>
      </Float>

      <Float speed={1.4} floatIntensity={0.6} rotationIntensity={0.25}>
        <group position={[4.9, 2.35, -1]}>
          <mesh material={mats.orange} position={[0, 0.2, 0]}>
            <sphereGeometry args={[0.22, 12, 12]} />
          </mesh>
          <mesh material={mats.orange} position={[0, -0.1, 0]} rotation={[Math.PI, 0, 0]}>
            <coneGeometry args={[0.12, 0.35, 10]} />
          </mesh>
          <mesh material={mats.white} position={[0, 0.22, 0.18]}>
            <circleGeometry args={[0.08, 10]} />
          </mesh>
        </group>
      </Float>

      <Float speed={0.95} floatIntensity={0.35} rotationIntensity={0.7}>
        <group position={[5.4, 1.25, -0.5]}>
          <mesh material={mats.chrome}>
            <torusGeometry args={[0.25, 0.07, 8, 14]} />
          </mesh>
          <mesh material={mats.chrome}>
            <cylinderGeometry args={[0.1, 0.1, 0.14, 8]} />
          </mesh>
        </group>
      </Float>
    </>
  )
}

// ─── Full city scene ──────────────────────────────────────────
export default function CityScene({ mouseRef }: { mouseRef: MutableRefObject<{ x: number; y: number }> }) {
  const mats = useMats()

  return (
    <group>
      {/* Ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]} receiveShadow>
        <planeGeometry args={[44, 22]} />
        <primitive object={mats.pavement} />
      </mesh>

      {/* Road */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[44, 1.85]} />
        <primitive object={mats.road} />
      </mesh>

      {/* Road edge lines */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.002, 0.94]}>
        <planeGeometry args={[44, 0.045]} />
        <meshBasicMaterial color="#FF5C1A" transparent opacity={0.85} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.002, -0.94]}>
        <planeGeometry args={[44, 0.045]} />
        <meshBasicMaterial color="#FF5C1A" transparent opacity={0.85} />
      </mesh>

      {/* Animated dashes */}
      <group rotation={[-Math.PI / 2, 0, 0]}>
        <RoadDashes />
      </group>

      {/* Left skyline */}
      <Building x={-6.0} z={-3.5} w={1.6} d={1.4} h={4.2} mats={mats} seed={1} />
      <Building x={-4.2} z={-4.0} w={1.0} d={1.0} h={2.6} mats={mats} seed={2} />
      <Building x={-7.5} z={-2.8} w={1.2} d={1.2} h={5.5} mats={mats} seed={3} />
      <Building x={-5.0} z={-2.5} w={0.8} d={0.9} h={1.8} mats={mats} seed={4} />
      <Building x={-8.5} z={-4.0} w={1.4} d={1.3} h={3.4} mats={mats} seed={5} />

      {/* Right skyline */}
      <Building x={5.5} z={-3.5} w={1.5} d={1.4} h={3.8} mats={mats} seed={6} />
      <Building x={4.0} z={-4.2} w={1.0} d={1.0} h={5.0} mats={mats} seed={7} />
      <Building x={7.0} z={-3.0} w={1.3} d={1.2} h={2.5} mats={mats} seed={8} />
      <Building x={8.5} z={-4.5} w={1.6} d={1.5} h={6.0} mats={mats} seed={9} />
      <Building x={6.0} z={-2.2} w={0.7} d={0.8} h={1.6} mats={mats} seed={10} />

      {/* Trees */}
      <Tree x={-2.5} z={-1.6} mats={mats} />
      <Tree x={-3.8} z={-1.6} mats={mats} />
      <Tree x={2.5}  z={-1.6} mats={mats} />
      <Tree x={3.8}  z={-1.6} mats={mats} />
      <Tree x={-5.5} z={-1.5} mats={mats} />
      <Tree x={5.5}  z={-1.5} mats={mats} />

      {/* Street lamps */}
      {[-6, -3, 0, 3, 6].map(x => (
        <group key={x} position={[x, 0, -1.6]}>
          <mesh material={mats.chrome} position={[0, 0.75, 0]}>
            <cylinderGeometry args={[0.025, 0.025, 1.5, 5]} />
          </mesh>
          <mesh material={mats.chrome} position={[0.12, 1.45, 0]}>
            <cylinderGeometry args={[0.02, 0.02, 0.28, 5]} />
          </mesh>
          <pointLight position={[0.12, 1.4, 0]} color="#ffd080" intensity={1.2} distance={3.5} />
        </group>
      ))}

      {/* Truck */}
      <Truck mats={mats} mouseRef={mouseRef} />

      {/* Floating side elements */}
      <FloatingObjects mats={mats} />
    </group>
  )
}
