import { dashboardMock } from '../../content/dashboardMock'
import { MealPreviewCard } from './MealPreviewCard'

export function MealPlanPreview() {
  return (
    <div className="mock-card meal-plan">
      <p className="mock-card__title">{dashboardMock.mealPlanTitle}</p>
      <ul className="meal-plan__list">
        {dashboardMock.meals.map((meal) => (
          <MealPreviewCard key={meal.id} meal={meal} />
        ))}
      </ul>
    </div>
  )
}
