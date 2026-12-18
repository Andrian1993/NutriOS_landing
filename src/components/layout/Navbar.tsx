import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { landingContent, sectionIds } from '../../content/landing'
import { handleAnchorClick, prefersReducedMotion } from '../../lib/scroll'
import { track } from '../../services/analytics'
import { ButtonLink } from '../ui/Button'
import { Icon } from '../ui/Icon'
import { Logo } from '../ui/Logo'
import { Container } from './Container'
import { MobileMenu } from './MobileMenu'
import './Navbar.css'

const MENU_ID = 'mobile-menu'

export function Navbar() {
  const { nav, a11y } = landingContent
  const [menuOpen, setMenuOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        toggleRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  const onNavClick = (event: MouseEvent<HTMLAnchorElement>, target: string) => {
    track('nav_link_click', { target })
    setMenuOpen(false)
    handleAnchorClick(event, target)
  }

  const onCtaClick = (event: MouseEvent<HTMLAnchorElement>) => {
    track('hero_cta_click', { location: 'navbar' })
    setMenuOpen(false)
    handleAnchorClick(event, sectionIds.waitlist)
  }

  const onLogoClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    setMenuOpen(false)
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
  }

  return (
    <header className="navbar">
      <Container className="navbar__inner">
        <a href="#top" className="navbar__brand" aria-label={a11y.homeLink} onClick={onLogoClick}>
          <Logo />
        </a>

        <nav className="navbar__nav" aria-label={a11y.mainNav}>
          <ul className="navbar__links">
            {nav.links.map((link) => (
              <li key={link.id}>
                <a href={`#${link.target}`} className="navbar__link" onClick={(e) => onNavClick(e, link.target)}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="navbar__actions">
          <ButtonLink href={`#${sectionIds.waitlist}`} size="sm" className="navbar__cta" onClick={onCtaClick}>
            <span className="navbar__cta-full">{nav.cta}</span>
            <span className="navbar__cta-short">{nav.ctaShort}</span>
          </ButtonLink>

          <button
            ref={toggleRef}
            type="button"
            className="navbar__toggle"
            aria-expanded={menuOpen}
            aria-controls={MENU_ID}
            aria-label={menuOpen ? a11y.closeMenu : a11y.openMenu}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <Icon name={menuOpen ? 'close' : 'menu'} />
          </button>
        </div>
      </Container>

      <MobileMenu
        id={MENU_ID}
        open={menuOpen}
        links={nav.links}
        ctaLabel={nav.cta}
        ariaLabel={a11y.mainNav}
        onNavigate={onNavClick}
        onCta={onCtaClick}
      />
    </header>
  )
}
