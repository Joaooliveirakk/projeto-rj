import { useRef } from 'react'
import { rjAcademyContent } from '../../content/rjAcademy'
import { useRevealOnIntersect } from '../../hooks/useRevealOnIntersect'

export default function Instructor() {
  const ref = useRef(null)
  useRevealOnIntersect(ref, { threshold: 0.12 })

  const { instructor } = rjAcademyContent

  return (
    <section
      className="acad-instructor"
      id="instrutor"
      ref={ref}
      aria-labelledby="instructor-heading"
    >
      <div className="acad-instructor__container">
        <div className="acad-instructor__photo reveal">
          <img
            src={instructor.image.src}
            alt={instructor.image.alt}
            loading="lazy"
          />
          <div className="acad-instructor__photo-overlay" aria-hidden="true" />
        </div>

        <div className="acad-instructor__content">
          <span className="label-tag acad-label-tag reveal">{instructor.eyebrow}</span>

          <h2 id="instructor-heading" className="acad-instructor__title reveal d1">
            {instructor.title}
            <br />
            <em>{instructor.titleEmphasis}</em>
          </h2>

          {instructor.paragraphs.map((p, i) => (
            <p key={i} className={`acad-instructor__text reveal d${i + 2}`}>{p}</p>
          ))}

          <blockquote className="acad-instructor__quote reveal d4">
            <span className="acad-instructor__quote-mark" aria-hidden="true">
              "
            </span>
            <p>{instructor.quote}</p>
          </blockquote>

          <ul className="acad-instructor__credentials reveal d5" aria-label="Credenciais profissionais">
            {instructor.credentials.map((cred) => (
              <li key={cred} className="acad-instructor__credential">
                <span className="material-symbols-outlined acad-instructor__cred-icon" aria-hidden="true">
                  check_circle
                </span>
                {cred}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
