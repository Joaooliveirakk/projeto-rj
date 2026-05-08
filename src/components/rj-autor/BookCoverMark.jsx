function getYearLabel(book) {
  return book.yearPending ? 'Ano em definição' : book.year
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

export default function BookCoverMark({ book, featured = false }) {
  const className = `autor-book-cover autor-book-cover--${book.editorialLine}${featured ? ' autor-book-cover--featured' : ''}`

  if (book.coverImage) {
    return (
      <div className={`${className} autor-book-cover--asset`}>
        <img
          className="autor-book-cover__image"
          src={book.coverImage}
          alt={book.coverImageAlt}
          loading={featured ? 'eager' : 'lazy'}
        />
        <div className="autor-book-cover__image-overlay" aria-hidden="true" />
        <span className="autor-book-cover__asset-label">{book.lineLabel}</span>
      </div>
    )
  }

  return (
    <div
      className={className}
      aria-label={`${book.title}, representação editorial da capa em validação`}
    >
      <span className="autor-book-cover__line">{book.lineLabel}</span>
      <div className="autor-book-cover__title-wrap">
        <span className="autor-book-cover__author">{getAuthorLabel(book)}</span>
        <h3 className="autor-book-cover__title">{book.title}</h3>
      </div>
      <p className="autor-book-cover__support">{book.supportDescription}</p>
      <div className="autor-book-cover__meta">
        <span>{getYearLabel(book)}</span>
        <span>{book.coverStatusLabel}</span>
      </div>
    </div>
  )
}
