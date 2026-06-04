import { drRemizioJuniorContent } from '../../content/drRemizioJunior'

export default function JourneyVRJ() {
  return (
    <section className="vrj-journey" aria-label="A experiência">
      <div className="vrj-journey__header reveal">
        <span className="vrj-kicker">Percurso de cuidado</span>
        <h2 className="vrj-journey__title">
          {drRemizioJuniorContent.journey.titleStart}{' '}
          <em>{drRemizioJuniorContent.journey.titleEmphasis}</em>
        </h2>
        <p className="vrj-journey__intro">
          Um percurso pensado para organizar a decisão com clareza, da primeira
          conversa ao acompanhamento, sem atalhos nem promessas excessivas.
        </p>
      </div>

      <div className="vrj-journey__grid">
        {drRemizioJuniorContent.journey.items.map((step, index) => (
          <div className={`vrj-step reveal d${index + 1}`} key={step.num}>
            <span className="vrj-step__num" aria-hidden="true">
              {String(index + 1).padStart(2, '0')}
            </span>
            <div className="vrj-step__body">
              <h3 className="vrj-step__title">{step.title}</h3>
              <p className="vrj-step__text">{step.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
