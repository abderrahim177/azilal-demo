import { useEffect, useRef } from 'react'
import photo from '../assets/img/hero-atlas.webp'

export default function HeroPhoto({ alt, className = '' }) {
  const wrapRef = useRef(null)

  useEffect(() => {
    const el = wrapRef.current
    if (!el) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    let raf = 0
    const onScroll = () => {
      if (raf) return
      raf = window.requestAnimationFrame(() => {
        const r = el.getBoundingClientRect()
        const offset = (r.top + r.height / 2 - window.innerHeight / 2) / Math.max(window.innerHeight, 1)
        el.style.transform = `translate3d(0, ${(-offset * 22).toFixed(2)}px, 0) scale(1.06)`
        raf = 0
      })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) window.cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div className={`relative h-full w-full overflow-hidden ${className}`}>
      <div ref={wrapRef} className="absolute inset-0 will-change-transform">
        <img src={photo} alt={alt} className="hero-photo h-full w-full object-cover" />
      </div>
    </div>
  )
}
