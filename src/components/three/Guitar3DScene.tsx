import { useMemo, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Center, ContactShadows, OrbitControls } from '@react-three/drei'
import * as THREE from 'three'
import { playGuitarString } from '@/lib/audioSynth'

export interface GuitarStringDef {
  index: number
  name: string
  freq: number
  thickness: number
}

export const GUITAR_STRINGS: GuitarStringDef[] = [
  { index: 0, name: 'E2', freq: 82.41, thickness: 0.011 },
  { index: 1, name: 'A2', freq: 110.0, thickness: 0.0095 },
  { index: 2, name: 'D3', freq: 146.83, thickness: 0.0085 },
  { index: 3, name: 'G3', freq: 196.0, thickness: 0.0075 },
  { index: 4, name: 'B3', freq: 246.94, thickness: 0.0065 },
  { index: 5, name: 'E4', freq: 329.63, thickness: 0.0055 },
]

function createGuitarBodyShape() {
  const s = new THREE.Shape()
  s.moveTo(0, -1.05)
  s.bezierCurveTo(0.55, -1.05, 0.78, -0.68, 0.64, -0.32)
  s.bezierCurveTo(0.5, -0.06, 0.34, 0.05, 0.42, 0.28)
  s.bezierCurveTo(0.52, 0.58, 0.46, 0.85, 0.28, 0.82)
  s.bezierCurveTo(0.18, 0.78, 0.16, 0.54, 0.14, 0.45)
  s.lineTo(-0.14, 0.45)
  s.bezierCurveTo(-0.16, 0.56, -0.22, 0.92, -0.36, 0.95)
  s.bezierCurveTo(-0.54, 0.94, -0.54, 0.52, -0.44, 0.24)
  s.bezierCurveTo(-0.34, 0.02, -0.52, -0.08, -0.64, -0.32)
  s.bezierCurveTo(-0.78, -0.68, -0.55, -1.05, 0, -1.05)
  return s
}

function createPickguardShape() {
  const s = new THREE.Shape()
  s.moveTo(0.12, 0.4)
  s.bezierCurveTo(0.28, 0.32, 0.44, 0.06, 0.5, -0.32)
  s.bezierCurveTo(0.54, -0.58, 0.32, -0.82, 0.08, -0.78)
  s.bezierCurveTo(-0.08, -0.76, -0.2, -0.52, -0.18, -0.2)
  s.bezierCurveTo(-0.16, 0.08, -0.18, 0.3, -0.12, 0.4)
  s.closePath()
  return s
}

function StringMesh({
  def,
  pluckedAt,
  onPluck,
}: {
  def: GuitarStringDef
  pluckedAt: number
  onPluck: (def: GuitarStringDef) => void
}) {
  const meshRef = useRef<THREE.Mesh>(null)
  const [hovered, setHovered] = useState(false)
  const xPos = (def.index - 2.5) * 0.044

  useFrame(() => {
    if (!meshRef.current) return
    const elapsed = (performance.now() - pluckedAt) / 1000
    if (pluckedAt > 0 && elapsed < 1.3) {
      const amp = Math.exp(-elapsed * 3.4) * 0.016
      meshRef.current.position.x = xPos + Math.sin(elapsed * 72) * amp
    } else {
      meshRef.current.position.x = xPos
    }
  })

  return (
    <mesh
      ref={meshRef}
      position={[xPos, 0.65, 0.16]}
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
        onPluck(def)
      }}
    >
      <cylinderGeometry args={[def.thickness, def.thickness, 2.58, 10]} />
      <meshStandardMaterial
        color={hovered ? '#ffffff' : '#d4d4d8'}
        metalness={0.9}
        roughness={0.18}
        emissive={hovered ? '#ffffff' : '#000000'}
        emissiveIntensity={hovered ? 0.35 : 0}
      />
    </mesh>
  )
}

function GuitarModel({
  pluckedTimestamps,
  onPluck,
  autoRotate,
}: {
  pluckedTimestamps: Record<number, number>
  onPluck: (def: GuitarStringDef) => void
  autoRotate: boolean
}) {
  const rootRef = useRef<THREE.Group>(null)

  const bodyGeometry = useMemo(() => {
    const geom = new THREE.ExtrudeGeometry(createGuitarBodyShape(), {
      depth: 0.16,
      bevelEnabled: true,
      bevelThickness: 0.03,
      bevelSize: 0.03,
      bevelSegments: 4,
      curveSegments: 32,
    })
    geom.translate(0, 0, -0.08)
    return geom
  }, [])

  const pickguardGeometry = useMemo(() => {
    const geom = new THREE.ExtrudeGeometry(createPickguardShape(), {
      depth: 0.016,
      bevelEnabled: true,
      bevelThickness: 0.005,
      bevelSize: 0.005,
      bevelSegments: 2,
      curveSegments: 24,
    })
    geom.translate(0, 0, 0.105)
    return geom
  }, [])

  useFrame((state) => {
    if (rootRef.current && autoRotate) {
      rootRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.65) * 0.26 - 0.15
    }
  })

  const frets = Array.from({ length: 17 }, (_, i) => 0.42 + i * 0.086)
  const inlays = [2, 4, 6, 8, 11, 14]

  return (
    <Center>
      <group ref={rootRef} rotation={[0.08, -0.2, -0.32]} scale={0.95}>
        {/* Glossy Obsidian Guitar Body */}
        <mesh geometry={bodyGeometry} castShadow receiveShadow>
          <meshStandardMaterial color="#0b0b0d" roughness={0.14} metalness={0.25} />
        </mesh>

        {/* Crisp White Pickguard */}
        <mesh geometry={pickguardGeometry} receiveShadow>
          <meshStandardMaterial color="#f5f5f5" roughness={0.22} metalness={0.05} />
        </mesh>

        {/* Ebony Neck & Fretboard */}
        <mesh position={[0, 1.12, 0.06]} castShadow>
          <boxGeometry args={[0.25, 1.48, 0.08]} />
          <meshStandardMaterial color="#18181b" roughness={0.35} metalness={0.1} />
        </mesh>
        <mesh position={[0, 1.12, 0.115]} receiveShadow>
          <boxGeometry args={[0.26, 1.48, 0.028]} />
          <meshStandardMaterial color="#09090b" roughness={0.28} metalness={0.12} />
        </mesh>

        {/* Silver Frets & White Pearl Inlays */}
        {frets.map((y, idx) => (
          <group key={y}>
            <mesh position={[0, y, 0.132]}>
              <boxGeometry args={[0.255, 0.01, 0.012]} />
              <meshStandardMaterial color="#e4e4e7" metalness={0.92} roughness={0.15} />
            </mesh>
            {inlays.includes(idx) && (
              <mesh position={[0, y - 0.043, 0.13]} rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.018, 0.018, 0.006, 12]} />
                <meshStandardMaterial color="#fafafa" roughness={0.15} />
              </mesh>
            )}
          </group>
        ))}

        {/* Headstock + 6 Chrome Tuning Pegs */}
        <group position={[0.03, 2.02, 0.06]} rotation={[0.06, 0, -0.05]}>
          <mesh castShadow>
            <boxGeometry args={[0.3, 0.48, 0.075]} />
            <meshStandardMaterial color="#0b0b0d" roughness={0.16} metalness={0.24} />
          </mesh>
          {GUITAR_STRINGS.map((s) => (
            <group key={s.index} position={[-0.17, -0.14 + s.index * 0.065, 0]}>
              <mesh rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[0.012, 0.012, 0.1, 10]} />
                <meshStandardMaterial color="#e4e4e7" metalness={0.95} roughness={0.15} />
              </mesh>
              <mesh position={[-0.06, 0, 0]}>
                <boxGeometry args={[0.035, 0.035, 0.018]} />
                <meshStandardMaterial color="#fafafa" metalness={0.9} roughness={0.15} />
              </mesh>
            </group>
          ))}
        </group>

        {/* Bridge & Dual Silver/Black Pickups */}
        <mesh position={[0, -0.62, 0.13]} castShadow>
          <boxGeometry args={[0.36, 0.14, 0.045]} />
          <meshStandardMaterial color="#d4d4d8" metalness={0.92} roughness={0.18} />
        </mesh>

        {[-0.36, -0.16, 0.05].map((py, i) => (
          <group key={py} position={[0, py, 0.13]} rotation={[0, 0, i === 0 ? -0.12 : 0]}>
            <mesh>
              <boxGeometry args={[0.32, 0.075, 0.032]} />
              <meshStandardMaterial
                color={i === 1 ? '#18181b' : '#fafafa'}
                roughness={0.22}
                metalness={0.2}
              />
            </mesh>
          </group>
        ))}

        {/* Control Knobs */}
        {[
          [0.31, -0.45],
          [0.24, -0.62],
          [0.14, -0.76],
        ].map(([kx, ky], idx) => (
          <mesh key={idx} position={[kx, ky, 0.14]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.042, 0.046, 0.04, 18]} />
            <meshStandardMaterial color="#f4f4f5" roughness={0.25} metalness={0.3} />
          </mesh>
        ))}

        {/* 6 Interactive Clickable Strings */}
        {GUITAR_STRINGS.map((strDef) => (
          <StringMesh
            key={strDef.index}
            def={strDef}
            pluckedAt={pluckedTimestamps[strDef.index] ?? 0}
            onPluck={onPluck}
          />
        ))}
      </group>
    </Center>
  )
}

interface Guitar3DSceneProps {
  pluckedTimestamps: Record<number, number>
  onPluckString: (def: GuitarStringDef) => void
  autoRotate?: boolean
  className?: string
}

export function Guitar3DScene({
  pluckedTimestamps,
  onPluckString,
  autoRotate = true,
  className = 'h-72 w-full',
}: Guitar3DSceneProps) {
  const handlePluck = (def: GuitarStringDef) => {
    playGuitarString(def.freq)
    onPluckString(def)
  }

  return (
    <div className={className}>
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [0.35, 0.25, 4.4], fov: 40 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.9} />
        <directionalLight position={[4, 5, 5]} intensity={2.1} castShadow color="#ffffff" />
        <directionalLight position={[-4, -2, 3]} intensity={0.9} color="#d4d4d8" />

        <GuitarModel
          pluckedTimestamps={pluckedTimestamps}
          onPluck={handlePluck}
          autoRotate={autoRotate}
        />

        <ContactShadows
          position={[0, -1.55, 0]}
          opacity={0.4}
          scale={5}
          blur={2.4}
          far={3}
          color="#000000"
        />

        <OrbitControls enableZoom={false} enablePan={false} />
      </Canvas>
    </div>
  )
}
