import type { Metadata, Viewport } from 'next'
import { SiteHeader, type BrandLogo } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { oswald } from '../fonts'
import '../armigames.css'

export const metadata: Metadata = {
  title: 'Política de privacidad de Kayfabe: Vida de Luchador | Armigames',
  description:
    'Qué datos usa Kayfabe: Vida de Luchador, para qué los usamos y cómo pedir acceso o eliminación. Publicado por Armigames, Ecuador.',
  alternates: { canonical: '/armigames/privacidad/' },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#0a0a0a',
}

const EMAIL = 'effycent.ia@gmail.com'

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

function Ext({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noreferrer">
      {children}
      <span className="sr-only"> (se abre en una pestaña nueva)</span>
    </a>
  )
}

export default function PrivacidadPage() {
  return (
    <div className={`page theme-ag ${oswald.variable}`}>
      <SiteHeader
        logo={headerLogo}
        links={[
          { href: '/armigames#juegos', label: 'Juegos' },
          { href: '/armigames#kayfabe', label: 'Kayfabe' },
          { href: '/', label: 'Effycent' },
        ]}
        cta={{ href: `mailto:${EMAIL}`, label: 'Contacto' }}
        homeHref="/armigames"
        homeLabel="Armigames, ir al inicio"
      />

      <main id="contenido">
        <header className="legal-hero">
          <p className="mono legal-kicker">Kayfabe: Vida de Luchador · Privacidad</p>
          <h1 className="display-lg">Política de privacidad de Kayfabe: Vida de Luchador</h1>
          <p className="mono legal-date">
            Última actualización: <time dateTime="2026-12-22">22 de diciembre de 2026</time>
          </p>
        </header>

        <article className="section section-paper legal-doc">
          <p className="legal-intro">
            Esta política explica qué datos usa el juego KAYFABE: Vida de Luchador (el “Juego”), publicado por
            Armigames, en Ecuador (“nosotros”). Cumplimos la Ley Orgánica de Protección de Datos Personales del Ecuador
            y las políticas de Google Play.
          </p>

          <section aria-labelledby="p1">
            <h2 id="p1"><span className="mono">01</span>No necesitas una cuenta</h2>
            <p>
              El Juego no te pide nombre real, correo, teléfono ni contraseña. Los nombres que escribes para tu personaje
              solo se usan dentro del Juego. Tu partida, tus Fichas y tus objetos se guardan en tu dispositivo.
            </p>
          </section>

          <section aria-labelledby="p2">
            <h2 id="p2"><span className="mono">02</span>Guardado en la nube (opcional)</h2>
            <p>
              Si inicias sesión en Google Play Juegos, una copia de tu progreso se guarda en tu propia cuenta de Google
              para que puedas recuperarla si cambias de celular o reinstalas el Juego. Esa copia la administra Google
              según su política de privacidad (
              <Ext href="https://policies.google.com/privacy">policies.google.com/privacy</Ext>). Nosotros no tenemos
              acceso a tu cuenta de Google.
            </p>
          </section>

          <section aria-labelledby="p3">
            <h2 id="p3"><span className="mono">03</span>Compras dentro del Juego</h2>
            <p>
              Los pagos los procesa Google Play. Nosotros nunca vemos ni guardamos tus datos de pago. Para validar las
              compras y que puedas restaurarlas usamos RevenueCat, Inc., que recibe un identificador anónimo generado por
              el Juego, el producto comprado, el precio, la fecha, el país de la tienda y el comprobante de la compra.
              Más información: <Ext href="https://www.revenuecat.com/privacy">revenuecat.com/privacy</Ext>.
            </p>
          </section>

          <section aria-labelledby="p4">
            <h2 id="p4"><span className="mono">04</span>Anuncios</h2>
            <p>El Juego muestra dos tipos de anuncios, entregados por Google AdMob y, cuando AdMob no tiene un anuncio disponible, por Unity Ads:</p>
            <ul>
              <li>Videos con recompensa: solo cuando tú eliges ver un video a cambio de una recompensa.</li>
              <li>Un anuncio corto cada 30 minutos de juego: aparece cuando no estás en medio de una acción.</li>
            </ul>
            <p>
              Para mostrar anuncios, medir su rendimiento y prevenir fraude, AdMob puede recoger el identificador de
              publicidad de tu dispositivo, tu dirección IP (de la que se deduce una ubicación aproximada), información
              del dispositivo e interacciones con los anuncios. Si estás en una región que lo exige, te pediremos tu
              consentimiento antes. Puedes restablecer o desactivar el identificador de publicidad en los ajustes de tu
              dispositivo. Más información:{' '}
              <Ext href="https://policies.google.com/technologies/ads">policies.google.com/technologies/ads</Ext>.
            </p>
            <p>
              Unity Ads (Unity Technologies) se usa como respaldo y puede recoger datos del mismo tipo: identificador de
              publicidad, dirección IP, información del dispositivo e interacciones con los anuncios, para mostrarlos,
              medirlos y prevenir fraude. Más información:{' '}
              <Ext href="https://unity.com/legal/game-player-and-app-user-privacy-policy">unity.com/legal/game-player-and-app-user-privacy-policy</Ext>.
            </p>
          </section>

          <section aria-labelledby="p5">
            <h2 id="p5"><span className="mono">05</span>Para qué usamos los datos</h2>
            <ul>
              <li>Entregarte lo que compraste y permitir que lo restaures.</li>
              <li>Mostrar anuncios y medir su funcionamiento.</li>
              <li>Guardar tu progreso en la nube si tú lo activas.</li>
              <li>Detectar fraude en compras.</li>
            </ul>
            <p>No vendemos tus datos. No creamos perfiles propios sobre ti. Los datos viajan cifrados.</p>
          </section>

          <section aria-labelledby="p6">
            <h2 id="p6"><span className="mono">06</span>Menores de edad</h2>
            <p>
              El Juego está dirigido a mayores de 13 años y contiene lucha, referencias a alcohol y medicamentos. No
              recopilamos conscientemente datos de menores de 13 años. Si crees que un menor nos dio datos, escríbenos y
              los eliminaremos.
            </p>
          </section>

          <section aria-labelledby="p7">
            <h2 id="p7"><span className="mono">07</span>Tus derechos</h2>
            <p>
              Puedes pedir acceso, rectificación, eliminación, oposición o portabilidad de tus datos escribiendo a{' '}
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>. Como el Juego no usa cuentas, para borrar los datos de compras
              necesitaremos el comprobante de compra de Google Play. Puedes borrar todos los datos de tu dispositivo
              desinstalando el Juego, y la copia en la nube desde tu cuenta de Google Play Juegos.
            </p>
          </section>

          <section aria-labelledby="p8">
            <h2 id="p8"><span className="mono">08</span>Conservación</h2>
            <p>
              Los registros de compras se conservan el tiempo que exigen la ley tributaria y las reglas de Google Play.
              Los datos del Juego en tu dispositivo se conservan hasta que los borras.
            </p>
          </section>

          <section aria-labelledby="p9">
            <h2 id="p9"><span className="mono">09</span>Cambios</h2>
            <p>
              Si cambiamos esta política, actualizaremos la fecha de arriba y, si el cambio es importante, te avisaremos
              dentro del Juego.
            </p>
          </section>

          <section aria-labelledby="p10">
            <h2 id="p10"><span className="mono">10</span>Contacto</h2>
            <p>
              Armigames · <a href={`mailto:${EMAIL}`}>{EMAIL}</a> · Ecuador
            </p>
          </section>
        </article>
      </main>

      <SiteFooter
        logo={footerLogo}
        homeHref="/armigames"
        homeLabel="Armigames, ir al inicio"
        links={[
          { href: '/armigames#juegos', label: 'Juegos' },
          { href: '/armigames#kayfabe', label: 'Kayfabe' },
          { href: '/', label: 'Effycent' },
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
