import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRightIcon } from 'lucide-react'
import { isRouteLive } from '../../config/routes'
import { hubPillars, hubPillarsIntro } from '../../content/hub'
import { useRevealOnIntersect } from '../../hooks/useRevealOnIntersect'
import { Badge } from '../ui/badge'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '../ui/card'

function PremiumCard({ pillar, index }) {
  const routeIsLive = isRouteLive(pillar.route)
  const className = `frente-card reveal d${index + 1}${routeIsLive ? '' : ' frente-card--planned'}`

  const cardContent = (
    <Card className={className}>
      <div className="frente-card__visual">
        <img src={pillar.image} alt={pillar.alt} loading="lazy" />
        <div className="frente-card__img-overlay" aria-hidden="true" />
      </div>

      <CardContent className="frente-card__body">
        <CardHeader className="frente-card__header">
          <div className="frente-card__eyebrow">
            <span className="frente-card__label">{pillar.label}</span>
          </div>
          <CardTitle className="frente-card__title">{pillar.title}</CardTitle>
          <CardDescription className="frente-card__desc">
            {pillar.desc}
          </CardDescription>
        </CardHeader>
      </CardContent>

      <CardFooter className="frente-card__footer">
        <Badge
          variant="secondary"
          className={`frente-card__action-badge${
            routeIsLive ? '' : ' frente-card__action-badge--planned'
          }`}
          aria-hidden="true"
        >
          {routeIsLive ? (
            <>
              Abrir
              <ArrowUpRightIcon data-icon="inline-end" />
            </>
          ) : (
            'Em breve'
          )}
        </Badge>
      </CardFooter>
    </Card>
  )

  if (!routeIsLive) {
    return (
      <article
        className="frente-card-shell"
        aria-label={`${pillar.title} ${pillar.route.availabilityLabel}`}
      >
        {cardContent}
      </article>
    )
  }

  return (
    <Link
      to={pillar.route.path}
      className="frente-card-shell frente-card-link"
      aria-label={`Acessar ${pillar.title}`}
    >
      {cardContent}
    </Link>
  )
}

export default function PremiumCards() {
  const ref = useRef(null)

  useRevealOnIntersect(ref, { threshold: 0.08 })

  return (
    <section className="frentes" id="frentes" ref={ref} aria-labelledby="frentes-heading">
      <div className="frentes__divider" aria-hidden="true" />

      <div className="frentes__container">
        <div className="frentes__header">
          <h2 id="frentes-heading" className="frentes__title reveal">
            {hubPillarsIntro.titleStart}
            <br />
            <em>{hubPillarsIntro.titleEmphasis}</em>
          </h2>
          <p className="frentes__intro reveal d2">
            {hubPillarsIntro.description}
          </p>
        </div>

        <div className="frentes__grid">
          {hubPillars.map((pillar, index) => (
            <PremiumCard key={pillar.label} pillar={pillar} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
