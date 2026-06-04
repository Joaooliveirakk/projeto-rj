import { useRef, useState } from 'react'

function getYearLabel(book) {
  return book.yearPending ? 'Ano por definir' : book.year
}

function getLineTone(book) {
  return {
    academic: 'Académica',
    poetry: 'Poética',
    'children-nature': 'Infantil educativa',
    'children-imagination': 'Infantil afetiva',
  }[book.editorialLine]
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

export default function BookCoversCarousel({ books }) {
  const carouselBooks = books.filter((book) => book.coverImage)
  const [activeIndex, setActiveIndex] = useState(0)
  const touchStartXRef = useRef(null)
  const touchCurrentXRef = useRef(null)

  if (carouselBooks.length === 0) {
    return null
  }

  const activeBook = carouselBooks[activeIndex]

  const goToIndex = (nextIndex) => {
    const boundedIndex = (nextIndex + carouselBooks.length) % carouselBooks.length
    setActiveIndex(boundedIndex)
  }

  const goToPrevious = () => goToIndex(activeIndex - 1)
  const goToNext = () => goToIndex(activeIndex + 1)

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      goToPrevious()
      return
    }

    if (event.key === 'ArrowRight') {
      event.preventDefault()
      goToNext()
      return
    }

    if (event.key === 'Home') {
      event.preventDefault()
      goToIndex(0)
      return
    }

    if (event.key === 'End') {
      event.preventDefault()
      goToIndex(carouselBooks.length - 1)
    }
  }

  const handleTouchStart = (event) => {
    touchStartXRef.current = event.touches[0].clientX
    touchCurrentXRef.current = event.touches[0].clientX
  }

  const handleTouchMove = (event) => {
    touchCurrentXRef.current = event.touches[0].clientX
  }

  const handleTouchEnd = () => {
    if (touchStartXRef.current === null || touchCurrentXRef.current === null) {
      return
    }

    const distance = touchStartXRef.current - touchCurrentXRef.current

    if (Math.abs(distance) > 48) {
      if (distance > 0) {
        goToNext()
      } else {
        goToPrevious()
      }
    }

    touchStartXRef.current = null
    touchCurrentXRef.current = null
  }

  return (
    <div
      className="autor-hero-carousel"
      aria-label="Seleção de obras RJ Autor"
      aria-roledescription="carrossel"
      tabIndex={0}
      onKeyDown={handleKeyDown}
    >
      <div
        className="autor-hero-carousel__viewport"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <div
          className="autor-hero-carousel__track"
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
        >
          {carouselBooks.map((book) => (
            <article
              key={book.id}
              className={`autor-hero-carousel__slide autor-hero-carousel__slide--${book.editorialLine}`}
              aria-hidden={book.id !== activeBook.id}
            >
              <img
                className="autor-hero-carousel__image"
                src={book.editorialImage || book.coverImage}
                alt={book.editorialImageAlt || book.coverImageAlt}
                loading={book.id === activeBook.id ? 'eager' : 'lazy'}
                draggable="false"
              />
            </article>
          ))}
        </div>

        <div className="autor-hero-carousel__topline">
          <span className="autor-hero-carousel__line">{activeBook.lineLabel}</span>
          <span className="autor-hero-carousel__count">
            {String(activeIndex + 1).padStart(2, '0')} / {String(carouselBooks.length).padStart(2, '0')}
          </span>
        </div>

        <div className="autor-hero-carousel__controls">
          <button
            type="button"
            className="autor-hero-carousel__arrow"
            onClick={goToPrevious}
            aria-label="Mostrar obra anterior"
          >
            <svg aria-hidden="true" viewBox="0 0 20 20" focusable="false">
              <path d="M12.75 4.5L7.25 10l5.5 5.5" />
            </svg>
          </button>

          <button
            type="button"
            className="autor-hero-carousel__arrow"
            onClick={goToNext}
            aria-label="Mostrar obra seguinte"
          >
            <svg aria-hidden="true" viewBox="0 0 20 20" focusable="false">
              <path d="M7.25 4.5L12.75 10l-5.5 5.5" />
            </svg>
          </button>
        </div>
      </div>

      <div className="autor-hero-carousel__meta" aria-live="polite">
        <div className="autor-hero-carousel__meta-copy">
          <span className="autor-hero-carousel__tone">{getLineTone(activeBook)}</span>
          <h3 className="autor-hero-carousel__title">{activeBook.title}</h3>
          <p className="autor-hero-carousel__author">{getAuthorLabel(activeBook)}</p>
          <p className="autor-hero-carousel__support">{activeBook.supportDescription}</p>
        </div>

        <div className="autor-hero-carousel__meta-foot">
          <div className="autor-hero-carousel__index" aria-label="Selecionar título">
            {carouselBooks.map((book, index) => (
              <button
                key={book.id}
                type="button"
                className={`autor-hero-carousel__index-button${index === activeIndex ? ' is-active' : ''}`}
                aria-label={`Ir para ${book.title}`}
                aria-pressed={index === activeIndex}
                onClick={() => goToIndex(index)}
              >
                {book.title}
              </button>
            ))}
          </div>

          <div className="autor-hero-carousel__facts">
            <span>{getYearLabel(activeBook)}</span>
            <span>{activeBook.category}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
