import heroImage from '../../../assets/images/fotohero.png'
import { hubHeroContent } from '../../content/hub'
import { TextAnimate } from '../magicui/text-animate'

export default function Hero() {
  return (
    <section className="hero" id="hero" aria-label="Hero institucional do Universo RJ">
      <div className="hero__bg" aria-hidden="true">
        <img src={heroImage} alt="" loading="eager" />
        <div className="hero__vignette" />
      </div>

      <div className="hero__content">
        <h1
          className="hero__headline"
          aria-label={`${hubHeroContent.headlineStart} ${hubHeroContent.headlineEmphasis}`}
        >
          <TextAnimate
            animation="blurIn"
            as="span"
            by="word"
            className="hero__headline-line"
            segmentClassName="hero__headline-item"
            accessible={false}
          >
            {hubHeroContent.headlineStart}
          </TextAnimate>
          <TextAnimate
            animation="blurIn"
            as="span"
            by="word"
            delay={0.18}
            className="hero__headline-line hero__headline-line--accent"
            segmentClassName="hero__headline-item"
            accessible={false}
          >
            {hubHeroContent.headlineEmphasis}
          </TextAnimate>
        </h1>

        <p className="hero__sub">{hubHeroContent.subheadline}</p>

        <a
          href={hubHeroContent.primaryAction.href}
          className="hero__cta"
          aria-label={hubHeroContent.primaryAction.label}
        >
          <span>{hubHeroContent.primaryAction.label}</span>
        </a>
      </div>
    </section>
  )
}
