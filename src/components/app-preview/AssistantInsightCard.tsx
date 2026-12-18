import { dashboardMock } from '../../content/dashboardMock'
import { Icon } from '../ui/Icon'

interface AssistantInsightCardProps {
  /** Иконка рядом с заголовком (в hero-превью) */
  withIcon?: boolean
}

export function AssistantInsightCard({ withIcon = false }: AssistantInsightCardProps) {
  const { insight } = dashboardMock
  return (
    <div className="insight-card">
      <p className="insight-card__head">
        {withIcon && <Icon name="sparkles" size={16} />}
        {insight.title}
      </p>
      <p className="insight-card__text">{insight.text}</p>
      <p className="insight-card__note">{insight.note}</p>
    </div>
  )
}
