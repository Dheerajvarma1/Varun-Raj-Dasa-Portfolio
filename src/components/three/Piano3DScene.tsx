import { Component, Suspense, useMemo, useRef, type ReactNode } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Center, ContactShadows, OrbitControls, useGLTF } from '@react-three/drei'
import * as THREE from 'three'

class CanvasErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) return this.props.fallback
    return this.props.children
  }
}

function GrandPianoModel({ autoRotate = true }: { autoRotate?: boolean }) {
  const { scene } = useGLTF('/models/grand-piano.glb')
  const groupRef = useRef<THREE.Group>(null)

  const monochromeScene = useMemo(() => {
    const cloned = scene.clone(true)

    // Normalize scale so any real-world meter scale fits neatly in ~2.6 units
    const box = new THREE.Box3().setFromObject(cloned)
    const size = new THREE.Vector3()
    box.getSize(size)
    const maxDim = Math.max(size.x, size.y, size.z) || 1
    const scaleFactor = 2.6 / maxDim
    cloned.scale.setScalar(scaleFactor)

    cloned.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        const mesh = obj as THREE.Mesh
        mesh.castShadow = true
        mesh.receiveShadow = true

        const orig = Array.isArray(mesh.material) ? mesh.material[0] : mesh.material
        const baseColor =
          orig && 'color' in orig && orig.color instanceof THREE.Color
            ? orig.color
            : new THREE.Color('#181818')

        // Convert to pure black/white monochrome luminance preserving ebony vs ivory keys
        const lum = 0.299 * baseColor.r + 0.587 * baseColor.g + 0.114 * baseColor.b
        const isLight = lum > 0.52
        const monoColor = isLight
          ? new THREE.Color().setScalar(Math.min(0.96, Math.max(0.84, lum)))
          : new THREE.Color().setScalar(Math.max(0.05, Math.min(0.22, lum * 0.6)))

        mesh.material = new THREE.MeshStandardMaterial({
          color: monoColor,
          roughness: isLight ? 0.25 : 0.18,
          metalness: isLight ? 0.1 : 0.28,
        })
      }
    })

    return cloned
  }, [scene])

  useFrame((state) => {
    if (groupRef.current && autoRotate) {
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 1.1) * 0.035
    }
  })

  return (
    <group ref={groupRef}>
      <Center>
        <primitive object={monochromeScene} rotation={[0.06, -0.55, 0]} />
      </Center>
    </group>
  )
}

interface Piano3DSceneProps {
  className?: string
  autoRotate?: boolean
}

export function Piano3DScene({ className = 'h-72 w-full', autoRotate = true }: Piano3DSceneProps) {
  return (
    <div className={className}>
      <CanvasErrorBoundary
        fallback={
          <div className="flex h-full items-center justify-center rounded-xl border border-border bg-muted/30 font-mono text-xs text-muted-foreground">
            3D Grand Piano Preview
          </div>
        }
      >
        <Canvas
          shadows="percentage"
          dpr={[1, 2]}
          camera={{ position: [2.4, 1.85, 2.7], fov: 38 }}
          gl={{ antialias: true, alpha: true }}
        >
          <ambientLight intensity={0.85} />
          <directionalLight position={[4, 6, 4]} intensity={2.2} castShadow color="#ffffff" />
          <directionalLight position={[-4, 3, -3]} intensity={1.1} color="#e4e4e7" />
          <spotLight position={[0, 5, 2]} angle={0.45} penumbra={0.8} intensity={1.4} color="#ffffff" />

          <Suspense fallback={null}>
            <GrandPianoModel autoRotate={autoRotate} />
            <ContactShadows
              position={[0, -0.82, 0]}
              opacity={0.45}
              scale={6}
              blur={2.2}
              far={2.5}
              color="#000000"
            />
          </Suspense>

          <OrbitControls
            enableZoom={false}
            enablePan={false}
            autoRotate={autoRotate}
            autoRotateSpeed={0.95}
            minPolarAngle={Math.PI / 6}
            maxPolarAngle={Math.PI / 2.1}
          />
        </Canvas>
      </CanvasErrorBoundary>
    </div>
  )
}

useGLTF.preload('/models/grand-piano.glb')
