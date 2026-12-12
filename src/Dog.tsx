import { useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Mesh, Group } from 'three'

export function Dog() {
  const group = useRef<Group>(null!)
  const head = useRef<Group>(null!)
  const leftEar = useRef<Mesh>(null!)
  const rightEar = useRef<Mesh>(null!)
  const tail = useRef<Mesh>(null!)
  const { pointer } = useThree()

  useFrame((state) => {
    const t = state.clock.getElapsedTime()

    // Idle head bob and ear flop
    if (head.current) {
      head.current.rotation.y = Math.sin(t * 0.8) * 0.15
      head.current.rotation.x = Math.sin(t * 0.5) * 0.05
    }
    if (leftEar.current) leftEar.current.rotation.z = Math.sin(t * 2) * 0.1
    if (rightEar.current) rightEar.current.rotation.z = -Math.sin(t * 2.2) * 0.1

    // Tail wag
    if (tail.current) {
      tail.current.rotation.y = Math.sin(t * 4) * 0.4
    }

    // Soft mouse tracking on head
    if (head.current) {
      const targetY = pointer.x * 0.6
      const targetX = -pointer.y * 0.4
      head.current.rotation.y += (targetY - head.current.rotation.y) * 0.05
      head.current.rotation.x += (targetX - head.current.rotation.x) * 0.05
    }

    // Gentle body idle
    if (group.current) {
      group.current.position.y = Math.sin(t * 1.2) * 0.02
    }
  })

  return (
    <group ref={group} position={[0, -0.4, 0]}>
      {/* Body */}
      <mesh position={[0, 0.35, 0]} castShadow>
        <capsuleGeometry args={[0.28, 0.55, 8, 16]} />
        <meshStandardMaterial color="#f8f6f2" roughness={0.7} />
      </mesh>

      {/* Black patches on sides */}
      <mesh position={[-0.18, 0.3, 0.05]} rotation={[0, 0.3, 0]} castShadow>
        <sphereGeometry args={[0.22, 16, 16]} />
        <meshStandardMaterial color="#1a1a1a" roughness={0.6} />
      </mesh>
      <mesh position={[0.18, 0.3, 0.05]} rotation={[0, -0.3, 0]} castShadow>
        <sphereGeometry args={[0.22, 16, 16]} />
        <meshStandardMaterial color="#1a1a1a" roughness={0.6} />
      </mesh>

      {/* Chest white */}
      <mesh position={[0, 0.25, 0.2]} castShadow>
        <sphereGeometry args={[0.18, 16, 16]} />
        <meshStandardMaterial color="#ffffff" roughness={0.65} />
      </mesh>

      {/* Head group */}
      <group ref={head} position={[0, 0.85, 0.15]}>
        {/* Head */}
        <mesh castShadow>
          <sphereGeometry args={[0.28, 32, 32]} />
          <meshStandardMaterial color="#c4a574" roughness={0.65} />
        </mesh>

        {/* Black markings on head */}
        <mesh position={[0, 0.05, 0.05]} scale={[1.1, 0.9, 1]} castShadow>
          <sphereGeometry args={[0.18, 16, 16]} />
          <meshStandardMaterial color="#2c2416" roughness={0.6} />
        </mesh>

        {/* Muzzle */}
        <mesh position={[0, -0.08, 0.18]} castShadow>
          <sphereGeometry args={[0.14, 16, 16]} />
          <meshStandardMaterial color="#f5efe6" roughness={0.7} />
        </mesh>

        {/* Nose */}
        <mesh position={[0, -0.02, 0.28]} castShadow>
          <sphereGeometry args={[0.045, 16, 16]} />
          <meshStandardMaterial color="#111" roughness={0.4} />
        </mesh>

        {/* Eyes */}
        <mesh position={[-0.1, 0.06, 0.2]} castShadow>
          <sphereGeometry args={[0.035, 16, 16]} />
          <meshStandardMaterial color="#1a1a1a" />
        </mesh>
        <mesh position={[0.1, 0.06, 0.2]} castShadow>
          <sphereGeometry args={[0.035, 16, 16]} />
          <meshStandardMaterial color="#1a1a1a" />
        </mesh>
        {/* Eye highlights */}
        <mesh position={[-0.095, 0.07, 0.225]}>
          <sphereGeometry args={[0.012, 8, 8]} />
          <meshStandardMaterial color="#fff" />
        </mesh>
        <mesh position={[0.105, 0.07, 0.225]}>
          <sphereGeometry args={[0.012, 8, 8]} />
          <meshStandardMaterial color="#fff" />
        </mesh>

        {/* Ears */}
        <mesh ref={leftEar} position={[-0.22, 0.05, -0.02]} rotation={[0.2, 0, 0.8]} castShadow>
          <capsuleGeometry args={[0.06, 0.22, 4, 8]} />
          <meshStandardMaterial color="#8b6b3d" roughness={0.7} />
        </mesh>
        <mesh ref={rightEar} position={[0.22, 0.05, -0.02]} rotation={[0.2, 0, -0.8]} castShadow>
          <capsuleGeometry args={[0.06, 0.22, 4, 8]} />
          <meshStandardMaterial color="#8b6b3d" roughness={0.7} />
        </mesh>
      </group>

      {/* Front legs */}
      <mesh position={[-0.12, 0.05, 0.15]} castShadow>
        <capsuleGeometry args={[0.045, 0.25, 4, 8]} />
        <meshStandardMaterial color="#f8f6f2" />
      </mesh>
      <mesh position={[0.12, 0.05, 0.15]} castShadow>
        <capsuleGeometry args={[0.045, 0.25, 4, 8]} />
        <meshStandardMaterial color="#f8f6f2" />
      </mesh>

      {/* Back legs (sitting) */}
      <mesh position={[-0.14, 0.02, -0.12]} rotation={[0.4, 0, 0]} castShadow>
        <capsuleGeometry args={[0.05, 0.22, 4, 8]} />
        <meshStandardMaterial color="#f8f6f2" />
      </mesh>
      <mesh position={[0.14, 0.02, -0.12]} rotation={[0.4, 0, 0]} castShadow>
        <capsuleGeometry args={[0.05, 0.22, 4, 8]} />
        <meshStandardMaterial color="#f8f6f2" />
      </mesh>

      {/* Tail */}
      <mesh ref={tail} position={[0, 0.35, -0.35]} rotation={[0.3, 0, 0]} castShadow>
        <capsuleGeometry args={[0.03, 0.18, 4, 8]} />
        <meshStandardMaterial color="#f8f6f2" />
      </mesh>

      {/* Black harness */}
      <mesh position={[0, 0.45, 0.1]} rotation={[0.1, 0, 0]} castShadow>
        <torusGeometry args={[0.22, 0.025, 8, 16]} />
        <meshStandardMaterial color="#111" roughness={0.5} />
      </mesh>
      <mesh position={[0, 0.3, 0.15]} rotation={[0.2, 0, 0]} castShadow>
        <torusGeometry args={[0.18, 0.02, 8, 12]} />
        <meshStandardMaterial color="#111" roughness={0.5} />
      </mesh>
      {/* Harness straps */}
      <mesh position={[-0.15, 0.38, 0.05]} rotation={[0, 0.5, 0.8]} castShadow>
        <capsuleGeometry args={[0.015, 0.2, 4, 6]} />
        <meshStandardMaterial color="#111" />
      </mesh>
      <mesh position={[0.15, 0.38, 0.05]} rotation={[0, -0.5, -0.8]} castShadow>
        <capsuleGeometry args={[0.015, 0.2, 4, 6]} />
        <meshStandardMaterial color="#111" />
      </mesh>
    </group>
  )
}
