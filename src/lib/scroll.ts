import type { MouseEvent } from 'react'

export function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/**
 * Плавно прокручивает к секции без изменения URL.
 * Фокус переносится на саму секцию (tabIndex=-1) без повторной прокрутки —
 * так клавиатурный пользователь продолжает навигацию с нужного места,
 * но поле формы не получает фокус неожиданно.
 */
export function scrollToSection(id: string): boolean {
  const target = document.getElementById(id)
  if (!target) return false
  target.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' })
  target.focus({ preventScroll: true })
  return true
}

/** Обработчик для якорных ссылок: сохраняет нативное поведение для Ctrl/Cmd+клика. */
export function handleAnchorClick(event: MouseEvent<HTMLAnchorElement>, id: string): void {
  if (event.defaultPrevented || event.button !== 0) return
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  if (scrollToSection(id)) event.preventDefault()
}
