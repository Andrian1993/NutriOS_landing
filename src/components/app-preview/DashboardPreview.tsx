import { dashboardMock } from '../../content/dashboardMock'
import { landingContent } from '../../content/landing'
import { AssistantInsightCard } from './AssistantInsightCard'
import { DailyOverview } from './DailyOverview'
import { MealPlanPreview } from './MealPlanPreview'
import { PreviewSidebar } from './PreviewSidebar'
import './AppPreview.css'

/** Полный макет приложения NutriOS с вымышленными данными (статичный). */
export function DashboardPreview() {
  const { journal, profile } = dashboardMock
  const { appPreview } = landingContent

  return (
    <figure className="dashboard app-window" data-ui="window" aria-label={appPreview.figureLabel}>
      <div className="app-window__chrome">
        <span className="app-window__dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
        <p className="app-window__url" aria-hidden="true">
          {dashboardMock.labels.url}
        </p>
        <span className="concept-badge">{appPreview.label}</span>
      </div>

      <div className="dashboard__frame">
        <PreviewSidebar />

        <div className="dashboard__main">
          <div>
            <p className="mock-muted">{dashboardMock.date}</p>
            <p className="dashboard__greeting">{dashboardMock.greeting}</p>
          </div>

          <DailyOverview />

          <div className="dashboard__grid">
            <MealPlanPreview />

            <div className="dashboard__col">
              <AssistantInsightCard />

              <div className="mock-card">
                <p className="mock-card__title">{journal.title}</p>
                <ul className="journal__list">
                  {journal.entries.map((entry) => (
                    <li key={entry.id}>
                      <span className="journal__day">{entry.day} ·</span> {entry.text}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="mock-card dashboard__profile">
            <p className="mock-card__title">{profile.title}</p>
            <dl className="profile__rows">
              {profile.rows.map((row) => (
                <div key={row.id}>
                  <dt>{row.label}</dt>
                  <dd>{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </figure>
  )
}
