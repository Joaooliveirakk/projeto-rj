import { drRemizioJuniorContent } from '../../content/drRemizioJunior'

export default function DifferentialsVRJ() {
  return (
    <section className="vrj-differentials" aria-label="Diferenciais">
      <div className="vrj-differentials__container reveal">
        <div className="vrj-differentials__header">
          <span className="vrj-kicker">Princípios do acompanhamento</span>
          <h2 className="vrj-differentials__title">
            {drRemizioJuniorContent.differentials.titleStart}{' '}
            <em>{drRemizioJuniorContent.differentials.titleEmphasis}</em>
          </h2>
          <p className="vrj-differentials__intro">
            Cada decisão parte de leitura clínica, indicação responsável e uma
            condução que valoriza clareza, naturalidade e consistência ao longo
            do cuidado.
          </p>
        </div>

        <div className="vrj-differentials__grid" role="list">
          {drRemizioJuniorContent.differentials.items.map((item, index) => (
            <div
              key={item.title}
              className={`vrj-differential-box reveal d${index + 1}`}
              role="listitem"
            >
              <h3 className="vrj-differential-box__title">{item.title}</h3>
              <p className="vrj-differential-box__text">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
