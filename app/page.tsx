import Image from 'next/image'
import Link from 'next/link'
import { ArrowDownRight, ArrowRight, ArrowUpRight } from 'lucide-react'
import { SiteHeader, type BrandLogo } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { StudioMotion } from '@/components/studio-motion'

const CONTACT = 'mailto:info@effycent.com?subject=Proyecto%20con%20Effycent'

const logo: BrandLogo = { src: '/effycent-logo.webp', alt: 'Effycent', width: 1080, height: 270 }

const nav = [
  { href: '#enfoque', label: 'Enfoque' },
  { href: '#productos', label: 'Productos' },
  { href: '/armigames', label: 'Armigames' },
]

const steps = [
  { title: 'Observamos lo que ya existe.', text: 'Antes de programar, entendemos cómo funciona hoy tu proceso.' },
  { title: 'Encontramos dónde se atasca.', text: 'Ubicamos el paso que hace perder tiempo o confunde a la gente.' },
  { title: 'Construimos algo más claro.', text: 'Diseñamos y programamos la herramienta que resuelve ese punto.' },
]

export default function Page() {
  return (
    <div className="page">
      <SiteHeader
        logo={logo}
        links={nav}
        cta={{ href: CONTACT, label: 'Escríbenos' }}
        homeHref="#inicio"
        homeLabel="Effycent, ir al inicio"
      />

      <main id="contenido">
        <StudioMotion>
          {/* HERO */}
          <section id="inicio" className="hero" aria-labelledby="hero-title">
            <div className="hero-bg" aria-hidden>
              <Image src="/effycent-hero.webp" alt="" fill priority quality={85} sizes="100vw" />
            </div>
            <p className="hero-place mono" data-hero-fade>Estudio de software · Quito, Ecuador</p>
            <h1 id="hero-title" className="hero-title">
              <span className="line" data-hero-line><span>Lo complejo</span></span>
              <span className="line" data-hero-line><span>lo hacemos <em>fácil.</em></span></span>
            </h1>
            <div className="hero-foot">
              <p className="hero-copy" data-hero-fade>
                Somos un estudio de software en Quito. Creamos FanxArena para eventos y Effyone para torneos.
                Si en tu empresa hay un proceso que se traba, lo convertimos en una herramienta clara.
              </p>
              <div className="hero-actions" data-hero-fade>
                <a className="button button-primary" href={CONTACT}>
                  Cuéntanos tu proyecto <ArrowUpRight size={18} aria-hidden />
                </a>
                <a className="button button-ghost" href="#productos">
                  Ver nuestros productos <ArrowDownRight size={18} aria-hidden />
                </a>
              </div>
            </div>
          </section>

          {/* ENFOQUE */}
          <section id="enfoque" className="section section-paper" aria-labelledby="approach-title">
            <div className="section-head">
              <div data-reveal>
                <span className="section-index mono"><b>01</b>Cómo trabajamos</span>
                <h2 id="approach-title" className="display-lg">Quitamos lo que estorba.</h2>
              </div>
              <p className="lead" data-reveal>
                La tecnología debería ayudarte a avanzar. Si te obliga a adaptarte a ella, está mal hecha.
              </p>
            </div>

            <div className="steps" data-steps>
              <span className="steps-rail" data-rail aria-hidden />
              <ol>
                {steps.map((step, index) => (
                  <li key={step.title} data-reveal>
                    <span className="step-number mono">0{index + 1}</span>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </li>
                ))}
              </ol>
            </div>

            <p className="story-text" data-reveal>
              Somos un grupo de amigos con muchos años de experiencia en programación. Trabajamos con la misma
              metodología y un mismo objetivo: crear herramientas digitales que ayuden a nuestros clientes a crecer en
              Ecuador y fuera del país.
            </p>
          </section>

          {/* PRODUCTOS */}
          <section id="productos" className="section section-ink" aria-labelledby="products-title">
            <div className="section-head">
              <div data-reveal>
                <span className="section-index mono"><b>02</b>Productos</span>
                <h2 id="products-title" className="display-lg">Lo que ya construimos.</h2>
              </div>
              <p className="lead" data-reveal>
                Vender entradas y organizar un torneo tienen muchos pasos. Estos son los productos que hicimos para
                ordenarlos.
              </p>
            </div>

            <article id="fanxarena" className="chapter" aria-labelledby="fanxarena-title">
              <figure className="chapter-media" data-sweep>
                <Image
                  src="/fanxarena.webp"
                  alt="Una persona pasa su pulsera por el lector de un torniquete a la entrada de un evento"
                  fill
                  quality={85}
                  sizes="(max-width: 900px) 100vw, 92vw"
                />
              </figure>
              <div className="chapter-body" data-reveal>
                <div>
                  <span className="chapter-index mono">01 · Ticketing y eventos</span>
                  <h3 id="fanxarena-title" className="display-md">FanxArena</h3>
                </div>
                <div className="chapter-text">
                  <p>Venta de entradas y acceso a eventos. Simple para quien organiza y memorable para quien asiste.</p>
                  <a className="text-link" href="https://fanxarena.com" target="_blank" rel="noreferrer">
                    Visitar FanxArena <ArrowUpRight size={18} aria-hidden />
                    <span className="sr-only">(se abre en una pestaña nueva)</span>
                  </a>
                </div>
              </div>
            </article>

            <article id="effyone" className="chapter" aria-labelledby="effyone-title">
              <figure className="chapter-media" data-sweep>
                <Image
                  src="/effyone-futbol7.webp"
                  alt="Partido nocturno de fútbol 7 con jugadores disputando el balón"
                  fill
                  quality={85}
                  sizes="(max-width: 900px) 100vw, 92vw"
                  style={{ objectPosition: 'center 62%' }}
                />
              </figure>
              <div className="chapter-body" data-reveal>
                <div>
                  <span className="chapter-index mono">02 · Torneos y gestión</span>
                  <h3 id="effyone-title" className="display-md">Effyone</h3>
                </div>
                <div className="chapter-text">
                  <p>Ordena cada fase de un torneo en una sola plataforma, para que la atención esté en la competencia.</p>
                  <a className="text-link" href="https://effyone.com" target="_blank" rel="noreferrer">
                    Visitar Effyone <ArrowUpRight size={18} aria-hidden />
                    <span className="sr-only">(se abre en una pestaña nueva)</span>
                  </a>
                </div>
              </div>
            </article>

            <article id="armigames" className="chapter" aria-labelledby="armigames-title">
              <figure className="chapter-media chapter-media-logo" data-sweep>
                <Image src="/armigames-logo.webp" alt="Logo de Armigames" width={600} height={506} sizes="420px" />
              </figure>
              <div className="chapter-body" data-reveal>
                <div>
                  <span className="chapter-index mono">03 · Videojuegos</span>
                  <h3 id="armigames-title" className="display-md">Armigames</h3>
                </div>
                <div className="chapter-text">
                  <p>
                    Nuestro estudio de videojuegos. Su primer juego, Kayfabe: Vida de Luchador, sale pronto para
                    Android y iPhone.
                  </p>
                  <Link className="text-link" href="/armigames">
                    Conoce Armigames <ArrowRight size={18} aria-hidden />
                  </Link>
                </div>
              </div>
            </article>
          </section>

          {/* CONTACTO */}
          <section id="contacto" className="section section-paper contact" aria-labelledby="contact-title">
            <span className="section-index mono"><b>03</b>Contacto</span>
            <h2 id="contact-title" className="display-lg" data-reveal>
              ¿Tienes un proceso que merece ser más fácil?
            </h2>
            <p className="lead" data-reveal>
              Cuéntanos qué quieres construir o qué se está trabando. Te respondemos por correo.
            </p>
            <a className="contact-link" href={CONTACT} data-reveal>
              info@effycent.com <ArrowUpRight aria-hidden />
            </a>
            <p className="microcopy">
              Cuéntanos a qué se dedica tu empresa y qué quieres resolver. Con eso podemos empezar.
            </p>
          </section>
        </StudioMotion>
      </main>

      <SiteFooter
        logo={logo}
        homeHref="#inicio"
        homeLabel="Effycent, volver arriba"
        links={[
          { href: '#enfoque', label: 'Enfoque' },
          { href: '#productos', label: 'Productos' },
          { href: '/armigames', label: 'Armigames' },
          { href: CONTACT, label: 'Contacto' },
        ]}
        legal={
          <>
            Effycent · Estudio de producto · Quito, Ecuador
            <br />
            RUC 1727394791001 · © 2026
          </>
        }
      />
    </div>
  )
}
