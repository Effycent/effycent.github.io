import Image from 'next/image'
import Link from 'next/link'
import type { BrandLogo } from '@/components/site-header'

type SiteFooterProps = {
  logo: BrandLogo
  homeHref: string
  homeLabel: string
  links: { href: string; label: string }[]
  legal: React.ReactNode
}

/** Shared footer: logo, links and legal line in the same three-column grid for every brand. */
export function SiteFooter({ logo, homeHref, homeLabel, links, legal }: SiteFooterProps) {
  return (
    <footer className="site-footer">
      <Link className={`brand ${logo.className ?? ''}`} href={homeHref} aria-label={homeLabel}>
        <Image src={logo.src} alt={logo.alt} width={logo.width} height={logo.height} />
      </Link>
      <nav aria-label="Pie de página">
        {links.map((link) => (
          <Link key={link.href} href={link.href}>{link.label}</Link>
        ))}
      </nav>
      <p className="legal">{legal}</p>
    </footer>
  )
}
