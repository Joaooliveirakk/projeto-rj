import SectionHeader from './SectionHeader'

export default function AboutAuthor({ section }) {
  return (
    <section className="autor-section autor-about" id="autor">
      <div className="autor-shell autor-about__shell">
        <div className="autor-about__content">
          <SectionHeader eyebrow={section.eyebrow} title={section.title} />

          <div className="autor-about__copy">
            {section.paragraphs.map((paragraph, index) => (
              <p className={`reveal d${index + 1}`} key={paragraph}>
                {paragraph}
              </p>
            ))}
          </div>

          <div className="autor-about__note reveal d3">
            <span className="autor-about__note-label">{section.noteLabel}</span>
            <p>{section.note}</p>
          </div>

          <div className="autor-about__themes reveal d4">
            <span className="autor-about__themes-label">{section.themesLabel}</span>
            <p className="autor-about__themes-intro">{section.themesIntro}</p>

            <ul className="autor-about__themes-list" aria-label={section.themesAriaLabel}>
              {section.themes.map((theme) => (
                <li key={theme}>{theme}</li>
              ))}
            </ul>
          </div>
        </div>

        <aside className="autor-about__visual" aria-label="Retrato autoral e trajetória do autor">
          <figure className="autor-about__figure reveal d2">
            <div className="autor-about__frame">
              <span className="autor-status-pill autor-about__photo-kicker">
                {section.image.kicker}
              </span>

              <img
                className="autor-about__photo"
                src={section.image.src}
                alt={section.image.alt}
                width={section.image.width}
                height={section.image.height}
                loading="lazy"
                decoding="async"
                style={{ objectPosition: section.image.objectPosition }}
              />
            </div>

            <figcaption className="autor-about__caption">
              <span className="autor-about__caption-label">{section.image.captionLabel}</span>
              <p>{section.image.caption}</p>
            </figcaption>
          </figure>

          <div className="autor-about__credentials-card reveal d3">
            <p className="autor-about__credentials-intro">{section.credentialsIntro}</p>

            <ul className="autor-about__credentials">
              {section.credentials.map((credential) => (
                <li key={credential}>{credential}</li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </section>
  )
}
