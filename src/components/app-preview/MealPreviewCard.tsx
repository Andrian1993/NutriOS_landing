import { dashboardMock, type MockMeal } from '../../content/dashboardMock'
import { Icon } from '../ui/Icon'

interface MealPreviewCardProps {
  meal: MockMeal
  /** Компактный вид для hero: кружок-отметка слева, без времени готовки */
  compact?: boolean
}

export function MealPreviewCard({ meal, compact = false }: MealPreviewCardProps) {
  return (
    <li className={['meal-card', compact && 'meal-card--compact', meal.done && 'is-done'].filter(Boolean).join(' ')}>
      {compact && (
        <span className="meal-card__check" aria-hidden="true">
          {meal.done && <Icon name="check" size={14} />}
        </span>
      )}
      <div className="meal-card__body">
        <p className="meal-card__meta">
          {meal.slot} · {meal.time}
        </p>
        <p className="meal-card__title">{meal.title}</p>
        {!compact && (
          <p className="meal-card__meta meal-card__prep">
            {meal.prep} · {meal.tags.join(', ')}
          </p>
        )}
      </div>
      {meal.done && (
        <span className="meal-card__done">
          {!compact && <Icon name="check" size={14} />}
          {dashboardMock.labels.done}
        </span>
      )}
    </li>
  )
}
