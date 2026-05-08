import { drRemizioJuniorContent } from '../../content/drRemizioJunior'

export default function JourneyVRJ() {
  return (
    <section className="vrj-journey" aria-label="A experiência">
      <div className="vrj-journey__header reveal">
        <h2 className="vrj-journey__title">
          {drRemizioJuniorContent.journey.titleStart}{' '}
          <em>{drRemizioJuniorContent.journey.titleEmphasis}</em>
        </h2>
      </div>

      <div className="vrj-journey__grid">
        {drRemizioJuniorContent.journey.items.map((step, index) => (
          <div className={`vrj-step reveal d${index + 1}`} key={step.num}>
            <span className="vrj-step__num" aria-hidden="true">
              {step.num}
            </span>
            <h3 className="vrj-step__title">{step.title}</h3>
            <p className="vrj-step__text">{step.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
