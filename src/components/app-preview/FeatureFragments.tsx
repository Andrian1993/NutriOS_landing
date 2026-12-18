import type { ReactNode } from 'react'
import { dashboardMock } from '../../content/dashboardMock'
import type { FeatureId } from '../../content/landing'
import { Icon } from '../ui/Icon'
import './AppPreview.css'

/** Галочка-квадрат для списков в макетах (не элемент управления) */
function Check() {
  return (
    <span className="frag-check" aria-hidden="true">
      <Icon name="check" size={12} />
    </span>
  )
}

function WeekFragment() {
  const { week } = dashboardMock.features
  return (
    <div className="frag">
      <ul className="frag-week__days">
        {week.days.map((day) => (
          <li key={day.id} className={['frag-week__day', 'today' in day && day.today && 'is-today'].filter(Boolean).join(' ')}>
            {day.label}
            <span className="frag-week__dots">
              {Array.from({ length: day.meals }, (_, i) => (
                <span key={i} />
              ))}
            </span>
          </li>
        ))}
      </ul>
      <ul>
        {week.rows.map((row) => (
          <li key={row.id} className="frag-row">
            <span className="frag-row__meta">{row.slot}</span>
            <span className="frag-row__main">{row.title}</span>
            <span className="frag-row__meta">{row.prep}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function ProfileFragment() {
  return (
    <div className="frag">
      <p className="frag-chips">
        {dashboardMock.features.profileChips.map((chip) => (
          <span key={chip.id} className={chip.on ? 'mock-chip is-on' : 'mock-chip'}>
            {chip.label}
          </span>
        ))}
      </p>
    </div>
  )
}

function AssistantFragment() {
  const { assistant } = dashboardMock.features
  return (
    <div className="frag">
      <p className="frag-chat__q">{assistant.question}</p>
      <p className="frag-chat__a">{assistant.answer}</p>
    </div>
  )
}

function GroceryFragment() {
  return (
    <div className="frag">
      <ul>
        {dashboardMock.features.grocery.map((item) => (
          <li key={item.id} className={item.done ? 'frag-row is-done' : 'frag-row'}>
            <Check />
            <span className="frag-row__main">{item.label}</span>
            <span className="frag-row__meta">{item.qty}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function RecipesFragment() {
  const { recipes } = dashboardMock.features
  return (
    <div className="frag">
      <p className="frag-search">
        <Icon name="search" size={16} />
        {recipes.query}
      </p>
      <ul>
        {recipes.results.map((item) => (
          <li key={item.id} className="frag-row">
            <span className="frag-row__main">{item.title}</span>
            <span className="frag-row__meta">{item.prep}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function JournalFragment() {
  return (
    <div className="frag">
      <ul>
        {dashboardMock.features.journal.map((entry) => (
          <li key={entry.id} className="frag-row">
            <span className="frag-row__meta">{entry.day}</span>
            <span className="frag-row__main">{entry.text}</span>
            <span className="frag-mark">{entry.mark}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

const screens: Record<FeatureId, () => ReactNode> = {
  planning: WeekFragment,
  profile: ProfileFragment,
  assistant: AssistantFragment,
  grocery: GroceryFragment,
  recipes: RecipesFragment,
  journal: JournalFragment,
}

export function FeatureFragment({ id }: { id: FeatureId }) {
  const Screen = screens[id]
  return <Screen />
}
