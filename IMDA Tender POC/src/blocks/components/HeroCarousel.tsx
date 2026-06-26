import { useState, useEffect, useCallback, useRef } from 'react'
import { Button } from '../../components/ui/Button'
import { assetUrl } from '../../lib/assets'
import type { BlockComponentProps, HeroCarouselBlock } from '../../lib/types'

export function HeroCarousel({ item }: BlockComponentProps) {
  const data = item as HeroCarouselBlock
  const slides = data.slides ?? []
  const autoInterval = data.autoplay_interval ?? 5000
  const [active, setActive] = useState(0)
  const timer = useRef<ReturnType<typeof setInterval> | null>(null)

  const startTimer = useCallback(() => {
    if (timer.current) clearInterval(timer.current)
    if (autoInterval > 0 && slides.length > 1) {
      timer.current = setInterval(
        () => setActive((a) => (a + 1) % slides.length),
        autoInterval
      )
    }
  }, [autoInterval, slides.length])

  useEffect(() => {
    startTimer()
    return () => { if (timer.current) clearInterval(timer.current) }
  }, [startTimer])

  const goTo = useCallback(
    (i: number) => {
      setActive((i + slides.length) % slides.length)
      startTimer()
    },
    [slides.length, startTimer]
  )

  if (!slides.length) return null

  const slide = slides[active]
  const slideNum = String(active + 1).padStart(2, '0')

  return (
    <section className="relative min-h-[82vh] flex items-center overflow-hidden bg-black">

      {/* Slide backgrounds — cross-fade */}
      {slides.map((s, i) => (
        <div
          key={i}
          aria-hidden
          className={`absolute inset-0 transition-opacity duration-700 ${i === active ? 'opacity-100' : 'opacity-0'}`}
          style={
            s.image
              ? { backgroundImage: `url(${assetUrl(s.image)})`, backgroundSize: 'cover', backgroundPosition: 'center' }
              : undefined
          }
        />
      ))}

      {/* Left-side gradient so text stays legible over any background */}
      <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/35 to-transparent" />

      {/* Slide content */}
      <div className="relative z-10 w-full px-12 lg:px-20 pb-24">
        <div className="max-w-xl">
          <h1 className="text-4xl md:text-5xl lg:text-[3.25rem] font-bold text-white leading-tight mb-5 font-heading">
            {slide.headline}
          </h1>
          {slide.subheading && (
            <p className="text-base md:text-lg text-white/85 mb-8 leading-relaxed">
              {slide.subheading}
            </p>
          )}
          {slide.cta_label && (
            <Button to={slide.cta_url ?? '#'} size="lg">
              {slide.cta_label}&nbsp;›
            </Button>
          )}
        </div>
      </div>

      {/* Prev arrow */}
      <button
        onClick={() => goTo(active - 1)}
        aria-label="Previous slide"
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 text-white/80 hover:text-white transition-colors text-4xl leading-none px-2"
      >
        ‹
      </button>

      {/* Next arrow */}
      <button
        onClick={() => goTo(active + 1)}
        aria-label="Next slide"
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 text-white/80 hover:text-white transition-colors text-4xl leading-none px-2"
      >
        ›
      </button>

      {/* Bottom nav: dots + slide number + scroll hint */}
      <div className="absolute bottom-0 left-0 right-0 z-20 flex flex-col items-center pb-5 gap-2">
        <div className="flex items-center gap-3">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`rounded-full transition-all duration-300 ${
                i === active
                  ? 'w-8 h-[6px] bg-white'
                  : 'w-[6px] h-[6px] bg-white/50 hover:bg-white/80'
              }`}
            />
          ))}
          <span className="text-white font-semibold text-sm tracking-wider ml-1">{slideNum}</span>
        </div>
        <p className="text-white/55 text-[11px] tracking-[0.2em] uppercase">Scroll for more</p>
      </div>
    </section>
  )
}
