import type { ReactNode } from 'react'
import { dashboardMock } from '../../content/dashboardMock'
import type { StepId } from '../../content/landing'
import { Icon } from '../ui/Icon'
import { MealPreviewCard } from './MealPreviewCard'
import './AppPreview.css'

function Frame({ children }: { children: ReactNode }) {
  return (
    <div className="step-screen app-window" data-ui="window">
      <div className="app-window__chrome">
        <span className="app-window__dots">
          <span />
          <span />
          <span />
        </span>
        <p className="app-window__url">{dashboardMock.labels.url}</p>
      </div>
      <div className="step-screen__body">{children}</div>
    </div>
  )
}

function GoalsScreen() {
  const { goals } = dashboardMock.steps
  return (
    <Frame>
      <p className="mock-label">{goals.progress}</p>
      <p className="step-screen__title">{goals.question}</p>
      {goals.options.map((option) => (
        <p key={option.id} className={option.on ? 'step-screen__option is-on' : 'step-screen__option'}>
          <span className="frag-check">
            <Icon name="check" size={12} />
          </span>
          {option.label}
        </p>
      ))}
    </Frame>
  )
}

function ProfileScreen() {
  const { profile } = dashboardMock
  return (
    <Frame>
      <p className="step-screen__title">{dashboardMock.steps.profileTitle}</p>
      <dl className="profile__rows step-screen__rows">
        {profile.rows.map((row) => (
          <div key={row.id} className="frag-row">
            <dt>{row.label}</dt>
            <dd>{row.value}</dd>
          </div>
        ))}
      </dl>
    </Frame>
  )
}

function PlanScreen() {
  return (
    <Frame>
      <p className="step-screen__title">{dashboardMock.steps.planTitle}</p>
      <ul className="hero-window__meals">
        {dashboardMock.meals.map((meal) => (
          <MealPreviewCard key={meal.id} meal={meal} compact />
        ))}
      </ul>
    </Frame>
  )
}

function AdaptScreen() {
  const { adapt } = dashboardMock.steps
  return (
    <Frame>
      <p className="step-screen__title">{adapt.title}</p>
      <p className="frag-row">
        <span className="frag-row__main">{adapt.meal}</span>
      </p>
      <p className="step-screen__answers">
        {adapt.answers.map((answer, i) => (
          <span key={answer} className={i === 0 ? 'step-screen__answer is-on' : 'step-screen__answer'}>
            {answer}
          </span>
        ))}
      </p>
      <p className="mock-muted">{adapt.note}</p>
    </Frame>
  )
}

const screens: Record<StepId, () => ReactNode> = {
  'about-you': GoalsScreen,
  profile: ProfileScreen,
  plan: PlanScreen,
  adapt: AdaptScreen,
}

export function StepScreen({ id }: { id: StepId }) {
  const Screen = screens[id]
  return <Screen />
}
