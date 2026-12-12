import { Component, useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { RoundedBox } from '@react-three/drei'
import * as THREE from 'three'

const COLS = 10
const ROWS = 6

function useCellTexture() {
  return useMemo(() => {
    const W = 1024
    const H = 640
    const c = document.createElement('canvas')
    c.width = W
    c.height = H
    const g = c.getContext('2d')
    g.fillStyle = '#0A1F55'
    g.fillRect(0, 0, W, H)
    const gap = 8
    const cw = (W - gap * (COLS + 1)) / COLS
    const ch = (H - gap * (ROWS + 1)) / ROWS
    for (let r = 0; r < ROWS; r++) {
      for (let col = 0; col < COLS; col++) {
        const x = gap + col * (cw + gap)
        const y = gap + r * (ch + gap)
        const grad = g.createLinearGradient(x, y, x + cw, y + ch)
        grad.addColorStop(0, '#1D4FB8')
        grad.addColorStop(1, '#0B2A6F')
        g.fillStyle = grad
        g.fillRect(x, y, cw, ch)
        g.strokeStyle = 'rgba(200, 214, 245, 0.18)'
        g.lineWidth = 2
        for (let b = 1; b <= 3; b++) {
          const bx = x + (cw * b) / 4
          g.beginPath()
          g.moveTo(bx, y + 4)
          g.lineTo(bx, y + ch - 4)
          g.stroke()
        }
      }
    }
    const tex = new THREE.CanvasTexture(c)
    tex.colorSpace = THREE.SRGBColorSpace
    tex.anisotropy = 4
    return tex
  }, [])
}

function useGlowTexture() {
  return useMemo(() => {
    const S = 256
    const c = document.createElement('canvas')
    c.width = S
    c.height = S
    const g = c.getContext('2d')
    const grad = g.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2)
    grad.addColorStop(0, 'rgba(242,183,5,0.75)')
    grad.addColorStop(0.4, 'rgba(242,183,5,0.25)')
    grad.addColorStop(1, 'rgba(242,183,5,0)')
    g.fillStyle = grad
    g.fillRect(0, 0, S, S)
    const tex = new THREE.CanvasTexture(c)
    tex.colorSpace = THREE.SRGBColorSpace
    return tex
  }, [])
}

function Panel() {
  const group = useRef(null)
  const pointer = useRef({ x: 0, y: 0 })
  const invalidate = useThree((s) => s.invalidate)
  const cells = useCellTexture()
  const glow = useGlowTexture()

  // Track the cursor across the whole window so the panel turns toward it.
  useEffect(() => {
    const onMove = (e) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1
      invalidate()
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [invalidate])

  useEffect(
    () => () => {
      cells.dispose()
      glow.dispose()
    },
    [cells, glow],
  )

  useFrame(() => {
    const g = group.current
    if (!g) return
    const tx = -0.32 + pointer.current.y * 0.28
    const ty = pointer.current.x * 0.5
    g.rotation.x += (tx - g.rotation.x) * 0.06
    g.rotation.y += (ty - g.rotation.y) * 0.06
    if (Math.abs(tx - g.rotation.x) > 0.0005 || Math.abs(ty - g.rotation.y) > 0.0005) invalidate()
  })

  return (
    <>
      <mesh position={[0, 0, -0.9]}>
        {/* visible frustum at z=-0.9 is ~5.3 × 4.0 units; keep the glow inside it so no edge shows */}
        <planeGeometry args={[3.9, 3.9]} />
        <meshBasicMaterial map={glow} transparent depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} />
      </mesh>
      <group ref={group} rotation={[-0.32, 0, 0]}>
        <RoundedBox args={[3.24, 2.06, 0.09]} radius={0.035} smoothness={3}>
          <meshStandardMaterial color="#C9CED6" metalness={0.75} roughness={0.32} />
        </RoundedBox>
        <mesh position={[0, 0, 0.047]}>
          <planeGeometry args={[3.1, 1.92]} />
          <meshStandardMaterial map={cells} metalness={0.35} roughness={0.22} />
        </mesh>
      </group>
    </>
  )
}

class GLBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { failed: false }
  }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  componentDidCatch() {
    this.props.onError?.()
  }
  render() {
    return this.state.failed ? null : this.props.children
  }
}

export default function SolarPanel3D({ onError }) {
  return (
    <GLBoundary onError={onError}>
      <Canvas
        className="!absolute inset-0"
        frameloop="demand"
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 5.4], fov: 35 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener('webglcontextlost', () => onError?.(), { once: true })
        }}
      >
        <ambientLight intensity={0.9} />
        <directionalLight position={[3, 4, 5]} intensity={2.2} color="#FFE7A8" />
        <directionalLight position={[-4, -1, 2]} intensity={0.6} color="#9FB6FF" />
        <Panel />
      </Canvas>
    </GLBoundary>
  )
}
