import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export default function RoadScene() {
  const dashesRef = useRef<THREE.InstancedMesh>(null)
  const trailRef = useRef<THREE.Mesh>(null)
  const count = 20

  const dummy = useMemo(() => new THREE.Object3D(), [])

  useFrame((state) => {
    const t = state.clock.getElapsedTime()

    if (dashesRef.current) {
      for (let i = 0; i < count; i++) {
        const speed = 0.8
        const spacing = 1.2
        const offset = ((i * spacing - t * speed) % (count * spacing)) - 2
        dummy.position.set(offset, 0, 0)
        dummy.updateMatrix()
        dashesRef.current.setMatrixAt(i, dummy.matrix)
      }
      dashesRef.current.instanceMatrix.needsUpdate = true
    }

    if (trailRef.current) {
      const mat = trailRef.current.material as THREE.MeshBasicMaterial
      mat.opacity = 0.15 + Math.sin(t * 2) * 0.05
    }
  })

  return (
    <group position={[0, -1.9, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      {/* Road surface */}
      <mesh receiveShadow>
        <planeGeometry args={[40, 4]} />
        <meshStandardMaterial color="#0a0a12" roughness={0.9} metalness={0} />
      </mesh>

      {/* Road edge lines */}
      <mesh position={[0, 1.85, 0.001]}>
        <planeGeometry args={[40, 0.06]} />
        <meshBasicMaterial color="#FF6B24" transparent opacity={0.8} />
      </mesh>
      <mesh position={[0, -1.85, 0.001]}>
        <planeGeometry args={[40, 0.06]} />
        <meshBasicMaterial color="#FF6B24" transparent opacity={0.8} />
      </mesh>

      {/* Center dashes */}
      <instancedMesh ref={dashesRef} args={[undefined, undefined, count]}>
        <planeGeometry args={[0.7, 0.07]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.5} />
      </instancedMesh>

      {/* Orange light trail under truck */}
      <mesh ref={trailRef} position={[0, 0, 0.002]}>
        <planeGeometry args={[8, 0.3]} />
        <meshBasicMaterial color="#FF6B24" transparent opacity={0.15} />
      </mesh>
    </group>
  )
}
