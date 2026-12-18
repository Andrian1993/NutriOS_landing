import type { MouseEvent } from 'react'
import { landingContent, legal } from '../../content/landing'
import { handleAnchorClick } from '../../lib/scroll'
import { track } from '../../services/analytics'
import { Logo } from '../ui/Logo'
import { Container } from './Container'
import './Footer.css'

interface LegalItemProps {
  href: string | null
  label: string
  pendingLabel: string
}

/** Пока адрес не задан, пункт показывается как текст «скоро», а не как ссылка-заглушка. */
function LegalItem({ href, label, pendingLabel }: LegalItemProps) {
  if (href) {
    return (
      <a className="footer__link" href={href}>
        {label}
      </a>
    )
  }
  return (
    <span className="footer__pending">
      {label} <span className="footer__soon">{pendingLabel}</span>
    </span>
  )
}

/**
 * Футер на тёмном фоне продолжает секцию листа ожидания (#waitlist, последняя в <main>).
 * Строка кредитов фотографий — одна, внизу (лицензии CC требуют указания авторов).
 */
export function Footer() {
  const { footer, nav, a11y } = landingContent

  const onNavClick = (event: MouseEvent<HTMLAnchorElement>, target: string) => {
    track('nav_link_click', { target, location: 'footer' })
    handleAnchorClick(event, target)
  }

  return (
    <footer className="footer">
      <Container>
        <div className="footer__end">
          <div className="footer__row">
            <div className="footer__brand">
              <Logo tone="light" />
              <p className="footer__desc">{footer.description}</p>
              <p className="footer__disclaimer">{footer.disclaimer}</p>
            </div>

            <nav aria-label={a11y.footerNav} className="footer__col">
              <p className="footer__title">{footer.navTitle}</p>
              <ul className="footer__list">
                {nav.links.map((link) => (
                  <li key={link.id}>
                    <a className="footer__link" href={`#${link.target}`} onClick={(e) => onNavClick(e, link.target)}>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="footer__col">
              <p className="footer__title">{footer.legalTitle}</p>
              <ul className="footer__list">
                <li>
                  <LegalItem href={legal.privacyPolicyUrl} label={footer.privacy} pendingLabel={footer.pending} />
                </li>
                <li>
                  <LegalItem href={legal.termsUrl} label={footer.terms} pendingLabel={footer.pending} />
                </li>
                {legal.contactUrl && (
                  <li>
                    <a className="footer__link" href={legal.contactUrl}>
                      {footer.contact}
                    </a>
                  </li>
                )}
              </ul>
            </div>
          </div>

          <div className="footer__bottom">
            <p>{footer.copyright}</p>
            <p className="footer__credits">{footer.photoCredits}</p>
          </div>
        </div>
      </Container>
    </footer>
  )
}
