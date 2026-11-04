import type { Metadata, Viewport } from 'next'
import Image from 'next/image'
import { ArrowDownRight, ArrowRight, ArrowUpRight } from 'lucide-react'
import { SiteHeader, type BrandLogo } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { StudioMotion } from '@/components/studio-motion'
import { ScreenshotCarousel, type Slide } from '@/components/screenshot-carousel'
import { oswald } from './fonts'
import './armigames.css'

export const metadata: Metadata = {
  title: 'Armigames | Estudio de videojuegos de Effycent',
  description:
    'Armigames es el estudio de videojuegos de Effycent en Quito. Nuestro primer juego, Kayfabe: Vida de Luchador, sale pronto para Android y iPhone.',
  alternates: { canonical: '/armigames/' },
  openGraph: {
    title: 'Armigames | Juegos hechos en Ecuador',
    description: 'El estudio de videojuegos de Effycent. Primer juego: Kayfabe: Vida de Luchador.',
    images: [{ url: '/armigames-logo.webp', width: 600, height: 506, alt: 'Logo de Armigames' }],
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#0a0a0a',
}

const NOTIFY =
  'mailto:info@effycent.com?subject=Kayfabe%20-%20Av%C3%ADsame%20cuando%20salga&body=Quiero%20saber%20cu%C3%A1ndo%20sale%20Kayfabe.%20Uso%3A%20Android%20%2F%20iPhone'

const headerLogo: BrandLogo = {
  src: '/armigames-shield.webp',
  alt: 'Armigames',
  width: 484,
  height: 400,
  className: 'brand-ag',
}
const footerLogo: BrandLogo = {
  src: '/armigames-logo.webp',
  alt: 'Armigames',
  width: 600,
  height: 506,
  className: 'brand-ag-full',
}

const nav = [
  { href: '#juegos', label: 'Juegos' },
  { href: '#kayfabe', label: 'Kayfabe' },
  { href: '/', label: 'Effycent' },
]

const slides: Slide[] = [
  {
    src: '/kayfabe/escuela.webp',
    title: 'La escuela',
    text: 'Empiezas como estudiante en una escuela de lucha de Quito.',
    alt: 'Escuela de lucha en pixel art: el profesor da indicaciones mientras los alumnos entrenan en el ring',
  },
  {
    src: '/kayfabe/entrada.webp',
    title: 'La entrada',
    text: 'Eliges tu música y tus efectos para salir al ring.',
    alt: 'Entrada al ring con pirotecnia mientras suena la música del luchador',
  },
  {
    src: '/kayfabe/campeon.webp',
    title: 'El título',
    text: 'Si ganas la lucha por el cinturón, eres el nuevo campeón.',
    alt: 'Confeti sobre el ring y el anuncio de nuevo campeón',
  },
  {
    src: '/kayfabe/celular.webp',
    title: 'El celular',
    text: 'Te escriben tu familia, tus amigos y promotores con ofertas.',
    alt: 'Bandeja de mensajes del celular del luchador',
  },
  {
    src: '/kayfabe/sin-seguro.webp',
    title: 'Las lesiones',
    text: 'Si tu empresa no cubre gastos médicos, decides cómo recuperarte.',
    alt: 'Decisión sin seguro médico: fisioterapia privada, centro de salud público o sobador del barrio',
  },
  {
    src: '/kayfabe/retiro.webp',
    title: 'El retiro',
    text: 'Te despides de tu público en el centro del ring.',
    alt: 'Ceremonia de retiro con el estadio lleno',
  },
  {
    src: '/kayfabe/legado.webp',
    title: 'El legado',
    text: 'Años después, eliges qué familiar sigue tus pasos.',
    alt: 'Pantalla de legado: elegir entre la hija, el sobrino o la sobrina',
  },
  {
    src: '/kayfabe/salon-fama.webp',
    title: 'El Salón de la Fama',
    text: 'Tu luchador queda en el ranking de leyendas.',
    alt: 'Salón de la Fama con el luchador El Cóndor de Plata',
  },
]

const howTo = [
  { title: 'Creas tu luchador.', text: 'Eliges su nombre de ring. A veces heredas la máscara de tu familia.' },
  { title: 'Decides cada mes.', text: 'Entrenas, luchas, contestas mensajes y resuelves lo que te pase fuera del ring.' },
  { title: 'Te retiras y alguien sigue.', text: 'Al final de tu carrera eliges qué familiar continúa en la lucha libre.' },
]

export default function ArmigamesPage() {
  return (
    <div className={`page theme-ag ${oswald.variable}`}>
      <SiteHeader
        logo={headerLogo}
        links={nav}
        cta={{ href: NOTIFY, label: 'Avísame' }}
        homeHref="#inicio"
        homeLabel="Armigames, ir al inicio"
      />

      <main id="contenido">
        <StudioMotion>
          {/* HERO */}
          <section id="inicio" className="hero" aria-labelledby="ag-title">
            <div className="hero-bg ag-hero-bg" aria-hidden />
            <div className="ag-hero-split">
              <div>
                <p className="hero-place mono" data-hero-fade>Estudio de videojuegos · Quito, Ecuador</p>
                <h1 id="ag-title" className="hero-title">
                  <span className="line" data-hero-line><span>Juegos hechos</span></span>
                  <span className="line" data-hero-line><span>en <em>Ecuador.</em></span></span>
                </h1>
              </div>
              <Image
                className="ag-hero-logo"
                src="/armigames-logo.webp"
                alt="Logo de Armigames"
                width={600}
                height={506}
                priority
                sizes="(max-width: 900px) 200px, 320px"
                data-hero-fade
              />
            </div>
            <div className="hero-foot">
              <p className="hero-copy" data-hero-fade>
                Armigames es el estudio de videojuegos de Effycent. Nuestro primer juego es Kayfabe: Vida de Luchador,
                un simulador de lucha libre para celular que sale pronto en Android y iPhone.
              </p>
              <div className="hero-actions" data-hero-fade>
                <a className="button button-primary" href="#kayfabe">
                  Ver Kayfabe <ArrowDownRight size={18} aria-hidden />
                </a>
                <a className="button button-ghost" href={NOTIFY}>
                  Avísame cuando salga <ArrowUpRight size={18} aria-hidden />
                </a>
              </div>
            </div>
          </section>

          {/* JUEGOS */}
          <section id="juegos" className="section section-ink" aria-labelledby="games-title">
            <div className="section-head">
              <div data-reveal>
                <span className="section-index mono"><b>01</b>Juegos</span>
                <h2 id="games-title" className="display-lg">Nuestros juegos.</h2>
              </div>
              <p className="lead" data-reveal>Cada juego que publiquemos aparecerá aquí.</p>
            </div>

            <article className="chapter" aria-labelledby="game-kayfabe-title">
              <figure className="chapter-media kf-panel" data-sweep>
                <div className="kf-lockup" aria-hidden>
                  <span className="kf-name">KAYFABE</span>
                  <span className="kf-sub">VIDA DE LUCHADOR</span>
                </div>
                <Image
                  className="kf-icon"
                  src="/kayfabe/icon.webp"
                  alt="Ícono de Kayfabe: una máscara de lucha libre roja y dorada"
                  width={640}
                  height={640}
                  sizes="(max-width: 900px) 40vw, 300px"
                />
              </figure>
              <div className="chapter-body" data-reveal>
                <div>
                  <span className="chapter-index mono">01 · Simulador de lucha libre · Próximamente</span>
                  <h3 id="game-kayfabe-title" className="display-md">Kayfabe: Vida de Luchador</h3>
                </div>
                <div className="chapter-text">
                  <p>
                    Creas un luchador a los 18 años y llevas su carrera mes a mes, desde una escuela de lucha en Quito
                    hasta el retiro.
                  </p>
                  <a className="text-link" href="#kayfabe">
                    Ver el juego <ArrowDownRight size={18} aria-hidden />
                  </a>
                </div>
              </div>
            </article>

            <article className="chapter" aria-labelledby="game-next-title">
              <figure className="chapter-media ag-soon" aria-hidden>
                <span className="mono">02 · Próximo juego</span>
              </figure>
              <div className="chapter-body" data-reveal>
                <div>
                  <span className="chapter-index mono">02 · Sin anunciar</span>
                  <h3 id="game-next-title" className="display-md">Próximo juego</h3>
                </div>
                <div className="chapter-text">
                  <p>Todavía no lo anunciamos. Si quieres enterarte primero, escríbenos.</p>
                  <a className="text-link" href={NOTIFY}>
                    Avísame <ArrowUpRight size={18} aria-hidden />
                  </a>
                </div>
              </div>
            </article>
          </section>

          {/* KAYFABE */}
          <section id="kayfabe" className="section section-paper" aria-labelledby="kayfabe-title">
            <div className="section-head ag-kayfabe-head">
              <div data-reveal>
                <span className="section-index mono"><b>02</b>Kayfabe: Vida de Luchador</span>
                <h2 id="kayfabe-title" className="display-lg">La carrera de un luchador, de los 18 años al retiro.</h2>
                <p className="lead ag-kayfabe-lead">
                  Cada mes eliges qué hacer: entrenar, luchar, publicar en redes o pasar tiempo con tu gente. Las
                  luchas se ven en pixel art y el público reacciona a lo que haces en el ring.
                </p>
              </div>
              <ul className="facts" data-reveal aria-label="Ficha del juego">
                <li><span>Género</span><span>Simulador de lucha libre</span></li>
                <li><span>Plataformas</span><span>Android y iPhone</span></li>
                <li><span>Estado</span><span>Próximamente</span></li>
                <li><span>Precio</span><span>Gratis, con compras opcionales</span></li>
                <li><span>Edad</span><span>13+</span></li>
              </ul>
            </div>

            <ScreenshotCarousel slides={slides} label="Capturas de Kayfabe" />
          </section>

          {/* CÓMO SE JUEGA + COMPRAS */}
          <section className="section section-ink" aria-labelledby="howto-title">
            <div className="section-head">
              <div data-reveal>
                <span className="section-index mono"><b>03</b>Cómo se juega</span>
                <h2 id="howto-title" className="display-lg">Tres etapas.</h2>
              </div>
              <p className="lead" data-reveal>Una partida es una carrera completa. Cuando termina, puedes empezar otra vida.</p>
            </div>

            <div className="steps" data-steps>
              <span className="steps-rail" data-rail aria-hidden />
              <ol>
                {howTo.map((step, index) => (
                  <li key={step.title} data-reveal>
                    <span className="step-number mono">0{index + 1}</span>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="section-head ag-shop" id="compras">
              <div data-reveal>
                <span className="section-index mono"><b>04</b>Compras</span>
                <h2 className="display-md">Qué se puede comprar.</h2>
                <p className="lead">
                  Kayfabe es gratis. Lo que compras es estético: entradas, máscaras, cinturones y animaciones de remate.
                </p>
              </div>
              <ul className="facts" data-reveal aria-label="Reglas de compras">
                <li><span>Títulos, luchas e historia</span><span>Se ganan jugando</span></li>
                <li><span>Cajas sorpresa</span><span>No hay</span></li>
                <li><span>Videos con recompensa</span><span>Solo si decides verlos</span></li>
                <li><span>Anuncio corto</span><span>Uno cada 30 minutos de juego</span></li>
                <li><span>Partida guardada</span><span>En tu celular y en Google Play Juegos</span></li>
              </ul>
            </div>
          </section>

          {/* CONTACTO */}
          <section id="contacto" className="section section-paper contact" aria-labelledby="ag-contact-title">
            <span className="section-index mono"><b>05</b>Lanzamiento</span>
            <h2 id="ag-contact-title" className="display-lg" data-reveal>¿Quieres saber cuándo sale Kayfabe?</h2>
            <p className="lead" data-reveal>Escríbenos y te avisamos cuando esté en Google Play y App Store.</p>
            <a className="contact-link" href={NOTIFY} data-reveal>
              info@effycent.com <ArrowUpRight aria-hidden />
            </a>
            <p className="microcopy">Cuéntanos si usas Android o iPhone. Solo te escribimos para avisarte.</p>
          </section>
        </StudioMotion>
      </main>

      <SiteFooter
        logo={footerLogo}
        homeHref="#inicio"
        homeLabel="Armigames, volver arriba"
        links={[
          { href: '#juegos', label: 'Juegos' },
          { href: '#kayfabe', label: 'Kayfabe' },
          { href: '/', label: 'Effycent' },
          { href: NOTIFY, label: 'Contacto' },
          { href: '/armigames/privacidad', label: 'Privacidad' },
        ]}
        legal={
          <>
            Armigames · Estudio de videojuegos de Effycent
            <br />
            Quito, Ecuador · © 2026
          </>
        }
      />
    </div>
  )
}
