import { useEffect, useRef, useState } from 'react'

function getYearLabel(book) {
  return book.yearPending ? 'Ano em definição' : book.year
}

function getLineTone(book) {
  return {
    academic: 'Acadêmica',
    poetry: 'Poética',
    'children-nature': 'Infantil educativa',
    'children-imagination': 'Infantil afetiva e imaginativa',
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
  const [isPaused, setIsPaused] = useState(false)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)
  const touchStartXRef = useRef(null)
  const touchCurrentXRef = useRef(null)

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return undefined
    }

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const syncPreference = () => setPrefersReducedMotion(mediaQuery.matches)

    syncPreference()
    mediaQuery.addEventListener('change', syncPreference)

    return () => mediaQuery.removeEventListener('change', syncPreference)
  }, [])

  useEffect(() => {
    if (carouselBooks.length <= 1 || isPaused || prefersReducedMotion) {
      return undefined
    }

    const intervalId = window.setInterval(() => {
      setActiveIndex((currentIndex) => (currentIndex + 1) % carouselBooks.length)
    }, 6800)

    return () => window.clearInterval(intervalId)
  }, [carouselBooks.length, isPaused, prefersReducedMotion])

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
      aria-label="Carrossel editorial das obras RJ Autor"
      aria-roledescription="carousel"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setIsPaused(false)
        }
      }}
    >
      <div
        className="autor-hero-carousel__viewport"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <div
          className={`autor-hero-carousel__track${prefersReducedMotion ? ' autor-hero-carousel__track--reduced' : ''}`}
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
            aria-label="Exibir capa anterior"
          >
            <svg aria-hidden="true" viewBox="0 0 20 20" focusable="false">
              <path d="M12.75 4.5L7.25 10l5.5 5.5" />
            </svg>
          </button>

          <button
            type="button"
            className="autor-hero-carousel__arrow"
            onClick={goToNext}
            aria-label="Exibir próxima capa"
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
          <div className="autor-hero-carousel__dots" aria-label="Indicadores do carrossel">
            {carouselBooks.map((book, index) => (
              <button
                key={book.id}
                type="button"
                className={`autor-hero-carousel__dot${index === activeIndex ? ' is-active' : ''}`}
                aria-label={`Ir para ${book.title}`}
                aria-pressed={index === activeIndex}
                onClick={() => goToIndex(index)}
              />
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
