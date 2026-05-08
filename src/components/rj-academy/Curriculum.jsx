import { useRef } from 'react'
import { rjAcademyContent } from '../../content/rjAcademy'
import { useRevealOnIntersect } from '../../hooks/useRevealOnIntersect'

export default function Curriculum() {
  const ref = useRef(null)
  useRevealOnIntersect(ref, { threshold: 0.08 })

  const { curriculum } = rjAcademyContent

  return (
    <section
      className="acad-curriculum"
      id="conteudo"
      ref={ref}
      aria-labelledby="curriculum-heading"
    >
      <div className="acad-curriculum__container">
        <div className="acad-curriculum__header">
          <span className="label-tag acad-label-tag reveal">{curriculum.eyebrow}</span>
          <h2 id="curriculum-heading" className="acad-curriculum__title reveal d1">
            {curriculum.title}
            <br />
            <em>{curriculum.titleEmphasis}</em>
          </h2>
          <p className="acad-curriculum__intro reveal d2">{curriculum.intro}</p>
        </div>

        <div className="acad-curriculum__modules" role="list">
          {curriculum.modules.map((mod) => (
            <div
              key={mod.number}
              className={`acad-curriculum__module reveal d${Math.min(mod.number, 5)}`}
              role="listitem"
            >
              <div className="acad-curriculum__module-number" aria-hidden="true">
                {String(mod.number).padStart(2, '0')}
              </div>
              <div className="acad-curriculum__module-content">
                <h3 className="acad-curriculum__module-title">{mod.title}</h3>
                <p className="acad-curriculum__module-desc">{mod.description}</p>
                <ul className="acad-curriculum__topics">
                  {mod.topics.map((topic) => (
                    <li key={topic} className="acad-curriculum__topic">
                      <span className="material-symbols-outlined acad-curriculum__topic-icon" aria-hidden="true">
                        check
                      </span>
                      {topic}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <p className="acad-curriculum__hours reveal">{curriculum.totalHours}</p>
      </div>
    </section>
  )
}
