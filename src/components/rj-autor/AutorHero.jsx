import BookCoversCarousel from './BookCoversCarousel'
import { TextAnimate } from '../magicui/text-animate'

export default function AutorHero({ hero, books }) {
  return (
    <section className="autor-hero" aria-labelledby="autor-hero-title">
      <div className="autor-shell autor-hero__shell">
        <div className="autor-hero__main">
          <span className="autor-eyebrow reveal d1">{hero.eyebrow}</span>
          <TextAnimate
            animation="blurIn"
            as="h1"
            by="word"
            id="autor-hero-title"
            className="autor-hero__title reveal d2"
            segmentClassName="autor-hero__title-item"
          >
            {hero.headline}
          </TextAnimate>
          <p className="autor-hero__body reveal d3">{hero.subheadline}</p>

          <div className="autor-hero__actions reveal d4">
            <a className="autor-btn autor-btn--primary" href={hero.primaryAction.href}>
              {hero.primaryAction.label}
            </a>
            <a className="autor-btn autor-btn--secondary" href={hero.secondaryAction.href}>
              {hero.secondaryAction.label}
            </a>
            <a className="autor-text-link" href={hero.tertiaryAction.href}>
              {hero.tertiaryAction.label}
            </a>
          </div>

          <p className="autor-hero__microcopy reveal d5">{hero.microcopy}</p>

          {hero.supportPanel && (
            <div className="autor-hero__support reveal d5">
              <span className="autor-hero__support-kicker">{hero.supportPanel.kicker}</span>
              <div className="autor-hero__support-copy">
                <h2>{hero.supportPanel.title}</h2>
                <p>{hero.supportPanel.body}</p>
              </div>
            </div>
          )}
        </div>

        <aside className="autor-hero__aside reveal d3" aria-label={hero.asideLabel}>
          <div className="autor-hero__aside-copy">
            <span className="autor-hero__aside-label">{hero.asideLabel}</span>
            <p>{hero.asideBody}</p>
          </div>

          <BookCoversCarousel books={books} />

          <nav className="autor-hero__chapters" aria-label="Capítulos da página">
            <span className="autor-hero__chapters-label">Percurso</span>
            <ul>
              {hero.chapterNav.map((item) => (
                <li key={item.href}>
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        </aside>
      </div>
    </section>
  )
}
