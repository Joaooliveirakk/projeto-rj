import { useRef } from 'react'
import { rjAcademyContent } from '../../content/rjAcademy'
import { useRevealOnIntersect } from '../../hooks/useRevealOnIntersect'

export default function AcademyMethod() {
  const ref = useRef(null)
  useRevealOnIntersect(ref, { threshold: 0.12 })

  const { methodology } = rjAcademyContent

  return (
    <section
      className="acad-method"
      id="metodo"
      ref={ref}
      aria-labelledby="method-heading"
    >
      <div className="acad-method__container">
        <div className="acad-method__intro">
          <span className="label-tag acad-label-tag reveal">{methodology.eyebrow}</span>
          <h2 id="method-heading" className="acad-method__title reveal d1">
            {methodology.title}
            <br />
            <em>{methodology.titleEmphasis}</em>
          </h2>
          <p className="acad-method__text reveal d2">{methodology.intro}</p>
        </div>

        <aside className="acad-method__highlight reveal d3" aria-label={methodology.highlightLabel}>
          <span className="acad-method__highlight-label">{methodology.highlightLabel}</span>
          <p className="acad-method__highlight-text">{methodology.highlight}</p>
        </aside>

        <div className="acad-method__grid" role="list" aria-label="Etapas do metodo RJ Con7pt">
          {methodology.steps.map((step, index) => (
            <article
              key={step.number}
              className={`acad-method__card reveal d${Math.min(index + 1, 5)}`}
              role="listitem"
            >
              <span className="acad-method__number" aria-hidden="true">
                {step.number}
              </span>
              <h3 className="acad-method__card-title">{step.title}</h3>
              <p className="acad-method__card-text">{step.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
