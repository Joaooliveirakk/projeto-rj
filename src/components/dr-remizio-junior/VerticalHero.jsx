import { TextAnimate } from '../magicui/text-animate'
import drDesktop from '../../../assets/images/dr1.png'
import { LightRays } from '@/components/ui/light-rays'
import {
  buildWhatsAppUrl,
  contactLinks,
  whatsappMessages,
} from '../../config/site'
import { drRemizioJuniorContent } from '../../content/drRemizioJunior'

export default function VerticalHero() {
  return (
    <section className="vrj-hero" aria-label="Introdução de Dr. Remízio Júnior">
      <div className="vrj-hero__bg" aria-hidden="true">
        <img src={drDesktop} alt="" loading="eager" />
      </div>
      <LightRays
        aria-hidden="true"
        className="vrj-light-rays vrj-light-rays--hero"
        count={6}
        color="rgba(255, 243, 214, 0.2)"
        blur={52}
        speed={18}
        length="72vh"
      />
      <div className="vrj-hero__vignette" aria-hidden="true" />

      <div className="vrj-hero__content">
        <span className="vrj-hero__badge">{drRemizioJuniorContent.hero.badge}</span>
        <TextAnimate
          animation="blurIn"
          as="h1"
          by="word"
          className="vrj-hero__headline"
          segmentClassName="vrj-hero__headline-item"
        >
          {drRemizioJuniorContent.hero.headline}
        </TextAnimate>
        <p className="vrj-hero__sub">{drRemizioJuniorContent.hero.subheadline}</p>
        <div className="vrj-hero__actions">
          <a
            href={buildWhatsAppUrl(whatsappMessages.heroSchedule)}
            target="_blank"
            rel="noopener noreferrer"
            className="vrj-btn vrj-btn--primary"
            aria-label={contactLinks.whatsappClinic.ariaLabel}
          >
            {contactLinks.whatsappClinic.label}
          </a>
        </div>
      </div>
    </section>
  )
}
