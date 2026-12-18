import { dashboardMock } from '../../content/dashboardMock'
import { landingContent } from '../../content/landing'
import { Icon } from '../ui/Icon'
import { AssistantInsightCard } from './AssistantInsightCard'
import { MealPreviewCard } from './MealPreviewCard'
import './AppPreview.css'

/**
 * Окно приложения для первого экрана: узкая панель разделов, план дня,
 * подсказка ассистента, список покупок и предпочтения. Статичный концепт с вымышленными данными.
 */
export function HeroWindow() {
  const { hero } = landingContent
  const { meals, labels, sidebar } = dashboardMock
  const doneCount = meals.filter((meal) => meal.done).length

  return (
    <figure className="hero-window app-window" data-ui="window" aria-label={`${hero.previewLabel}: ${labels.heroFigure}`}>
      <div className="app-window__chrome">
        <span className="app-window__dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
        <p className="app-window__url" aria-hidden="true">
          {labels.url}
        </p>
        <span className="concept-badge">{hero.previewLabel}</span>
      </div>

      <div className="hero-window__body">
        <ul className="hero-window__rail" aria-hidden="true">
          {sidebar.map((item) => (
            <li key={item.id} className={'active' in item && item.active ? 'is-active' : undefined}>
              <Icon name={item.icon} size={18} />
            </li>
          ))}
        </ul>

        <div className="hero-window__main">
          <div className="hero-window__head">
            <div>
              <p className="mock-muted">{dashboardMock.date}</p>
              <p className="hero-window__title">{dashboardMock.mealPlanTitle}</p>
            </div>
            <p className="mock-muted mono">{labels.progress(doneCount, meals.length)}</p>
          </div>
          <div className="hero-window__bar" aria-hidden="true">
            <span style={{ width: `${(doneCount / meals.length) * 100}%` }} />
          </div>

          <div className="hero-window__grid">
            <ul className="hero-window__meals">
              {meals.map((meal) => (
                <MealPreviewCard key={meal.id} meal={meal} compact />
              ))}
            </ul>

            <div className="hero-window__side">
              <AssistantInsightCard withIcon />
              <p className="hero-window__grocery">
                <Icon name="cart" size={18} />
                {labels.grocery}
              </p>
              <div className="hero-window__prefs">
                <p className="mock-label">{labels.prefsTitle}</p>
                <p className="hero-window__chips">
                  {dashboardMock.heroChips.map((chip) => (
                    <span key={chip} className="mock-chip">
                      {chip}
                    </span>
                  ))}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </figure>
  )
}
