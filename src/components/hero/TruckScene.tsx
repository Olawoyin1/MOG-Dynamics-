import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import * as THREE from 'three'

// Procedural cargo truck built entirely from Three.js geometry
export default function TruckScene({ mouseX = 0, mouseY = 0 }: { mouseX?: number; mouseY?: number }) {
  const groupRef = useRef<THREE.Group>(null)
  const wheelsRef = useRef<THREE.Group>(null)
  const lightTrailRef = useRef<THREE.Mesh>(null)

  // Tire material
  const tireMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#1a1a1a', roughness: 0.9, metalness: 0.0 }),
    []
  )
  const rimMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#888888', roughness: 0.3, metalness: 0.9 }),
    []
  )
  const bodyMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#0d2a4a',
        roughness: 0.25,
        metalness: 0.7,
        envMapIntensity: 1.5,
      }),
    []
  )
  const cabinMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#071e35',
        roughness: 0.2,
        metalness: 0.8,
      }),
    []
  )
  const orangeMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#FF6B24', roughness: 0.3, metalness: 0.5, emissive: '#FF6B24', emissiveIntensity: 0.3 }),
    []
  )
  const glassMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#4a90d9',
        transparent: true,
        opacity: 0.4,
        roughness: 0.05,
        metalness: 0.1,
      }),
    []
  )
  const lightMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#fff9e0',
        emissive: '#fffae0',
        emissiveIntensity: 2.5,
      }),
    []
  )
  const tailLightMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#ff2200',
        emissive: '#ff2200',
        emissiveIntensity: 2.0,
      }),
    []
  )
  const chromeMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#c0c0c0',
        roughness: 0.05,
        metalness: 1.0,
      }),
    []
  )

  useFrame((state) => {
    const t = state.clock.getElapsedTime()

    if (groupRef.current) {
      // Subtle floating
      groupRef.current.position.y = Math.sin(t * 0.4) * 0.04

      // Mouse parallax
      const targetRotY = mouseX * 0.35
      const targetRotX = mouseY * 0.12
      groupRef.current.rotation.y += (targetRotY - groupRef.current.rotation.y) * 0.04
      groupRef.current.rotation.x += (targetRotX - groupRef.current.rotation.x) * 0.04
    }

    // Spin wheels
    if (wheelsRef.current) {
      wheelsRef.current.children.forEach((wheel) => {
        wheel.rotation.x += 0.025
      })
    }

    // Light trail pulse
    if (lightTrailRef.current) {
      const mat = lightTrailRef.current.material as THREE.MeshStandardMaterial
      mat.emissiveIntensity = 1.5 + Math.sin(t * 3) * 0.8
    }
  })

  const Wheel = ({ x, y, z }: { x: number; y: number; z: number }) => (
    <group position={[x, y, z]}>
      {/* Tire */}
      <mesh material={tireMat} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.38, 0.14, 16, 32]} />
      </mesh>
      {/* Rim */}
      <mesh material={rimMat} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.26, 0.26, 0.15, 12]} />
      </mesh>
      {/* Hubcap */}
      <mesh material={chromeMat} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.1, 0.1, 0.17, 6]} />
      </mesh>
      {/* Spokes */}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <mesh key={i} material={rimMat} rotation={[Math.PI / 2, 0, (i * Math.PI) / 3]}>
          <boxGeometry args={[0.04, 0.44, 0.06]} />
        </mesh>
      ))}
    </group>
  )

  return (
    <Float speed={0.5} rotationIntensity={0} floatIntensity={0.3}>
      <group ref={groupRef} position={[0, -0.4, 0]} scale={[1, 1, 1]}>

        {/* ─── TRAILER (cargo container) ─── */}
        {/* Main box */}
        <mesh material={bodyMat} position={[0.75, 0.9, 0]}>
          <boxGeometry args={[3.6, 1.6, 1.4]} />
        </mesh>
        {/* Roof ridge */}
        <mesh material={chromeMat} position={[0.75, 1.72, 0]}>
          <boxGeometry args={[3.65, 0.06, 1.42]} />
        </mesh>
        {/* Horizontal ribs */}
        {[-0.6, 0, 0.6, 1.2, 1.8, 2.3].map((x, i) => (
          <mesh key={i} material={chromeMat} position={[x, 0.9, 0]}>
            <boxGeometry args={[0.04, 1.65, 1.42]} />
          </mesh>
        ))}
        {/* Orange stripe */}
        <mesh material={orangeMat} position={[0.75, 0.56, 0.71]}>
          <boxGeometry args={[3.6, 0.1, 0.02]} />
        </mesh>
        <mesh material={orangeMat} position={[0.75, 0.56, -0.71]}>
          <boxGeometry args={[3.6, 0.1, 0.02]} />
        </mesh>
        {/* Rear doors */}
        <mesh material={bodyMat} position={[2.56, 0.9, 0.35]}>
          <boxGeometry args={[0.04, 1.6, 0.68]} />
        </mesh>
        <mesh material={bodyMat} position={[2.56, 0.9, -0.35]}>
          <boxGeometry args={[0.04, 1.6, 0.68]} />
        </mesh>
        {/* Rear door handles */}
        <mesh material={chromeMat} position={[2.59, 0.9, 0.05]}>
          <boxGeometry args={[0.04, 0.3, 0.04]} />
        </mesh>
        {/* Tail lights */}
        <mesh material={tailLightMat} position={[2.59, 1.2, 0.58]}>
          <boxGeometry args={[0.04, 0.2, 0.18]} />
        </mesh>
        <mesh material={tailLightMat} position={[2.59, 1.2, -0.58]}>
          <boxGeometry args={[0.04, 0.2, 0.18]} />
        </mesh>
        {/* Undercarriage frame */}
        <mesh material={chromeMat} position={[0.75, 0.08, 0]}>
          <boxGeometry args={[3.7, 0.08, 0.3]} />
        </mesh>

        {/* ─── CABIN (tractor unit) ─── */}
        {/* Main cabin body */}
        <mesh material={cabinMat} position={[-1.42, 0.68, 0]}>
          <boxGeometry args={[1.1, 1.2, 1.38]} />
        </mesh>
        {/* Cabin roof */}
        <mesh material={cabinMat} position={[-1.38, 1.3, 0]}>
          <boxGeometry args={[0.95, 0.12, 1.3]} />
        </mesh>
        {/* Sleeper box */}
        <mesh material={cabinMat} position={[-0.82, 0.95, 0]}>
          <boxGeometry args={[0.6, 0.72, 1.36]} />
        </mesh>
        {/* Windshield */}
        <mesh material={glassMat} position={[-1.9, 1.0, 0]}>
          <boxGeometry args={[0.04, 0.68, 1.1]} />
        </mesh>
        {/* Side windows */}
        <mesh material={glassMat} position={[-1.42, 1.08, 0.7]}>
          <boxGeometry args={[0.6, 0.42, 0.04]} />
        </mesh>
        <mesh material={glassMat} position={[-1.42, 1.08, -0.7]}>
          <boxGeometry args={[0.6, 0.42, 0.04]} />
        </mesh>
        {/* Door line */}
        <mesh material={chromeMat} position={[-1.08, 0.72, 0.7]}>
          <boxGeometry args={[0.6, 0.02, 0.04]} />
        </mesh>
        <mesh material={chromeMat} position={[-1.08, 0.72, -0.7]}>
          <boxGeometry args={[0.6, 0.02, 0.04]} />
        </mesh>
        {/* Headlights */}
        <mesh material={lightMat} position={[-1.96, 0.72, 0.5]}>
          <boxGeometry args={[0.04, 0.22, 0.28]} />
        </mesh>
        <mesh material={lightMat} position={[-1.96, 0.72, -0.5]}>
          <boxGeometry args={[0.04, 0.22, 0.28]} />
        </mesh>
        {/* Bumper */}
        <mesh material={chromeMat} position={[-1.96, 0.3, 0]}>
          <boxGeometry args={[0.08, 0.28, 1.4]} />
        </mesh>
        {/* Grille */}
        <mesh material={chromeMat} position={[-1.95, 0.52, 0]}>
          <boxGeometry args={[0.04, 0.42, 1.2]} />
        </mesh>
        {[-0.4, -0.2, 0, 0.2, 0.4].map((z, i) => (
          <mesh key={i} material={chromeMat} position={[-1.95, 0.52, z]}>
            <boxGeometry args={[0.05, 0.42, 0.04]} />
          </mesh>
        ))}
        {/* Orange stripe cabin */}
        <mesh material={orangeMat} position={[-1.42, 0.3, 0]}>
          <boxGeometry args={[1.12, 0.08, 1.4]} />
        </mesh>
        {/* Exhaust stacks */}
        <mesh material={chromeMat} position={[-0.9, 1.72, 0.55]}>
          <cylinderGeometry args={[0.045, 0.045, 0.85, 8]} />
        </mesh>
        <mesh material={chromeMat} position={[-0.9, 1.72, -0.55]}>
          <cylinderGeometry args={[0.045, 0.045, 0.85, 8]} />
        </mesh>
        {/* Exhaust caps */}
        <mesh material={chromeMat} position={[-0.9, 2.17, 0.55]}>
          <cylinderGeometry args={[0.07, 0.045, 0.08, 8]} />
        </mesh>
        <mesh material={chromeMat} position={[-0.9, 2.17, -0.55]}>
          <cylinderGeometry args={[0.07, 0.045, 0.08, 8]} />
        </mesh>
        {/* Air horn */}
        <mesh material={chromeMat} position={[-0.74, 1.95, 0.42]}>
          <cylinderGeometry args={[0.025, 0.025, 0.4, 6]} />
        </mesh>
        {/* Cabin light bar */}
        <mesh material={orangeMat} position={[-1.42, 1.38, 0]} ref={lightTrailRef}>
          <boxGeometry args={[0.9, 0.06, 1.3]} />
        </mesh>
        {/* Fuel tank */}
        <mesh material={chromeMat} position={[-0.65, 0.3, 0.75]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.18, 0.18, 0.9, 12]} />
        </mesh>
        <mesh material={chromeMat} position={[-0.65, 0.3, -0.75]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.18, 0.18, 0.9, 12]} />
        </mesh>

        {/* ─── CHASSIS ─── */}
        <mesh material={chromeMat} position={[0, 0.1, 0.52]}>
          <boxGeometry args={[5.5, 0.1, 0.12]} />
        </mesh>
        <mesh material={chromeMat} position={[0, 0.1, -0.52]}>
          <boxGeometry args={[5.5, 0.1, 0.12]} />
        </mesh>
        {/* Cross members */}
        {[-1.6, -0.3, 0.8, 1.9].map((x, i) => (
          <mesh key={i} material={chromeMat} position={[x, 0.1, 0]}>
            <boxGeometry args={[0.08, 0.1, 1.2]} />
          </mesh>
        ))}

        {/* ─── WHEELS ─── */}
        <group ref={wheelsRef}>
          {/* Front axle */}
          <Wheel x={-1.65} y={0.38} z={0.78} />
          <Wheel x={-1.65} y={0.38} z={-0.78} />
          {/* Drive axle 1 */}
          <Wheel x={0.3} y={0.38} z={0.9} />
          <Wheel x={0.3} y={0.38} z={-0.9} />
          {/* Drive axle 2 */}
          <Wheel x={1.1} y={0.38} z={0.9} />
          <Wheel x={1.1} y={0.38} z={-0.9} />
          {/* Trailer axle 1 */}
          <Wheel x={1.95} y={0.38} z={0.9} />
          <Wheel x={1.95} y={0.38} z={-0.9} />
          {/* Trailer axle 2 */}
          <Wheel x={2.4} y={0.38} z={0.9} />
          <Wheel x={2.4} y={0.38} z={-0.9} />
        </group>

        {/* ─── GROUND SHADOW ─── */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.37, 0]}>
          <planeGeometry args={[7, 2.5]} />
          <meshBasicMaterial color="#000000" transparent opacity={0.35} />
        </mesh>

        {/* ─── LIGHT BEAMS ─── */}
        <spotLight
          position={[-2.5, 1.5, 0]}
          angle={0.5}
          penumbra={0.8}
          intensity={4}
          color="#ffffff"
          distance={12}
          castShadow={false}
        />
      </group>
    </Float>
  )
}
