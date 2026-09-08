import { useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import BrainStress, { type BrainState } from './components/BrainStress'

export default function App() {
  const [state, setState] = useState<BrainState>('calm')
  const isStress = state === 'stress'

  return (
    <div style={{ position: 'fixed', inset: 0 }}>
      <Canvas
        camera={{ position: [0, 0.2, 4.2], fov: 50 }}
        dpr={[1, 2]}
        gl={{ antialias: true }}
      >
        <color attach="background" args={['#0a0a0a']} />
        <ambientLight intensity={0.4} />
        <directionalLight position={[3, 5, 2]} intensity={1.0} />
        <pointLight position={[-3, -2, -3]} intensity={0.4} color="#ffd0d0" />
        <BrainStress state={state} />
        <OrbitControls enablePan={false} minDistance={2.5} maxDistance={8} />
      </Canvas>

      <div
        style={{
          position: 'absolute',
          left: '50%',
          bottom: 32,
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 12,
          padding: '16px 20px',
          background: 'rgba(20, 20, 22, 0.75)',
          borderRadius: 12,
          backdropFilter: 'blur(8px)',
          border: '1px solid rgba(255, 255, 255, 0.08)',
        }}
      >
        <div style={{ fontSize: 13, opacity: 0.75, letterSpacing: 0.4 }}>
          State: <strong style={{ color: isStress ? '#ff6a6a' : '#7ec2ff' }}>{state.toUpperCase()}</strong>
        </div>
        <button
          onClick={() => setState(isStress ? 'calm' : 'stress')}
          style={{
            padding: '10px 18px',
            fontSize: 14,
            fontWeight: 600,
            color: '#fff',
            background: isStress ? '#3a3a40' : '#c0392b',
            border: 'none',
            borderRadius: 8,
            cursor: 'pointer',
            transition: 'background 200ms ease',
          }}
        >
          {isStress ? 'Return to calm' : 'Trigger stress'}
        </button>
      </div>

      <div
        style={{
          position: 'absolute',
          top: 20,
          left: 20,
          fontSize: 12,
          opacity: 0.5,
          letterSpacing: 0.5,
        }}
      >
        Applied Philosophy Lab — Brain / Stress model
      </div>
    </div>
  )
}
