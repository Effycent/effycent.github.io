'use client'

import { useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

/**
 * Shared scroll choreography for every brand page of the studio.
 * One signature move only: a linear "turnstile" sweep that opens images
 * left to right. Everything else is a quiet fade-up. Reduced-motion users
 * get the static, fully visible page.
 */
export function StudioMotion({ children }: { children: React.ReactNode }) {
  const scope = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // Hero entrance
        gsap
          .timeline({ defaults: { ease: 'power4.out' } })
          .from('[data-hero-line] > span', { yPercent: 110, duration: 1, stagger: 0.09 })
          .from('[data-hero-fade]', { y: 18, autoAlpha: 0, duration: 0.7, stagger: 0.08 }, '-=0.6')

        // Rails draw across as their steps arrive
        gsap.utils.toArray<HTMLElement>('[data-steps]').forEach((steps) => {
          gsap.fromTo(
            steps.querySelector('[data-rail]'),
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: 'none',
              scrollTrigger: { trigger: steps, start: 'top 80%', end: 'top 35%', scrub: 0.8 },
            },
          )
        })

        // Quiet reveals
        gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
          gsap.from(el, {
            y: 24,
            autoAlpha: 0,
            duration: 0.7,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 86%', once: true },
          })
        })

        // Signature: turnstile sweep on every product image
        gsap.utils.toArray<HTMLElement>('[data-sweep]').forEach((el) => {
          gsap.fromTo(
            el,
            { clipPath: 'inset(0 100% 0 0)' },
            {
              clipPath: 'inset(0 0% 0 0)',
              duration: 0.8,
              ease: 'power3.inOut',
              // Start as soon as the frame peeks in, so the image is never waiting on the animation
              scrollTrigger: { trigger: el, start: 'top 95%', once: true },
            },
          )
        })
      })

      return () => mm.revert()
    },
    { scope },
  )

  return <div ref={scope}>{children}</div>
}
