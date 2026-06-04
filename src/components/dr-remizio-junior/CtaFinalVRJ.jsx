import {
  buildWhatsAppUrl,
  contactLinks,
  whatsappMessages,
} from '../../config/site'
import { drRemizioJuniorContent } from '../../content/drRemizioJunior'

export default function CtaFinalVRJ() {
  return (
    <section className="vrj-cta-closing" aria-label="Chamada final para ação">
      <div className="vrj-cta-closing__container reveal">
        <div className="vrj-cta-closing__copy">
          <span className="vrj-kicker vrj-kicker--light">
            Acompanhamento clínico
          </span>
          <h2 className="vrj-cta-closing__headline">
            {drRemizioJuniorContent.closing.headlineStart}{' '}
            <em>{drRemizioJuniorContent.closing.headlineEmphasis}</em>.
          </h2>
          <p className="vrj-cta-closing__sub">
            {drRemizioJuniorContent.closing.subheadline}
          </p>
        </div>

        <div className="vrj-cta-closing__actions">
          <a
            href={buildWhatsAppUrl(whatsappMessages.closingInfo)}
            target="_blank"
            rel="noopener noreferrer"
            className="vrj-btn vrj-btn--primary"
            aria-label={drRemizioJuniorContent.closing.primaryCtaLabel}
          >
            {drRemizioJuniorContent.closing.primaryCtaLabel}
          </a>
          <a
            href={contactLinks.instagram.href}
            target="_blank"
            rel="noopener noreferrer"
            className="vrj-btn vrj-btn--secondary"
            aria-label={drRemizioJuniorContent.closing.secondaryCtaLabel}
          >
            {drRemizioJuniorContent.closing.secondaryCtaLabel}
          </a>
        </div>
      </div>
    </section>
  )
}
