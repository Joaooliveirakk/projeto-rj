import SectionHeader from './SectionHeader'

export default function EditorialLines({ section }) {
  return (
    <section className="autor-section autor-lines" id="linhas">
      <div className="autor-shell">
        <SectionHeader
          eyebrow={section.eyebrow}
          title={section.title}
          intro={section.intro}
          align="center"
        />

        <div className="autor-lines__grid">
          {section.items.map((item, index) => (
            <article
              className={`autor-line-card autor-line-card--${item.id} reveal d${(index % 4) + 1}`}
              key={item.id}
            >
              <span className="autor-line-card__label">{item.lineLabel}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <span className="autor-line-card__microcopy">{item.microcopy}</span>
            </article>
          ))}
        </div>

        <p className="autor-lines__closing reveal d5">{section.closing}</p>
      </div>
    </section>
  )
}
