import { Oswald } from 'next/font/google'

/** Display font for every Armigames page. */
export const oswald = Oswald({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-oswald',
  display: 'swap',
})
