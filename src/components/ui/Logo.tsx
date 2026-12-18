import { landingContent } from '../../content/landing'
import { Icon } from './Icon'

interface LogoProps {
  tone?: 'dark' | 'light'
}

/** Знак + словесный логотип. Текст «NutriOS» служит доступным именем. */
export function Logo({ tone = 'dark' }: LogoProps) {
  return (
    <span className={`logo logo--${tone}`}>
      <span className="logo__mark" aria-hidden="true">
        <Icon name="brandLeaf" size={20} />
      </span>
      <span className="logo__word" translate="no">{landingContent.brand.name}</span>
      <span className="visually-hidden">{` — ${landingContent.brand.tagline}`}</span>
    </span>
  )
}
