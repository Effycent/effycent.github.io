'use client'

import Image from 'next/image'
import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'

export type Slide = { src: string; alt: string; title: string; text: string }

/**
 * Click-driven carousel: arrows, dots, keyboard arrows and native swipe on touch.
 * Page scroll stays vertical; the track only moves when the visitor asks it to.
 */
export function ScreenshotCarousel({ slides, label }: { slides: Slide[]; label: string }) {
  const trackRef = useRef<HTMLUListElement>(null)
  const [index, setIndex] = useState(0)
  const [atEnd, setAtEnd] = useState(false)

  const update = useCallback(() => {
    const track = trackRef.current
    if (!track) return
    const first = track.children[0] as HTMLElement | undefined
    if (!first) return
    const step = first.offsetWidth + parseFloat(getComputedStyle(track).columnGap || '0')
    setIndex(Math.min(slides.length - 1, Math.round(track.scrollLeft / step)))
    setAtEnd(track.scrollLeft + track.clientWidth >= track.scrollWidth - 4)
  }, [slides.length])

  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    update()
    track.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      track.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [update])

  const goTo = (target: number) => {
    const track = trackRef.current
    if (!track) return
    const clamped = Math.max(0, Math.min(slides.length - 1, target))
    const slide = track.children[clamped] as HTMLElement
    setIndex(clamped) // immediate feedback; the scroll listener corrects it once scrolling settles
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    // The track is position:relative, so offsetLeft is measured from its padding edge.
    const padding = parseFloat(getComputedStyle(track).paddingLeft || '0')
    track.scrollTo({ left: slide.offsetLeft - padding, behavior: reduce ? 'auto' : 'smooth' })
  }

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      goTo(index + 1)
    }
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      goTo(index - 1)
    }
  }

  return (
    <div className="carousel" role="region" aria-roledescription="carrusel" aria-label={label}>
      <div className="carousel-bar">
        <p className="carousel-count mono" aria-hidden>
          {String(index + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
        </p>
        <div className="carousel-controls">
          <button type="button" onClick={() => goTo(index - 1)} disabled={index === 0} aria-label="Captura anterior">
            <ArrowLeft size={20} aria-hidden />
          </button>
          <button type="button" onClick={() => goTo(index + 1)} disabled={atEnd} aria-label="Siguiente captura">
            <ArrowRight size={20} aria-hidden />
          </button>
        </div>
      </div>

      <ul ref={trackRef} className="carousel-track" tabIndex={0} onKeyDown={onKeyDown} aria-label="Capturas">
        {slides.map((slide, i) => (
          <li key={slide.src} className="carousel-slide" aria-roledescription="diapositiva" aria-label={`${i + 1} de ${slides.length}`}>
            <figure>
              <div className="phone">
                <Image src={slide.src} alt={slide.alt} width={750} height={1624} sizes="(max-width: 600px) 70vw, 260px" />
              </div>
              <figcaption>
                <strong>{slide.title}</strong>
                <span>{slide.text}</span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>

      <div className="carousel-dots">
        {slides.map((slide, i) => (
          <button
            key={slide.src}
            type="button"
            aria-label={`Ir a la captura ${i + 1}: ${slide.title}`}
            aria-current={i === index}
            onClick={() => goTo(i)}
          />
        ))}
      </div>

      <p className="sr-only" aria-live="polite">
        Captura {index + 1} de {slides.length}: {slides[index]?.title}
      </p>
    </div>
  )
}
