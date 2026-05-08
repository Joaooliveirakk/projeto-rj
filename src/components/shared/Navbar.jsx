import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ShineBorder } from '@/components/ui/shine-border'
import { brandConfig, chromeConfig, contactLinks } from '../../config/site'

export default function Navbar({ theme = 'dark', showPatientArea = false }) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`topbar ${scrolled ? 'scrolled' : ''} topbar--${theme}`}
      role="banner"
      aria-label="Topo institucional"
    >
      <div className="topbar__inner">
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

        <span className="topbar__signature" aria-hidden="true">
          {chromeConfig.signature}
        </span>

        <div className="topbar__actions">
          {showPatientArea && (
            <div className="topbar__patient-area-shell">
              <ShineBorder
                aria-hidden="true"
                className="topbar__patient-area-shine"
                borderWidth={1.15}
                duration={16}
                shineColor="rgba(17, 17, 19, 0.88)"
              />
              <div className="topbar__patient-area">
                <span
                  className="topbar__patient-area-icon material-symbols-outlined"
                  aria-hidden="true"
                >
                  lock
                </span>
                <span className="topbar__patient-area-text">
                  {chromeConfig.patientArea.label}{' '}
                  <em>{chromeConfig.patientArea.status}</em>
                </span>
              </div>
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
        </div>
      </div>
    </header>
  )
}
