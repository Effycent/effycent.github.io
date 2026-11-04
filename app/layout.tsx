import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Archivo, JetBrains_Mono } from 'next/font/google'
import { SmoothScroll } from '@/components/smooth-scroll'
import './globals.css'

const archivo = Archivo({
  subsets: ['latin'],
  axes: ['wdth'],
  style: ['normal', 'italic'],
  variable: '--font-archivo',
  display: 'swap',
})

const mono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://effycent.com'),
  title: 'Effycent | Estudio de software en Quito, Ecuador',
  description:
    'Estudio de producto en Quito. Creamos FanxArena y Effyone, y diseñamos herramientas digitales a medida. Escríbenos a info@effycent.com.',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'es_EC',
    siteName: 'Effycent',
    title: 'Effycent | Lo complejo lo hacemos fácil',
    description: 'Estudio de software en Quito. Creamos FanxArena, Effyone y Armigames.',
    images: [{ url: '/fanxarena.png', width: 1584, height: 672, alt: 'Acceso a un evento con pulsera en un torniquete' }],
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon.ico',
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#0e0f0f',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className={`${archivo.variable} ${mono.variable}`}>
      <body className="antialiased">
        <a className="skip-link" href="#contenido">Saltar al contenido</a>
        <SmoothScroll />
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
