import { useRef } from 'react'
import { aboutFounderContent } from '../../content/hub'
import { useRevealOnIntersect } from '../../hooks/useRevealOnIntersect'

export default function AboutFounder() {
  const ref = useRef(null)

  useRevealOnIntersect(ref, { threshold: 0.12 })

  return (
    <section
      className="founder"
      id="sobre"
      ref={ref}
      aria-labelledby="founder-heading"
    >
      <div className="founder__container">
        <div className="founder__photo reveal">
          <img
            src={aboutFounderContent.image}
            alt={aboutFounderContent.imageAlt}
            loading="lazy"
          />
          <div className="founder__photo-overlay" aria-hidden="true" />
        </div>

        <div className="founder__content">
          <span className="label-tag reveal">{aboutFounderContent.label}</span>

          <h2 id="founder-heading" className="founder__headline reveal d1">
            {aboutFounderContent.headlineStart}
            <br />
            <em>{aboutFounderContent.headlineEmphasis}</em>
          </h2>

          <p className="founder__text reveal d2">{aboutFounderContent.body}</p>

          <ul className="founder__roles reveal d3" aria-label="Papéis de Remízio Júnior">
            {aboutFounderContent.roles.map((role) => (
              <li key={role.label} className="founder__role-item">
                <span className="material-symbols-outlined founder__role-icon" aria-hidden="true">
                  {role.icon}
                </span>
                <span>{role.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
