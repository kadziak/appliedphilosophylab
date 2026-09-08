import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export type BrainState = 'calm' | 'stress'

interface BrainStressProps {
  state?: BrainState
}

const AMYGDALA_COLOR_STRESS = new THREE.Color('#ff2a2a')
const AMYGDALA_COLOR_CALM = new THREE.Color('#8a3a3a')
const PFC_COLOR_CALM = new THREE.Color('#3aa0ff')
const PFC_COLOR_STRESS = new THREE.Color('#3a3a40')

export default function BrainStress({ state = 'calm' }: BrainStressProps) {
  const amygdalaGroupRef = useRef<THREE.Group>(null)
  const pfcMatRef = useRef<THREE.MeshStandardMaterial>(null)

  const amygdalaMat = useMemo(() => {
    const mat = new THREE.MeshStandardMaterial({
      color: AMYGDALA_COLOR_CALM.clone(),
      emissive: AMYGDALA_COLOR_CALM.clone(),
      emissiveIntensity: 0.15,
      roughness: 0.4,
      metalness: 0.05,
    })
    return mat
  }, [])

  const amygdalaColorTarget = useMemo(() => new THREE.Color(), [])
  const pfcColorTarget = useMemo(() => new THREE.Color(), [])

  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    const stress = state === 'stress'

    const group = amygdalaGroupRef.current
    if (group) {
      const pulse = 0.5 + 0.5 * Math.sin(t * 4.5)
      const targetScale = stress ? 1 + pulse * 0.35 : 1
      const nextScale = THREE.MathUtils.lerp(group.scale.x, targetScale, 0.1)
      group.scale.setScalar(nextScale)

      const targetEmissive = stress ? 0.6 + pulse * 1.4 : 0.15
      amygdalaMat.emissiveIntensity = THREE.MathUtils.lerp(
        amygdalaMat.emissiveIntensity,
        targetEmissive,
        0.08,
      )

      amygdalaColorTarget.copy(stress ? AMYGDALA_COLOR_STRESS : AMYGDALA_COLOR_CALM)
      amygdalaMat.color.lerp(amygdalaColorTarget, 0.05)
      amygdalaMat.emissive.lerp(amygdalaColorTarget, 0.05)
    }

    const pfcMat = pfcMatRef.current
    if (pfcMat) {
      pfcColorTarget.copy(stress ? PFC_COLOR_STRESS : PFC_COLOR_CALM)
      pfcMat.color.lerp(pfcColorTarget, 0.04)
      const targetPfcEmissive = stress ? 0 : 0.2
      pfcMat.emissiveIntensity = THREE.MathUtils.lerp(
        pfcMat.emissiveIntensity,
        targetPfcEmissive,
        0.04,
      )
      pfcMat.emissive.lerp(pfcColorTarget, 0.04)
    }
  })

  return (
    <group>
      {/* Brain shell — softly ellipsoidal */}
      <mesh scale={[1.15, 0.95, 1.3]}>
        <sphereGeometry args={[1.2, 64, 64]} />
        <meshStandardMaterial
          color="#e8b8b8"
          roughness={0.75}
          metalness={0.05}
        />
      </mesh>

      {/* Suggestion of the interhemispheric fissure */}
      <mesh scale={[0.01, 0.94, 1.28]} position={[0, 0, 0]}>
        <boxGeometry args={[1, 2.2, 2.6]} />
        <meshStandardMaterial color="#7a5252" roughness={0.9} />
      </mesh>

      {/* PFC cap — front section, fades from bright blue to dark grey under stress.
          Sphere cap defaults to the +Y pole; rotating -90° about X points it to +Z (front). */}
      <mesh
        position={[0, 0.08, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        scale={[1.16, 1.31, 0.96]}
      >
        <sphereGeometry
          args={[1.22, 64, 64, 0, Math.PI * 2, 0, Math.PI * 0.42]}
        />
        <meshStandardMaterial
          ref={pfcMatRef}
          color={PFC_COLOR_CALM}
          emissive={PFC_COLOR_CALM}
          emissiveIntensity={0.2}
          roughness={0.55}
          metalness={0.1}
          transparent
          opacity={0.9}
          side={THREE.DoubleSide}
          polygonOffset
          polygonOffsetFactor={-1}
        />
      </mesh>

      {/* Amygdalae — two small deep spheres, one per hemisphere; pulse red under stress */}
      <group ref={amygdalaGroupRef}>
        <mesh position={[0.28, -0.18, 0.1]} material={amygdalaMat}>
          <sphereGeometry args={[0.13, 32, 32]} />
        </mesh>
        <mesh position={[-0.28, -0.18, 0.1]} material={amygdalaMat}>
          <sphereGeometry args={[0.13, 32, 32]} />
        </mesh>
      </group>
    </group>
  )
}
