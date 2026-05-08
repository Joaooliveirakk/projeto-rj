import { useRef } from 'react'
import { rjAcademyContent } from '../../content/rjAcademy'
import { useRevealOnIntersect } from '../../hooks/useRevealOnIntersect'
import { LightRays } from '@/components/ui/light-rays'

export default function AcademyCtaFinal() {
  const ref = useRef(null)
  useRevealOnIntersect(ref, { threshold: 0.2 })

  const { closing } = rjAcademyContent

  return (
    <section
      className="acad-closing"
      id="inscricao"
      ref={ref}
      aria-labelledby="closing-heading"
    >
      <LightRays
        className="acad-closing__rays"
        count={5}
        color="rgba(196, 160, 82, 0.07)"
        blur={40}
        speed={18}
        length="55vh"
      />

      <div className="acad-closing__container">
        <span className="label-tag acad-label-tag reveal">{closing.eyebrow}</span>

        <h2 id="closing-heading" className="acad-closing__headline reveal d1">
          {closing.title}
          <br />
          <em>{closing.titleEmphasis}</em>
        </h2>

        <p className="acad-closing__sub reveal d2">{closing.description}</p>

        <div className="acad-closing__actions reveal d3">
          <a
            href={closing.primaryAction.href}
            className="acad-btn acad-btn--primary"
            aria-label={closing.primaryAction.ariaLabel}
          >
            <span>{closing.primaryAction.label}</span>
          </a>
          <a href={closing.secondaryAction.href} className="acad-btn acad-btn--secondary">
            <span>{closing.secondaryAction.label}</span>
          </a>
        </div>
      </div>
    </section>
  )
}
