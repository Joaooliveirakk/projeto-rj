import { useState } from 'react'
import { rjAcademyContent } from '../../content/rjAcademy'
import { TextAnimate } from '../magicui/text-animate'

export default function AcademyHero() {
  const { hero } = rjAcademyContent
  const [videoLoaded, setVideoLoaded] = useState(false)
  const marqueeCards = [...hero.notificationCards, ...hero.notificationCards]

  return (
    <section className="acad-hero" id="hero" aria-label="RJ Academy - Apresentacao do curso">
      <div className="acad-hero__container">
        <div className="acad-hero__content">
          <div className="acad-hero__media">
            <div className="acad-hero__intro">
              <div
                className="acad-hero__lead"
                aria-label={hero.leadParts.map((part) => part.text).join('')}
              >
                {hero.leadParts.map((part, index) => (
                  <TextAnimate
                    key={`${part.text}-${index}`}
                    animation="blurIn"
                    as="span"
                    by="word"
                    delay={index * 0.06}
                    className={`acad-hero__lead-segment${part.highlight ? ' acad-hero__lead-highlight' : ''}`}
                    segmentClassName="acad-hero__lead-piece"
                    accessible={false}
                  >
                    {part.text}
                  </TextAnimate>
                ))}
              </div>
            </div>

            <div className="acad-hero__vsl">
              <div className="acad-hero__vsl-wrapper">
                <span className="acad-hero__vsl-kicker">{hero.vsl.kicker}</span>

                {!videoLoaded && hero.vsl.src && (
                  <button
                    className="acad-hero__vsl-facade"
                    onClick={() => setVideoLoaded(true)}
                    aria-label="Reproduzir video de apresentacao"
                  >
                    {hero.vsl.poster && (
                      <img
                        src={hero.vsl.poster}
                        alt=""
                        className="acad-hero__vsl-poster"
                        loading="eager"
                      />
                    )}
                    <span className="acad-hero__vsl-play" aria-hidden="true">
                      <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
                        <circle cx="28" cy="28" r="27" stroke="currentColor" strokeWidth="1.5" opacity="0.45" />
                        <path d="M23 19.5 39 28 23 36.5V19.5Z" fill="currentColor" />
                      </svg>
                    </span>
                  </button>
                )}

                {!hero.vsl.src && (
                  <div className="acad-hero__vsl-placeholder">
                    <span className="material-symbols-outlined" aria-hidden="true">
                      play_circle
                    </span>
                    <strong>{hero.vsl.placeholderTitle}</strong>
                    <p>{hero.vsl.placeholderText}</p>
                  </div>
                )}

                {videoLoaded && hero.vsl.type === 'iframe' && (
                  <iframe
                    src={hero.vsl.src}
                    className="acad-hero__vsl-iframe"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    title={hero.vsl.alt}
                  />
                )}

                {videoLoaded && hero.vsl.type === 'video' && (
                  <video
                    src={hero.vsl.src}
                    className="acad-hero__vsl-video"
                    controls
                    autoPlay
                    playsInline
                  >
                    <track kind="captions" />
                  </video>
                )}
              </div>
            </div>

            <div className="acad-hero__feedback">
              <span className="acad-hero__feedback-eyebrow">{hero.feedbackEyebrow}</span>

              <div className="acad-hero__feedback-marquee" aria-label="Feedbacks de alunos em destaque">
                <div className="acad-hero__feedback-track">
                  {marqueeCards.map((card, index) => (
                    <article
                      key={`${card.author}-${card.status}-${index}`}
                      className="acad-hero__feedback-card"
                    >
                      <div className="acad-hero__feedback-top">
                        <span className="acad-hero__feedback-status">
                          <span className="acad-hero__feedback-dot" aria-hidden="true" />
                          {card.status}
                        </span>
                        <span className="acad-hero__feedback-role">{card.role}</span>
                      </div>

                      <p className="acad-hero__feedback-message">"{card.message}"</p>

                      <div className="acad-hero__feedback-meta">
                        <strong>{card.author}</strong>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>

            <div className="acad-hero__actions">
              <a
                href={hero.primaryAction.href}
                className="acad-btn acad-btn--primary"
                aria-label={hero.primaryAction.label}
              >
                <span>{hero.primaryAction.label}</span>
              </a>
              <a
                href={hero.secondaryAction.href}
                className="acad-btn acad-btn--secondary"
                aria-label={hero.secondaryAction.label}
              >
                <span>{hero.secondaryAction.label}</span>
              </a>
            </div>

            <p className="acad-hero__microcopy">{hero.microcopy}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
