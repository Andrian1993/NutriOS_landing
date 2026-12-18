import { landingContent, sectionIds } from '../../content/landing'
import { WaitlistForm } from '../forms/WaitlistForm'
import { Container } from '../layout/Container'
import './FinalCtaSection.css'

/**
 * Финальный призыв: крупный типографский заголовок во всю ширину, под ним лид и форма.
 * Последняя секция <main>: на тёмном фоне, футер продолжает её тем же фоном — вместе это финальный экран.
 */
export function FinalCtaSection() {
  const { finalCta } = landingContent
  return (
    <section id={sectionIds.waitlist} aria-labelledby="waitlist-title" tabIndex={-1} className="final-cta">
      <Container className="final-cta__inner">
        <h2 id="waitlist-title" className="final-cta__title">
          {finalCta.title}
        </h2>
        <div className="split final-cta__row">
          <div className="split__text final-cta__copy">
            <p className="final-cta__desc">{finalCta.description}</p>
            <p className="final-cta__helper">{finalCta.helper}</p>
          </div>
          <div className="split__media final-cta__form">
            <WaitlistForm />
          </div>
        </div>
      </Container>
    </section>
  )
}
