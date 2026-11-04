'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'

type NavLink = { href: string; label: string }

export type BrandLogo = { src: string; alt: string; width: number; height: number; className?: string }

type SiteHeaderProps = {
  logo: BrandLogo
  links: NavLink[]
  cta: { href: string; label: string }
  homeHref?: string
  homeLabel: string
}

/** Shared header for every brand of the studio: logo left, nav centre, CTA right, accessible mobile menu. */
export function SiteHeader({ logo, links, cta, homeHref = '/', homeLabel }: SiteHeaderProps) {
  const [open, setOpen] = useState(false)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const navRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        buttonRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    navRef.current?.querySelector('a')?.focus()
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="site-header">
      <Link className={`brand ${logo.className ?? ''}`} href={homeHref} aria-label={homeLabel}>
        <Image src={logo.src} alt={logo.alt} width={logo.width} height={logo.height} priority />
      </Link>

      <nav className="desktop-nav" aria-label="Navegación principal">
        {links.map((link) => (
          <Link key={link.href} href={link.href}>{link.label}</Link>
        ))}
      </nav>

      <div className="header-actions">
        <a className="header-cta" href={cta.href}>{cta.label}</a>
        <button
          ref={buttonRef}
          type="button"
          className="menu-button"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={22} aria-hidden /> : <Menu size={22} aria-hidden />}
        </button>
      </div>

      <nav ref={navRef} id="mobile-nav" className="mobile-nav" aria-label="Menú" hidden={!open}>
        {links.map((link) => (
          <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}</Link>
        ))}
        <a href={cta.href} onClick={() => setOpen(false)}>{cta.label}</a>
      </nav>
    </header>
  )
}
