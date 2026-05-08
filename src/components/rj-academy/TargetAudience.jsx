import { useRef } from 'react'
import { rjAcademyContent } from '../../content/rjAcademy'
import { useRevealOnIntersect } from '../../hooks/useRevealOnIntersect'

export default function TargetAudience() {
  const ref = useRef(null)
  useRevealOnIntersect(ref, { threshold: 0.1 })

  const { targetAudience } = rjAcademyContent

  return (
    <section
      className="acad-audience"
      id="publico-alvo"
      ref={ref}
      aria-labelledby="audience-heading"
    >
      <div className="acad-audience__container">
        <div className="acad-audience__header">
          <span className="label-tag acad-label-tag reveal">{targetAudience.eyebrow}</span>
          <h2 id="audience-heading" className="acad-audience__title reveal d1">
            {targetAudience.title}
            <br />
            <em>{targetAudience.titleEmphasis}</em>
          </h2>
          <p className="acad-audience__intro reveal d2">{targetAudience.intro}</p>
        </div>

        <div className="acad-audience__body">
          <ul className="acad-audience__list reveal d3" aria-label="Profissionais elegiveis">
            {targetAudience.eligible.map((item) => (
              <li key={item} className="acad-audience__eligible">
                <span className="material-symbols-outlined acad-audience__check" aria-hidden="true">
                  check_circle
                </span>
                {item}
              </li>
            ))}
          </ul>

          <div className="acad-audience__support">
            <div className="acad-audience__ideal reveal d4">
              <span className="acad-audience__ideal-label">{targetAudience.idealForLabel}</span>
              <ul className="acad-audience__ideal-list" aria-label={targetAudience.idealForLabel}>
                {targetAudience.idealFor.map((item) => (
                  <li key={item} className="acad-audience__ideal-item">
                    <span className="material-symbols-outlined acad-audience__ideal-icon" aria-hidden="true">
                      trending_up
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="acad-audience__disclaimer reveal d5" role="note">
              <span className="acad-audience__disclaimer-label">{targetAudience.disclaimerLabel}</span>
              <p className="acad-audience__disclaimer-text">{targetAudience.disclaimer}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
