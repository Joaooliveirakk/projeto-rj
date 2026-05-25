// TODO: Substituir os dados abaixo pelos depoimentos reais das pacientes.
// Estrutura de cada item: { text, initial, context }
const testimonials = [
  {
    text: 'Minha experiência foi completamente diferente do que eu esperava. A consulta foi longa, detalhada e o resultado ficou muito natural — ninguém percebeu que fiz algo, mas todos disseram que eu estava diferente.',
    initial: 'A',
    context: 'Paciente, harmonização facial',
  },
  {
    text: 'O que mais me surpreendeu foi a honestidade. Ele explicou o que valia a pena fazer agora e o que poderia esperar. Me senti respeitada em cada etapa do processo.',
    initial: 'M',
    context: 'Paciente, preenchimento e skincare',
  },
  {
    text: 'Fui com receio de sair com aquele resultado exagerado que a gente vê por aí. Saí exatamente como eu queria: com mais equilíbrio, mas ainda eu mesma.',
    initial: 'C',
    context: 'Paciente, bioestimulação e contorno facial',
  },
]

export default function TestimonialsVRJ() {
  return (
    <section className="vrj-testimonials" aria-label="Depoimentos de pacientes">
      <div className="vrj-testimonials__container reveal">
        <div className="vrj-testimonials__header">
          <span className="vrj-kicker">Experiências reais</span>
          <h2 className="vrj-testimonials__title">
            O que dizem as <em>pacientes</em>
          </h2>
        </div>

        <div className="vrj-testimonials__grid" role="list">
          {testimonials.map((item, index) => (
            <figure
              key={index}
              className={`vrj-testimonial-card reveal d${index + 1}`}
              role="listitem"
            >
              {/* TODO: Substituir pelo depoimento real */}
              <blockquote className="vrj-testimonial-card__quote">
                &ldquo;{item.text}&rdquo;
              </blockquote>

              <figcaption className="vrj-testimonial-card__author">
                <div className="vrj-testimonial-card__avatar" aria-hidden="true">
                  {item.initial}
                </div>
                {/* TODO: Substituir pelo contexto real da paciente */}
                <span className="vrj-testimonial-card__context">{item.context}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
