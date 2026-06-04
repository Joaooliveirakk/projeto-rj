import { useEffect, useMemo, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { brandConfig, chromeConfig, contactLinks } from '../../config/site'
import { isRouteLive, primaryNavRoutes, siteRoutes } from '../../config/routes'

export default function Navbar({ theme = 'dark', showPatientArea = false, clinicMode = false }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  const navRoutes = useMemo(
    () => primaryNavRoutes.filter(isRouteLive),
    []
  )

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const renderNavLinks = (className, onClick) =>
    navRoutes.map((route) => (
      <NavLink
        key={route.key}
        to={route.path}
        end
        onClick={onClick}
        className={({ isActive }) =>
          `${className}${isActive ? ` ${className}--active` : ''}`
        }
      >
        {route.navLabel ?? route.title}
      </NavLink>
    ))

  const renderClinicNav = (className, onClick) => (
    <>
      <NavLink
        to="/"
        end
        onClick={onClick}
        className={({ isActive }) =>
          `${className}${isActive ? ` ${className}--active` : ''}`
        }
      >
        Clínica
      </NavLink>
      <Link
        to={siteRoutes.home.path}
        onClick={onClick}
        className={`${className} ${className}--ecosystem`}
        aria-label="Universo RJ — visão completa"
      >
        Universo RJ
      </Link>
    </>
  )

  return (
    <header
      className={`topbar ${scrolled ? 'scrolled' : ''} topbar--${theme} ${
        menuOpen ? 'menu-open' : ''
      }`}
      role="banner"
      aria-label="Cabeçalho institucional"
    >
      <div className="topbar__inner">
        <div className="topbar__brand-lockup">
          <Link
            to="/"
            className="topbar__brand"
            aria-label={`${brandConfig.name}, página inicial`}
          >
            <img
              src={brandConfig.logo}
              alt={brandConfig.logoAlt}
              className="topbar__logo"
            />
          </Link>
        </div>

        <nav className="topbar__nav" aria-label="Navegação principal">
          {clinicMode
            ? renderClinicNav('topbar__nav-link')
            : renderNavLinks('topbar__nav-link')}
        </nav>

        <div className="topbar__actions">
          {showPatientArea && (
            <div className="topbar__patient-area" aria-label="Área do paciente disponível em breve">
              <span className="topbar__patient-area-text">
                {chromeConfig.patientArea.label}
              </span>
              <em>{chromeConfig.patientArea.status}</em>
            </div>
          )}

          <a
            href={contactLinks.instagram.href}
            target="_blank"
            rel="noopener noreferrer"
            className="topbar__social"
            aria-label={contactLinks.instagram.ariaLabel}
          >
            <svg
              className="topbar__ig-icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="2" y="2" width="20" height="20" rx="5" />
              <circle cx="12" cy="12" r="5" />
              <circle
                cx="17.5"
                cy="6.5"
                r="0.8"
                fill="currentColor"
                stroke="none"
              />
            </svg>
          </a>

          <button
            type="button"
            className={`topbar__menu-toggle${menuOpen ? ' is-open' : ''}`}
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={menuOpen}
            aria-controls="topbar-mobile-panel"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      <div
        id="topbar-mobile-panel"
        className={`topbar__mobile-panel${menuOpen ? ' is-open' : ''}`}
      >
        <nav className="topbar__mobile-nav" aria-label="Navegação principal no telemóvel">
          {clinicMode
            ? renderClinicNav('topbar__mobile-link', () => setMenuOpen(false))
            : renderNavLinks('topbar__mobile-link', () => setMenuOpen(false))}
        </nav>

        <div className="topbar__mobile-meta">
          {showPatientArea && (
            <div className="topbar__patient-area topbar__patient-area--panel" aria-label="Área do paciente disponível em breve">
              <span className="topbar__patient-area-text">
                {chromeConfig.patientArea.label}
              </span>
              <em>{chromeConfig.patientArea.status}</em>
            </div>
          )}

          <a
            href={contactLinks.instagram.href}
            target="_blank"
            rel="noopener noreferrer"
            className="topbar__mobile-social"
            aria-label={contactLinks.instagram.ariaLabel}
          >
            Seguir no Instagram
          </a>
        </div>
      </div>
    </header>
  )
}
