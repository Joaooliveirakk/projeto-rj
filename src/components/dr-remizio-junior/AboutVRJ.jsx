import foto from '../../../assets/images/dr1.png'
import { drRemizioJuniorContent } from '../../content/drRemizioJunior'

export default function AboutVRJ() {
  return (
    <section className="vrj-about" aria-label="Sobre Dr. Remízio Júnior">
      <div className="vrj-about__container reveal">
        <div className="vrj-about__image">
          <img src={foto} alt="Dr. Remízio Júnior" loading="lazy" />
        </div>
        <div className="vrj-about__content">
          <span
            className="vrj-hero__badge"
            style={{ marginBottom: '1.25rem', color: 'var(--vrj-text-ghost)' }}
          >
            {drRemizioJuniorContent.about.eyebrow}
          </span>
          <h2 className="vrj-about__title">
            {drRemizioJuniorContent.about.titleStart}{' '}
            <em>{drRemizioJuniorContent.about.titleEmphasis}</em>{' '}
            {drRemizioJuniorContent.about.titleEnd}
          </h2>
          <p
            className="vrj-about__text"
            style={{
              fontSize: '1.25rem',
              color: 'var(--vrj-text-primary)',
              marginBottom: '2.5rem',
              fontStyle: 'italic',
            }}
          >
            {drRemizioJuniorContent.about.quote}
          </p>
          {drRemizioJuniorContent.about.paragraphs.map((paragraph) => (
            <p className="vrj-about__text" key={paragraph}>
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </section>
  )
}
