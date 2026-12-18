import { dashboardMock } from '../../content/dashboardMock'

export function DailyOverview() {
  const { overview } = dashboardMock
  return (
    <div className="daily-overview">
      <p className="visually-hidden">{overview.title}</p>
      <dl className="daily-overview__stats">
        {overview.stats.map((stat) => (
          <div key={stat.id} className={`daily-overview__stat${stat.id === 'meals' ? ' is-accent' : ''}`}>
            <dt>{stat.label}</dt>
            <dd>
              <strong>{stat.value}</strong>
              <span>{stat.hint}</span>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
