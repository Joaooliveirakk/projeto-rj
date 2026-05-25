import foto from '../../../assets/images/dr1.png'
import {
  buildWhatsAppUrl,
  whatsappMessages,
} from '../../config/site'
import { drRemizioJuniorContent } from '../../content/drRemizioJunior'

export default function AboutVRJ() {
  return (
    <section className="vrj-about" aria-label="Sobre Dr. Remízio Júnior">
      <div className="vrj-about__container reveal">
        <div className="vrj-about__image">
          <img src={foto} alt="Dr. Remízio Júnior em atendimento" loading="lazy" />
        </div>

        <div className="vrj-about__content">
          <span className="vrj-kicker">{drRemizioJuniorContent.about.eyebrow}</span>

          <h2 className="vrj-about__title">
            {drRemizioJuniorContent.about.titleStart}{' '}
            <em>{drRemizioJuniorContent.about.titleEmphasis}</em>{' '}
            {drRemizioJuniorContent.about.titleEnd}
          </h2>

          <blockquote className="vrj-about__quote">
            {drRemizioJuniorContent.about.quote}
          </blockquote>

          <div className="vrj-about__body">
            {drRemizioJuniorContent.about.paragraphs.map((paragraph) => (
              <p className="vrj-about__text" key={paragraph}>
                {paragraph}
              </p>
            ))}
          </div>

          <div className="vrj-about__actions">
            <a
              href={buildWhatsAppUrl(whatsappMessages.aboutAssessment)}
              target="_blank"
              rel="noopener noreferrer"
              className="vrj-btn vrj-btn--primary"
            >
              Agendar avaliação no WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
