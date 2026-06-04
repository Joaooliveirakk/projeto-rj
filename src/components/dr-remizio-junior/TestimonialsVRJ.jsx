// TODO: Substituir os dados abaixo por testemunhos reais validados para publicação.
// Estrutura de cada item: { text, initial, context }
const testimonials = [
  {
    text: 'Inserir aqui um testemunho real validado para publicação, com foco na experiência da consulta, no processo e no resultado.',
    initial: 'A',
    context: 'Paciente — harmonização facial (exemplo de estrutura)',
  },
  {
    text: 'Inserir aqui um testemunho real validado para publicação, com destaque para a clareza da avaliação e para a segurança transmitida ao longo do acompanhamento.',
    initial: 'M',
    context: 'Paciente — preenchimento e cuidados de pele (exemplo de estrutura)',
  },
  {
    text: 'Inserir aqui um testemunho real validado para publicação, com ênfase na naturalidade do resultado e na adequação da abordagem ao caso.',
    initial: 'C',
    context: 'Paciente — bioestimulação e contorno facial (exemplo de estrutura)',
  },
]

export default function TestimonialsVRJ() {
  return (
    <section className="vrj-testimonials" aria-label="Estrutura de testemunhos de pacientes">
      <div className="vrj-testimonials__container reveal">
        <div className="vrj-testimonials__header">
          <span className="vrj-kicker">Testemunhos validados</span>
          <h2 className="vrj-testimonials__title">
            Espaço para <em>testemunhos</em>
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
