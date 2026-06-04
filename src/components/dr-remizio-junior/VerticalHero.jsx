import {
  buildWhatsAppUrl,
  contactLinks,
  whatsappMessages,
} from '../../config/site'
import { drRemizioJuniorContent } from '../../content/drRemizioJunior'
import heroLogoImage from '../../../mpd2ri69-Crie_uma_imagem_hiper-realista_e_202605191717.jpeg'

export default function VerticalHero() {
  const headlineParts = drRemizioJuniorContent.hero.headline.split(
    /(naturalidade|crit[^ ,.]+)/gi,
  )

  return (
    <section className="vrj-hero" aria-label="Introdução a Dr. Remízio Júnior">
      <div className="vrj-hero__media-shell" aria-hidden="true">
        <picture className="vrj-hero__picture">
          <img
            className="vrj-hero__image"
            src={heroLogoImage}
            alt=""
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
        </picture>

        <div className="vrj-hero__overlay" />
      </div>

      <div className="vrj-hero__content reveal">
        <div className="vrj-hero__copy">
          <span className="vrj-kicker vrj-hero__badge">
            {drRemizioJuniorContent.hero.badge}
          </span>

          <h1 className="vrj-hero__headline">
            {headlineParts.map((part, index) => {
              const normalized = part.toLowerCase()

              if (normalized === 'naturalidade' || normalized.startsWith('crit')) {
                return (
                  <span key={`${part}-${index}`} className="vrj-hero__headline-emphasis">
                    {part}
                  </span>
                )
              }

              return <span key={`${part}-${index}`}>{part}</span>
            })}
          </h1>

          <p className="vrj-hero__sub">
            {drRemizioJuniorContent.hero.subheadline}
          </p>

          <ul className="vrj-hero__highlights" aria-label="Destaques do acompanhamento">
            <li>Avaliação individual para compreender o caso antes de indicar qualquer abordagem.</li>
            <li>Planeamento facial orientado por proporção, expressão e naturalidade.</li>
            <li>Orientação clara sobre etapas, indicação e acompanhamento.</li>
          </ul>

          <div className="vrj-hero__actions">
            <a
              href={buildWhatsAppUrl(whatsappMessages.heroSchedule)}
              target="_blank"
              rel="noopener noreferrer"
              className="vrj-btn vrj-btn--hero-cta"
              aria-label={contactLinks.whatsappClinic.ariaLabel}
            >
              {contactLinks.whatsappClinic.label}
            </a>
          </div>

          <p className="vrj-hero__note">
            Acompanhamento clínico com escuta, planeamento e foco em resultados
            naturais, proporcionais e coerentes com cada rosto.
          </p>
        </div>
      </div>
    </section>
  )
}
