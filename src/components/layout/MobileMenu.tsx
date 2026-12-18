import type { MouseEvent } from 'react'
import { sectionIds, type NavLink } from '../../content/landing'
import { ButtonLink } from '../ui/Button'

interface MobileMenuProps {
  id: string
  open: boolean
  links: readonly NavLink[]
  ctaLabel: string
  ariaLabel: string
  onNavigate: (event: MouseEvent<HTMLAnchorElement>, target: string) => void
  onCta: (event: MouseEvent<HTMLAnchorElement>) => void
}

/**
 * Раскрывающаяся панель навигации (disclosure, не модальный диалог),
 * поэтому фокус не захватывается. Закрытая панель скрыта атрибутом `hidden`.
 */
export function MobileMenu({ id, open, links, ctaLabel, ariaLabel, onNavigate, onCta }: MobileMenuProps) {
  return (
    <div id={id} className="mobile-menu" hidden={!open}>
      <nav aria-label={ariaLabel}>
        <ul className="mobile-menu__links">
          {links.map((link) => (
            <li key={link.id}>
              <a href={`#${link.target}`} className="mobile-menu__link" onClick={(e) => onNavigate(e, link.target)}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <ButtonLink href={`#${sectionIds.waitlist}`} className="mobile-menu__cta" size="lg" onClick={onCta}>
        {ctaLabel}
      </ButtonLink>
    </div>
  )
}
