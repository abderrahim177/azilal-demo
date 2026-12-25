import { useCallback, useEffect, useRef, useState } from 'react'
import { heroSlides, ui } from '../data/content'
import { useLang } from '../i18n/LanguageProvider'
import { Arrow } from './Icons'

const AUTOPLAY_MS = 6000

export default function HeroSlider() {
  const { lang } = useLang()
  const t = ui[lang]
  const total = heroSlides.length
  const [index, setIndex] = useState(0)
  const [mounted, setMounted] = useState(() => new Set([0, 1 % heroSlides.length]))
  const [paused, setPaused] = useState(false)
  const startX = useRef(null)
  const dragX = useRef(0)

  const go = useCallback((delta) => {
    setIndex((current) => (current + delta + total) % total)
  }, [total])

  const goTo = useCallback((target) => {
    setIndex(((target % total) + total) % total)
  }, [total])

  // Ne télécharge que les photos utiles : la courante, la suivante, la précédente.
  useEffect(() => {
    setMounted((current) => {
      const wanted = [index, (index + 1) % total, (index - 1 + total) % total]
      const missing = wanted.filter((i) => !current.has(i))
      if (!missing.length) return current
      const next = new Set(current)
      missing.forEach((i) => next.add(i))
      return next
    })
  }, [index, total])

  useEffect(() => {
    if (paused) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const id = window.setInterval(() => setIndex((current) => (current + 1) % total), AUTOPLAY_MS)
    return () => window.clearInterval(id)
  }, [paused, total, index])

  const onPointerDown = (event) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return
    startX.current = event.clientX
    dragX.current = 0
  }

  const onPointerMove = (event) => {
    if (startX.current === null) return
    dragX.current = event.clientX - startX.current
  }

  const onPointerUp = () => {
    const delta = dragX.current
    startX.current = null
    dragX.current = 0
    if (Math.abs(delta) < 42) return
    const rtl = document.documentElement.dir === 'rtl'
    const forward = rtl ? delta > 0 : delta < 0
    go(forward ? 1 : -1)
  }

  const onKeyDown = (event) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      go(document.documentElement.dir === 'rtl' ? -1 : 1)
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault()
      go(document.documentElement.dir === 'rtl' ? 1 : -1)
    }
  }

  const active = heroSlides[index]

  return (
    <div
      className="group relative h-full w-full select-none overflow-hidden"
      role="region"
      aria-roledescription="carousel"
      aria-label={t.hero.carousel}
      tabIndex={0}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onKeyDown={onKeyDown}
    >
      {heroSlides.map((slide, i) => (
        <div
          key={slide.id}
          className={`slider-slide ${i === index ? 'is-active' : ''}`}
          aria-hidden={i !== index}
        >
          {mounted.has(i) && (
            <img
              src={slide.img}
              alt={slide[lang].name}
              loading={i === 0 ? 'eager' : 'lazy'}
              decoding="async"
              className="slider-img"
              draggable="false"
            />
          )}
        </div>
      ))}

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-night/80 via-night/10 to-night/25" />

      <span dir="ltr" className="pointer-events-none absolute end-3 top-3 rounded-full bg-night/45 px-2.5 py-1 text-[11px] font-medium tabular-nums text-cream/90 backdrop-blur-sm">
        {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
      </span>

      <div className="slider-arrows absolute inset-y-0 start-0 flex items-center ps-3">
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label={t.hero.prevSlide}
          className="grid h-10 w-10 place-items-center rounded-full border border-cream/35 bg-night/45 text-cream backdrop-blur transition hover:bg-accent hover:border-accent"
        >
          <Arrow className="h-4 w-4 rotate-180" />
        </button>
      </div>
      <div className="slider-arrows absolute inset-y-0 end-0 flex items-center pe-3">
        <button
          type="button"
          onClick={() => go(1)}
          aria-label={t.hero.nextSlide}
          className="grid h-10 w-10 place-items-center rounded-full border border-cream/35 bg-night/45 text-cream backdrop-blur transition hover:bg-accent hover:border-accent"
        >
          <Arrow className="h-4 w-4" />
        </button>
      </div>

      <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate display text-lg text-cream drop-shadow-sm sm:text-xl">{active[lang].name}</p>
          <p className="mt-0.5 truncate text-[11px] text-cream/75">{active[lang].place}</p>
          <p className="mt-1.5 truncate text-[10px] text-cream/50">{t.hero.photoCredit}</p>
        </div>
        <div className="flex shrink-0 items-center gap-1.5 pb-1">
          {heroSlides.map((slide, i) => (
            <button
              key={slide.id}
              type="button"
              aria-current={i === index}
              aria-label={`${t.hero.goToSlide} ${i + 1}`}
              onClick={() => goTo(i)}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                i === index ? 'w-6 bg-saffron' : 'w-1.5 bg-cream/45 hover:bg-cream/80'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
