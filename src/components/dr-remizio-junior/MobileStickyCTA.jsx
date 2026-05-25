import { useState, useEffect } from 'react'
import {
  buildWhatsAppUrl,
  contactLinks,
  whatsappMessages,
} from '../../config/site'

export default function MobileStickyCTA() {
  const [visible, setVisible] = useState(false)
  const [suppressed, setSuppressed] = useState(false)

  useEffect(() => {
    if (!window.matchMedia('(max-width: 768px)').matches) return

    let ticking = false
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          setVisible(window.scrollY > 900)
          ticking = false
        })
        ticking = true
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })

    const closingEl = document.querySelector('.vrj-cta-closing')
    let observer
    if (closingEl) {
      observer = new IntersectionObserver(
        ([entry]) => setSuppressed(entry.isIntersecting),
        { threshold: 0.15 },
      )
      observer.observe(closingEl)
    }

    return () => {
      window.removeEventListener('scroll', handleScroll)
      observer?.disconnect()
    }
  }, [])

  const isShown = visible && !suppressed

  return (
    <div
      className={`vrj-mobile-cta${isShown ? ' vrj-mobile-cta--shown' : ''}`}
      aria-hidden={!isShown}
    >
      <a
        href={buildWhatsAppUrl(whatsappMessages.heroSchedule)}
        target="_blank"
        rel="noopener noreferrer"
        className="vrj-btn vrj-btn--hero-cta"
        aria-label={contactLinks.whatsappClinic.ariaLabel}
        tabIndex={isShown ? 0 : -1}
      >
        {contactLinks.whatsappClinic.label}
      </a>
    </div>
  )
}
