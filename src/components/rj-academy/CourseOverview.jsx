import { useRef } from 'react'
import { rjAcademyContent } from '../../content/rjAcademy'
import { useRevealOnIntersect } from '../../hooks/useRevealOnIntersect'

export default function CourseOverview() {
  const ref = useRef(null)
  useRevealOnIntersect(ref, { threshold: 0.1 })

  const { overview } = rjAcademyContent

  return (
    <section
      className="acad-overview"
      id="sobre-o-curso"
      ref={ref}
      aria-labelledby="overview-heading"
    >
      <div className="acad-overview__container">
        <div className="acad-overview__header">
          <span className="label-tag acad-label-tag reveal">{overview.eyebrow}</span>
          <h2 id="overview-heading" className="acad-overview__title reveal d1">
            {overview.title}
            <br />
            <em>{overview.titleEmphasis}</em>
          </h2>
          <p className="acad-overview__intro reveal d2">{overview.intro}</p>
        </div>

        <div className="acad-overview__pillars">
          {overview.pillars.map((pillar, i) => (
            <div key={pillar.title} className={`acad-overview__pillar reveal d${i + 1}`}>
              <span className="material-symbols-outlined acad-overview__pillar-icon" aria-hidden="true">
                {pillar.icon}
              </span>
              <h3 className="acad-overview__pillar-title">{pillar.title}</h3>
              <p className="acad-overview__pillar-desc">{pillar.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
