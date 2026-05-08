import { LightRays } from '@/components/ui/light-rays'
import {
  buildWhatsAppUrl,
  contactLinks,
  whatsappMessages,
} from '../../config/site'
import { drRemizioJuniorContent } from '../../content/drRemizioJunior'

export default function CtaFinalVRJ() {
  return (
    <section className="vrj-cta-closing" aria-label="Ação final">
      <LightRays
        aria-hidden="true"
        className="vrj-light-rays vrj-light-rays--closing"
        count={4}
        color="rgba(196, 160, 82, 0.12)"
        blur={44}
        speed={20}
        length="24rem"
      />
      <div className="vrj-cta-closing__container reveal">
        <h2 className="vrj-cta-closing__headline">
          {drRemizioJuniorContent.closing.headlineStart}{' '}
          <em>{drRemizioJuniorContent.closing.headlineEmphasis}</em>.
        </h2>
        <p className="vrj-cta-closing__sub">
          {drRemizioJuniorContent.closing.subheadline}
        </p>

        <div className="vrj-hero__actions">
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
