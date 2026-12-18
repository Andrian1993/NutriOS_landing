import type { MouseEvent } from 'react'
import { landingContent, sectionIds } from '../../content/landing'
import { handleAnchorClick } from '../../lib/scroll'
import { track } from '../../services/analytics'
import { HeroWindow } from '../app-preview/HeroWindow'
import { Container } from '../layout/Container'
import { ButtonLink } from '../ui/Button'
import { Icon } from '../ui/Icon'
import './HeroSection.css'

/**
 * Первый экран. `data-enter` включает появление из слоя движения (public/assets/motion/motion.js):
 * заголовок поднимается по строкам, затем лид и кнопки, окно приложения «оседает».
 */
export function HeroSection() {
  const { hero } = landingContent
  // Заголовок из двух предложений: второе выделяем цветом.
  const [first, ...rest] = hero.title.split('. ')
  const second = rest.join('. ')

  const onCta = (event: MouseEvent<HTMLAnchorElement>) => {
    track('hero_cta_click', { location: 'hero' })
    handleAnchorClick(event, sectionIds.waitlist)
  }

  return (
    <section id="top" className="hero" aria-labelledby="hero-title" data-enter="">
      <Container>
        <div className="hero-text hero__inner">
        <div className="hero__copy">
          <p className="hero__eyebrow mono">{hero.eyebrow}</p>
          <h1 id="hero-title" className="hero__title">
            {second ? (
              <>
                {first}. <span className="hero__title-accent">{second}</span>
              </>
            ) : (
              hero.title
            )}
          </h1>
          <p className="hero__desc">{hero.description}</p>
          <div className="hero__actions">
            <ButtonLink href={`#${sectionIds.waitlist}`} size="lg" onClick={onCta}>
              {hero.cta}
              <Icon name="arrowRight" size={18} />
            </ButtonLink>
            <ButtonLink
              href={`#${sectionIds.appPreview}`}
              variant="secondary"
              size="lg"
              onClick={(e) => handleAnchorClick(e, sectionIds.appPreview)}
            >
              {hero.secondaryCta}
            </ButtonLink>
          </div>
          <ul className="hero__facts mono" role="list">
            {hero.facts.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>
          <p className="hero__note">{hero.note}</p>
        </div>

        <div className="hero__window">
          <HeroWindow />
        </div>
        </div>
      </Container>
    </section>
  )
}
