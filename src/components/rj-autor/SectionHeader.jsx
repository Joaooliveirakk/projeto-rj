export default function SectionHeader({
  eyebrow,
  title,
  intro,
  align = 'left',
  className = '',
}) {
  return (
    <div className={`autor-section-header autor-section-header--${align} ${className}`.trim()}>
      {eyebrow && <span className="autor-eyebrow reveal">{eyebrow}</span>}
      <h2 className="autor-section-title reveal d1">{title}</h2>
      {intro && <p className="autor-section-intro reveal d2">{intro}</p>}
    </div>
  )
}
