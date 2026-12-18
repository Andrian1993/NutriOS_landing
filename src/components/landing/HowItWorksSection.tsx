import { landingContent, sectionIds } from '../../content/landing'
import { StepScreen } from '../app-preview/StepScreens'
import { Section } from '../layout/Section'
import './HowItWorksSection.css'

/**
 * Момент pinned-chapters (public/assets/moments): на десктопе секция держится на экране,
 * пока шаги раскрываются по очереди, а экран справа сменяется под каждый шаг.
 * Без JS, на планшете/телефоне и при reduced-motion — статичные строки «текст + экран».
 */
export function HowItWorksSection() {
  const { howItWorks } = landingContent
  return (
    <Section
      id={sectionIds.howItWorks}
      labelledBy="how-title"
      screens={2}
      phoneScreens={2}
      moment="pinned-chapters"
      containerClassName="mo-pc__grid"
    >
      <div className="mo-pc__text">
        <h2 id="how-title" className="section-heading__title">
          {howItWorks.title}
        </h2>
        <p className="how__note">
          <span className="concept-badge">{howItWorks.badge}</span>
          <span className="how__note-text">{howItWorks.note}</span>
        </p>
        <ol className="mo-pc__steps" role="list">
          {howItWorks.steps.map((step, i) => (
              <li key={step.id} className="mo-pc__step">
                <h3>
                  <span className="how__num mono" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="visually-hidden">
                    {howItWorks.stepLabel} {i + 1}:{' '}
                  </span>
                  {step.title}
                </h3>
                <p>{step.description}</p>
                <figure className="mo-pc__visual mo-pc__visual--lit" role="img" aria-label={step.visualLabel}>
                  <StepScreen id={step.id} />
                </figure>
              </li>
          ))}
        </ol>
      </div>
      <div className="mo-pc__visuals" />
    </Section>
  )
}
