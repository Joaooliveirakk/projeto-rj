import { useRef } from 'react'
import { rjAcademyContent } from '../../content/rjAcademy'
import { useRevealOnIntersect } from '../../hooks/useRevealOnIntersect'

export default function Differentials() {
  const ref = useRef(null)
  useRevealOnIntersect(ref, { threshold: 0.1 })

  const { differentials } = rjAcademyContent

  return (
    <section
      className="acad-differentials"
      id="diferenciais"
      ref={ref}
      aria-labelledby="differentials-heading"
    >
      <div className="acad-differentials__container">
        <div className="acad-differentials__header">
          <span className="label-tag acad-label-tag reveal">{differentials.eyebrow}</span>
          <h2 id="differentials-heading" className="acad-differentials__title reveal d1">
            {differentials.title}
            <br />
            <em>{differentials.titleEmphasis}</em>
          </h2>
          <p className="acad-differentials__intro reveal d2">{differentials.intro}</p>
        </div>

        <div className="acad-differentials__grid" role="list">
          {differentials.items.map((item, i) => (
            <div
              key={item.title}
              className={`acad-differentials__item reveal d${Math.min(i + 1, 5)}`}
              role="listitem"
            >
              <span className="material-symbols-outlined acad-differentials__icon" aria-hidden="true">
                {item.icon}
              </span>
              <h3 className="acad-differentials__item-title">{item.title}</h3>
              <p className="acad-differentials__item-desc">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
