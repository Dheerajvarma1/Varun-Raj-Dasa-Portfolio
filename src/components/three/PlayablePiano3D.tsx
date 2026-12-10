import { useCallback, useEffect, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import * as THREE from 'three'
import {
  PIANO_KEY_STEP,
  PIANO_KEYS,
  WHITE_NOTES,
  type PianoKeyDef,
} from '@/data/instruments'
import { playPianoNote } from '@/lib/audioSynth'

function KeyMesh({
  keyDef,
  active,
  onTrigger,
}: {
  keyDef: PianoKeyDef
  active: boolean
  onTrigger: (k: PianoKeyDef) => void
}) {
  const pivotRef = useRef<THREE.Group>(null)
  const [hovered, setHovered] = useState(false)

  useFrame((_, delta) => {
    if (!pivotRef.current) return
    const targetRotX = active ? 0.12 : hovered ? 0.025 : 0
    pivotRef.current.rotation.x = THREE.MathUtils.lerp(
      pivotRef.current.rotation.x,
      targetRotX,
      Math.min(1, delta * 18)
    )
  })

  if (keyDef.isBlack) {
    return (
      <group position={[keyDef.x, 0.16, -0.34]} ref={pivotRef}>
        <mesh
          position={[0, 0, 0.48]}
          castShadow
          onPointerOver={(e) => {
            e.stopPropagation()
            setHovered(true)
            document.body.style.cursor = 'pointer'
          }}
          onPointerOut={() => {
            setHovered(false)
            document.body.style.cursor = 'auto'
          }}
          onPointerDown={(e) => {
            e.stopPropagation()
            onTrigger(keyDef)
          }}
        >
          <boxGeometry args={[0.23, 0.18, 0.98]} />
          <meshStandardMaterial
            color={active ? '#52525b' : hovered ? '#27272a' : '#0b0b0c'}
            roughness={0.22}
            metalness={0.18}
          />
        </mesh>
      </group>
    )
  }

  return (
    <group position={[keyDef.x, 0, -0.78]} ref={pivotRef}>
      <mesh
        position={[0, 0, 0.8]}
        castShadow
        receiveShadow
        onPointerOver={(e) => {
          e.stopPropagation()
          setHovered(true)
          document.body.style.cursor = 'pointer'
        }}
        onPointerOut={() => {
          setHovered(false)
          document.body.style.cursor = 'auto'
        }}
        onPointerDown={(e) => {
          e.stopPropagation()
          onTrigger(keyDef)
        }}
      >
        <boxGeometry args={[0.38, 0.18, 1.62]} />
        <meshStandardMaterial
          color={active ? '#d4d4d8' : hovered ? '#f4f4f5' : '#fafafa'}
          roughness={0.22}
          metalness={0.05}
        />
      </mesh>
    </group>
  )
}

interface PlayablePiano3DProps {
  activeNotes: Record<string, boolean>
  onPlayKey: (key: PianoKeyDef) => void
  className?: string
}

export function PlayablePiano3D({
  activeNotes,
  onPlayKey,
  className = 'h-72 w-full',
}: PlayablePiano3DProps) {
  const trigger = useCallback(
    (k: PianoKeyDef) => {
      playPianoNote(k.freq)
      onPlayKey(k)
    },
    [onPlayKey]
  )

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.repeat) return
      const tag = (e.target as HTMLElement | null)?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA') return
      const hit = PIANO_KEYS.find((k) => k.hotkey.toUpperCase() === e.key.toUpperCase())
      if (hit) trigger(hit)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [trigger])

  return (
    <div className={className}>
      <Canvas
        shadows="percentage"
        dpr={[1, 2]}
        camera={{ position: [0, 2.3, 2.75], fov: 38 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.9} />
        <directionalLight position={[3, 6, 4]} intensity={2.0} castShadow color="#ffffff" />
        <directionalLight position={[-4, 3, -2]} intensity={0.9} color="#e4e4e7" />

        <group position={[0, -0.08, 0.1]}>
          {/* Glossy Black Piano Keybed Frame */}
          <mesh position={[0, -0.14, 0]} receiveShadow castShadow>
            <boxGeometry args={[WHITE_NOTES.length * PIANO_KEY_STEP + 0.45, 0.18, 1.95]} />
            <meshStandardMaterial color="#09090b" roughness={0.16} metalness={0.3} />
          </mesh>
          {/* Rear Fallboard Lip */}
          <mesh position={[0, 0.18, -0.84]} castShadow>
            <boxGeometry args={[WHITE_NOTES.length * PIANO_KEY_STEP + 0.45, 0.46, 0.28]} />
            <meshStandardMaterial color="#111113" roughness={0.14} metalness={0.35} />
          </mesh>
          {/* Silver Decorative Strip */}
          <mesh position={[0, 0.16, -0.69]}>
            <boxGeometry args={[WHITE_NOTES.length * PIANO_KEY_STEP + 0.16, 0.025, 0.03]} />
            <meshStandardMaterial color="#e4e4e7" roughness={0.2} metalness={0.85} />
          </mesh>

          {PIANO_KEYS.map((keyDef) => (
            <KeyMesh
              key={keyDef.note}
              keyDef={keyDef}
              active={Boolean(activeNotes[keyDef.note])}
              onTrigger={trigger}
            />
          ))}
        </group>

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          minPolarAngle={Math.PI / 5}
          maxPolarAngle={Math.PI / 2.4}
          minAzimuthAngle={-0.55}
          maxAzimuthAngle={0.55}
        />
      </Canvas>
    </div>
  )
}
