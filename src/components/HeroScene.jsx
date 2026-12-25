import { useEffect, useRef } from 'react'
import { ridgeFar, ridgeFarCrest, ridgeMid, ridgeMidCrest, ridgeNear, ridgeNearCrest } from './ridges'

// Poussières de lumière : position (%), taille (px), durée (s), dérive (px), retard (s)
const MOTES = [
  [7, 26, 2.2, 42, 0.0],
  [14, 54, 1.5, 28, 0.8],
  [23, 18, 2.8, 36, 1.6],
  [31, 68, 1.9, 30, 0.4],
  [42, 12, 2.4, 44, 2.2],
  [51, 78, 1.6, 26, 1.1],
  [58, 38, 2.6, 38, 0.2],
  [66, 60, 2.0, 30, 1.9],
  [74, 22, 3.0, 40, 0.6],
  [82, 48, 1.7, 24, 2.6],
  [89, 30, 2.5, 34, 1.3],
  [95, 66, 2.1, 28, 0.9],
]

export default function HeroScene() {
  const stageRef = useRef(null)

  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    let targetX = 0
    let targetY = 0
    let currentX = 0
    let currentY = 0
    let frame = 0

    const draw = () => {
      currentX += (targetX - currentX) * 0.06
      currentY += (targetY - currentY) * 0.06
      stage.style.transform =
        `rotateX(${(-currentY * 2.4).toFixed(2)}deg) rotateY(${(currentX * 3.2).toFixed(2)}deg)` +
        ` translate3d(${(-currentX * 16).toFixed(1)}px, ${(-currentY * 10).toFixed(1)}px, 0)`
      if (Math.abs(targetX - currentX) > 0.0008 || Math.abs(targetY - currentY) > 0.0008) {
        frame = window.requestAnimationFrame(draw)
      } else {
        frame = 0
      }
    }

    const onMove = (event) => {
      targetX = event.clientX / Math.max(window.innerWidth, 1) - 0.5
      targetY = event.clientY / Math.max(window.innerHeight, 1) - 0.5
      if (!frame) frame = window.requestAnimationFrame(draw)
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div className="hero-scene pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <div className="hero-scene__sky" />
      <div className="hero-scene__sun" />

      <div ref={stageRef} className="hero-scene__stage">
        <div className="hero-ridge hero-ridge--far">
          <svg viewBox="0 0 1440 520" preserveAspectRatio="none" focusable="false">
            <path d={ridgeFar} />
            <path className="hero-ridge__crest" d={ridgeFarCrest} />
          </svg>
        </div>
        <div className="hero-ridge hero-ridge--mid">
          <svg viewBox="0 0 1440 520" preserveAspectRatio="none" focusable="false">
            <path d={ridgeMid} />
            <path className="hero-ridge__crest" d={ridgeMidCrest} />
          </svg>
        </div>
        <div className="hero-ridge hero-ridge--near">
          <svg viewBox="0 0 1440 520" preserveAspectRatio="none" focusable="false">
            <path d={ridgeNear} />
            <path className="hero-ridge__crest" d={ridgeNearCrest} />
          </svg>
        </div>
      </div>

      <div className="hero-scene__motes">
        {MOTES.map(([left, top, size, drift, delay], i) => (
          <span
            key={i}
            className="hero-mote"
            style={{
              left: `${left}%`,
              top: `${top}%`,
              width: `${size / 2}px`,
              height: `${size / 2}px`,
              '--mote-drift': `${drift}px`,
              animationDuration: `${16 + size * 3}s`,
              animationDelay: `${delay * 4}s`,
            }}
          />
        ))}
      </div>

      <div className="hero-scene__veil" />
      <div className="hero-scene__grain" />
      <div className="hero-scene__fade" />
    </div>
  )
}
