import { useRef } from 'react'
import { rjAcademyContent } from '../../content/rjAcademy'
import { useRevealOnIntersect } from '../../hooks/useRevealOnIntersect'

export default function Certification() {
  const ref = useRef(null)
  useRevealOnIntersect(ref, { threshold: 0.15 })

  const { certification } = rjAcademyContent

  return (
    <section
      className="acad-certification"
      id="certificacao"
      ref={ref}
      aria-labelledby="certification-heading"
    >
      <div className="acad-certification__container">
        <div className="acad-certification__copy">
          <span className="label-tag acad-label-tag reveal">{certification.eyebrow}</span>

          <h2 id="certification-heading" className="acad-certification__title reveal d1">
            {certification.title}
            <br />
            <em>{certification.titleEmphasis}</em>
          </h2>

          <p className="acad-certification__desc reveal d2">{certification.description}</p>

          <ul className="acad-certification__details reveal d3" aria-label="O que o certificado inclui">
            {certification.details.map((detail) => (
              <li key={detail} className="acad-certification__detail">
                <span className="material-symbols-outlined acad-certification__detail-icon" aria-hidden="true">
                  verified
                </span>
                {detail}
              </li>
            ))}
          </ul>
        </div>

        <aside className="acad-certification__support reveal d4" aria-label={certification.supportLabel}>
          <span className="acad-certification__support-label">{certification.supportLabel}</span>
          <h3 className="acad-certification__support-title">{certification.supportTitle}</h3>
          <p className="acad-certification__support-text">{certification.supportText}</p>
        </aside>
      </div>
    </section>
  )
}
