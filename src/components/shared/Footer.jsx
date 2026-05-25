import { Link } from 'react-router-dom'
import { brandConfig, contactLinks, footerSections } from '../../config/site'

export default function Footer() {
  return (
    <footer className="footer" id="footer" role="contentinfo">
      <div className="footer__grid">
        <div className="footer__brand">
          <Link to="/" aria-label={`${brandConfig.name}, topo da página`}>
            <img
              src={brandConfig.logo}
              alt={brandConfig.logoAlt}
              className="footer__logo"
            />
          </Link>
          <p className="footer__tagline">{brandConfig.footerTagline}</p>
        </div>

        {footerSections.map((section) => (
          <div className="footer__col" key={section.title}>
            <span className="footer__col-title">{section.title}</span>
            <nav
              className="footer__links"
              aria-label={`Links de ${section.title.toLowerCase()}`}
            >
              {section.links.map((link) =>
                link.available ? (
                  <Link to={link.href} className="footer__link" key={link.key}>
                    {link.label}
                  </Link>
                ) : (
                  <span
                    className="footer__link footer__link--muted"
                    key={link.key}
                    aria-label={`${link.label} ${link.availabilityLabel}`}
                  >
                    <span>{link.label}</span>
                    <em className="footer__link-note">
                      {link.availabilityLabel}
                    </em>
                  </span>
                ),
              )}
            </nav>
          </div>
        ))}
      </div>

      <div className="footer__bottom">
        <p className="footer__copyright">
          Copyright {brandConfig.copyrightYear} {brandConfig.legalName}.{' '}
          {brandConfig.copyrightSuffix}{' '}
          <img
            src={brandConfig.developerLogo}
            alt={brandConfig.developerLogoAlt}
            className="footer__developer-logo"
          />
        </p>
        <div className="footer__socials">
          <a
            href={contactLinks.instagram.href}
            target="_blank"
            rel="noopener noreferrer"
            className="footer__social footer__social--icon"
            aria-label={contactLinks.instagram.ariaLabel}
          >
            <svg
              className="footer__ig-icon"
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
    </footer>
  )
}
