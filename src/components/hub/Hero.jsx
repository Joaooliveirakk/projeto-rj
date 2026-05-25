import { useEffect, useState } from 'react'
import heroImage from '../../../assets/images/fotohero.png'
import { hubHeroContent } from '../../content/hub'

export default function Hero() {
  const [scrollBlur, setScrollBlur] = useState(0)

  useEffect(() => {
    const updateScrollBlur = () => {
      const maxScroll = Math.max(window.innerHeight * 0.42, 1)
      const progress = Math.min(window.scrollY / maxScroll, 1)
      setScrollBlur(progress * 12)
    }

    updateScrollBlur()
    window.addEventListener('scroll', updateScrollBlur, { passive: true })
    window.addEventListener('resize', updateScrollBlur)

    return () => {
      window.removeEventListener('scroll', updateScrollBlur)
      window.removeEventListener('resize', updateScrollBlur)
    }
  }, [])

  return (
    <section
      className="hero"
      id="hero"
      aria-label="Hub RJ, ponto de entrada para conhecer a atuação de Remízio Júnior"
      style={{ '--hero-copy-blur': `${scrollBlur.toFixed(2)}px` }}
    >
      <div className="hero__bg" aria-hidden="true">
        <img src={heroImage} alt="" loading="eager" />
        <div className="hero__vignette" />
      </div>

      <div className="hero__content">
        <h1
          className="hero__headline"
          aria-label={`${hubHeroContent.headlineStart} ${hubHeroContent.headlineEmphasis}`}
        >
          <span className="hero__headline-line">{hubHeroContent.headlineStart}</span>
          <span className="hero__headline-line hero__headline-line--accent">
            {hubHeroContent.headlineEmphasis}
          </span>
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
