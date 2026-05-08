import BookCoverMark from './BookCoverMark'
import SectionHeader from './SectionHeader'

function PurchaseAction({ book, label }) {
  if (book.purchaseLinks.length > 0) {
    return (
      <a
        className="autor-btn autor-btn--primary"
        href={book.purchaseLinks[0].href}
        target="_blank"
        rel="noopener noreferrer"
      >
        {book.purchaseLinks[0].label || label}
      </a>
    )
  }

  return (
    <span className="autor-disabled-cta" aria-disabled="true">
      {book.purchaseStatusLabel}
    </span>
  )
}

export default function FeaturedBook({ section, book }) {
  return (
    <section className="autor-section autor-featured" id="destaque">
      <div className="autor-shell autor-featured__shell">
        <div className="autor-featured__visual reveal">
          {book.editorialImage && (
            <div className="autor-featured__scene" aria-hidden="true">
              <img src={book.editorialImage} alt="" loading="lazy" />
            </div>
          )}
          <BookCoverMark book={book} featured />
        </div>

        <div className="autor-featured__content">
          <SectionHeader
            eyebrow={section.eyebrow}
            title={section.title}
            intro={section.intro}
          />

          <div className="autor-featured__copy">
            {section.paragraphs.map((paragraph, index) => (
              <p className={`reveal d${index + 1}`} key={paragraph}>
                {paragraph}
              </p>
            ))}
          </div>

          <div className="autor-featured__support reveal d3">
            <span>{section.supportLabel}</span>
            <p>{section.supportCopy}</p>
          </div>

          <ul className="autor-featured__details reveal d4" aria-label="Detalhes da obra em destaque">
            {section.detailList.map((detail) => (
              <li key={detail}>{detail}</li>
            ))}
          </ul>

          <div className="autor-featured__actions reveal d5">
            <PurchaseAction book={book} label={section.primaryAction.label} />
            <a className="autor-btn autor-btn--secondary" href={section.secondaryAction.href}>
              {section.secondaryAction.label}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
