import { Link } from 'react-router-dom'

export default function AutorCtaFinal({ closing }) {
  const secondaryActionIsAnchor = closing.secondaryAction.href.startsWith('#')

  return (
    <section className="autor-section autor-closing">
      <div className="autor-shell autor-closing__shell">
        <span className="autor-eyebrow reveal">{closing.eyebrow}</span>
        <h2 className="autor-closing__title reveal d1">{closing.title}</h2>
        <p className="autor-closing__body reveal d2">{closing.description}</p>

        <div className="autor-closing__actions reveal d3">
          <a className="autor-btn autor-btn--primary" href={closing.primaryAction.href}>
            {closing.primaryAction.label}
          </a>
          {secondaryActionIsAnchor ? (
            <a className="autor-btn autor-btn--secondary" href={closing.secondaryAction.href}>
              {closing.secondaryAction.label}
            </a>
          ) : (
            <Link className="autor-btn autor-btn--secondary" to={closing.secondaryAction.href}>
              {closing.secondaryAction.label}
            </Link>
          )}
        </div>
      </div>
    </section>
  )
}
