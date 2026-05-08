import { useRef } from 'react'
import { institutionalBlockContent } from '../../content/hub'
import { useRevealOnIntersect } from '../../hooks/useRevealOnIntersect'

export default function InstitutionalBlock() {
  const ref = useRef(null)

  useRevealOnIntersect(ref, { threshold: 0.15 })

  return (
    <section
      className="signature"
      id="assinatura"
      ref={ref}
      aria-labelledby="signature-heading"
    >
      <div className="signature__container">
        <span className="label-tag reveal">{institutionalBlockContent.label}</span>

        <h2 id="signature-heading" className="signature__headline reveal d1">
          {institutionalBlockContent.headlineStart}
          <br />
          <em>{institutionalBlockContent.headlineEmphasis}</em>
        </h2>

        <p className="signature__subhead reveal d2">
          {institutionalBlockContent.subheadline}
        </p>

        <p className="signature__text reveal d3">
          {institutionalBlockContent.body}
        </p>

        <div className="signature__ornament reveal d4" aria-hidden="true">
          <span className="signature__ornament-line" />
          <span className="signature__ornament-mark">
            {institutionalBlockContent.ornamentLabel}
          </span>
          <span className="signature__ornament-line" />
        </div>
      </div>
    </section>
  )
}
