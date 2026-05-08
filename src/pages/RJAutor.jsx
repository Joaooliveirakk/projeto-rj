import SiteLayout from '../components/layout/SiteLayout'
import AutorHero from '../components/rj-autor/AutorHero'
import EditorialLines from '../components/rj-autor/EditorialLines'
import FeaturedBook from '../components/rj-autor/FeaturedBook'
import BooksLibrary from '../components/rj-autor/BooksLibrary'
import AboutAuthor from '../components/rj-autor/AboutAuthor'
import AutorCtaFinal from '../components/rj-autor/AutorCtaFinal'
import { useRevealOnIntersect } from '../hooks/useRevealOnIntersect'
import { rjAutorContent } from '../content/rjAutor'
import '../styles/vertical-rj-autor.css'

export default function RJAutor() {
  useRevealOnIntersect(null, { threshold: 0.1, mode: 'self' })

  return (
    <SiteLayout
      pageClassName="rj-autor-page"
      navTheme="light"
      navShowPatientArea={false}
      >
      <>
        <AutorHero
          hero={rjAutorContent.hero}
          books={rjAutorContent.books}
        />
        <EditorialLines section={rjAutorContent.editorialLines} />
        <FeaturedBook
          section={rjAutorContent.featuredSection}
          book={rjAutorContent.featuredBook}
        />
        <BooksLibrary
          section={rjAutorContent.booksSection}
          books={rjAutorContent.books}
        />
        <AboutAuthor section={rjAutorContent.aboutAuthor} />
        <AutorCtaFinal closing={rjAutorContent.closing} />
      </>
    </SiteLayout>
  )
}
