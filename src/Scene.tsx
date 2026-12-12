import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment, ContactShadows } from '@react-three/drei'
import { Suspense } from 'react'
import { Dog } from './Dog'

function CameraDrift() {
  const { camera } = useThree()
  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    camera.position.x = Math.sin(t * 0.12) * 0.3
    camera.position.y = 1.2 + Math.sin(t * 0.18) * 0.08
    camera.lookAt(0, 0.4, 0)
  })
  return null
}

function Park() {
  return (
    <>
      {/* Grass */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]} receiveShadow>
        <planeGeometry args={[40, 40]} />
        <meshStandardMaterial color="#5a8f4a" roughness={0.9} />
      </mesh>

      {/* Distant path */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, -3]} receiveShadow>
        <planeGeometry args={[4, 20]} />
        <meshStandardMaterial color="#c4b89a" roughness={0.85} />
      </mesh>

      {/* Simple trees */}
      {[-8, -4, 4, 8].map((x, i) => (
        <group key={i} position={[x, 0, -6 - (i % 2) * 2]}>
          <mesh position={[0, 1.2, 0]} castShadow>
            <cylinderGeometry args={[0.15, 0.2, 2.4, 8]} />
            <meshStandardMaterial color="#5c4033" />
          </mesh>
          <mesh position={[0, 2.6, 0]} castShadow>
            <sphereGeometry args={[0.9, 16, 16]} />
            <meshStandardMaterial color="#3d6b35" roughness={0.8} />
          </mesh>
        </group>
      ))}
    </>
  )
}

export function Scene() {
  return (
    <Canvas
      shadows
      camera={{ position: [0, 1.2, 3.2], fov: 45 }}
      style={{ position: 'absolute', inset: 0 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true }}
    >
      <Suspense fallback={null}>
        <CameraDrift />
        <ambientLight intensity={0.5} />
        <directionalLight
          position={[5, 8, 3]}
          intensity={1.5}
          castShadow
          shadow-mapSize={[1024, 1024]}
          shadow-camera-far={20}
          shadow-camera-left={-8}
          shadow-camera-right={8}
          shadow-camera-top={8}
          shadow-camera-bottom={-8}
        />
        <hemisphereLight intensity={0.35} color="#fff8e7" groundColor="#4a7c3a" />

        <Dog />
        <Park />

        <ContactShadows position={[0, 0, 0]} opacity={0.35} scale={10} blur={2.5} far={4} />
        <Environment preset="park" />
      </Suspense>
    </Canvas>
  )
}
