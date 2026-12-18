import { dashboardMock } from '../../content/dashboardMock'
import { Icon } from '../ui/Icon'

/** Статичная боковая панель макета: не ссылки и не кнопки, а просто список. */
export function PreviewSidebar() {
  return (
    <div className="preview-sidebar">
      <p className="preview-sidebar__brand" aria-hidden="true">
        <span className="preview-sidebar__mark">
          <Icon name="brandLeaf" size={15} />
        </span>
        NutriOS
      </p>
      <ul className="preview-sidebar__list">
        {dashboardMock.sidebar.map((item) => (
          <li
            key={item.id}
            className={`preview-sidebar__item${'active' in item && item.active ? ' is-active' : ''}`}
          >
            <Icon name={item.icon} size={18} />
            {item.label}
          </li>
        ))}
      </ul>
      <div className="preview-sidebar__user">
        <span className="avatar" aria-hidden="true">
          {dashboardMock.user.initials}
        </span>
        {dashboardMock.user.name}
      </div>
    </div>
  )
}
