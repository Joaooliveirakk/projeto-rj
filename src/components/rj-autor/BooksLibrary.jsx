import BookCoverMark from './BookCoverMark'
import SectionHeader from './SectionHeader'

function BookMeta({ book }) {
  return (
    <div className="autor-library-card__meta">
      <span>{book.lineLabel}</span>
      {book.badge && <span>{book.badge}</span>}
      <span>{book.yearPending ? 'Ano por definir' : book.year}</span>
    </div>
  )
}

function getAuthorLabel(book) {
  if (!book.authorDisplay) {
    return 'Remízio Júnior'
  }

  if (!book.authorType || book.authorType === 'Autor') {
    return book.authorDisplay
  }

  return `${book.authorType}: ${book.authorDisplay}`
}

function PurchaseAction({ book }) {
  if (book.purchaseLinks.length > 0) {
    return (
      <a
        href={book.purchaseLinks[0].href}
        target="_blank"
        rel="noopener noreferrer"
        className="autor-btn autor-btn--primary"
      >
        {book.purchaseLinks[0].label || 'Comprar a obra'}
      </a>
    )
  }

  return (
    <span className="autor-disabled-cta" aria-disabled="true">
      {book.purchaseStatusLabel}
    </span>
  )
}

export default function BooksLibrary({ section, books }) {
  return (
    <section className="autor-section autor-library" id="biblioteca">
      <div className="autor-shell">
        <SectionHeader
          eyebrow={section.eyebrow}
          title={section.title}
          intro={section.intro}
          align="center"
        />

        <div className="autor-library__grid">
          {books.map((book, index) => (
            <article
              className={`autor-library-card autor-library-card--${book.editorialLine} reveal d${(index % 4) + 1}`}
              key={book.id}
            >
              <BookCoverMark book={book} />

              <div className="autor-library-card__body">
                <BookMeta book={book} />
                <h3>{book.title}</h3>
                <p className="autor-library-card__author">{getAuthorLabel(book)}</p>
                <p>{book.shortDescription}</p>

                {book.supportNote && (
                  <p className="autor-library-card__note">{book.supportNote}</p>
                )}

                {book.credits.length > 0 && (
                  <ul className="autor-library-card__credits" aria-label={`Créditos da obra ${book.title}`}>
                    {book.credits.map((credit) => (
                      <li key={credit}>{credit}</li>
                    ))}
                  </ul>
                )}

                <div className="autor-library-card__footer">
                  <div className="autor-library-card__purchase">
                    <PurchaseAction book={book} />
                    <span className="autor-library-card__support">{book.lineMicrocopy}</span>
                    <span className="autor-library-card__status">{book.purchaseStatusLabel}</span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        <p className="autor-library__closing reveal d5">{section.closing}</p>
      </div>
    </section>
  )
}
