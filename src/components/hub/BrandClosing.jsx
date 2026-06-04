import { useRef } from 'react'
import { hubClosingContent } from '../../content/hub'
import { useRevealOnIntersect } from '../../hooks/useRevealOnIntersect'

export default function BrandClosing() {
  const ref = useRef(null)

  useRevealOnIntersect(ref, { threshold: 0.2 })

  return (
    <section
      className="exploration"
      id="contacto"
      ref={ref}
      aria-labelledby="exploration-heading"
    >
      <div className="exploration__container">
        <span className="label-tag exploration__label reveal">
          {hubClosingContent.label}
        </span>

        <h2 id="exploration-heading" className="exploration__headline reveal d1">
          {hubClosingContent.headlineStart}
          <br />
          {hubClosingContent.headlineEmphasis}
        </h2>

        <p className="exploration__sub reveal d2">
          {hubClosingContent.description}
        </p>

        <div className="exploration__actions reveal d3">
          <a
            href={hubClosingContent.primaryAction.href}
            className="btn-ghost"
            aria-label={hubClosingContent.primaryAction.ariaLabel}
          >
            <span>{hubClosingContent.primaryAction.label}</span>
          </a>
          <p className="exploration__microcopy reveal d4">
            Escolha a área mais relevante neste momento e continue a navegar com mais clareza.
          </p>
        </div>
      </div>
    </section>
  )
}
