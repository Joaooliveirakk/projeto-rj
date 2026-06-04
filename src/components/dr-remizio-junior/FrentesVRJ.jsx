import { drRemizioJuniorContent } from '../../content/drRemizioJunior'

export default function FrentesVRJ() {
  return (
    <section className="vrj-services" aria-labelledby="frentes-vrj-heading">
      <div className="vrj-services__container">
        <div className="vrj-services__header reveal">
          <span className="vrj-kicker">Áreas de acompanhamento</span>
          <h2 id="frentes-vrj-heading" className="vrj-services__title">
            {drRemizioJuniorContent.services.titleStart}{' '}
            <em>{drRemizioJuniorContent.services.titleEmphasis}</em>
          </h2>
          <p className="vrj-services__sub">
            {drRemizioJuniorContent.services.subheadline}
          </p>
        </div>

        <div className="vrj-services__list">
          {drRemizioJuniorContent.services.items.map((item, index) => (
            <article
              className={`vrj-service-row reveal d${index + 1}`}
              key={item.title}
            >
              <h3 className="vrj-service-row__title">{item.title}</h3>
              <p className="vrj-service-row__text">{item.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
