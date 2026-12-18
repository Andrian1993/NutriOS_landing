/**
 * Минимальный адаптер аналитики.
 *
 * События отправляются как DOM CustomEvent `nutrios:analytics` на window и
 * дублируются в Vercel Web Analytics как custom events (видны в дашборде на
 * тарифах Pro/Enterprise). Просмотры страниц собирает компонент <Analytics />.
 * В payload запрещены email и любые другие персональные данные.
 */

import { track as vercelTrack } from '@vercel/analytics'

export type AnalyticsEvent =
  | 'hero_cta_click'
  | 'nav_link_click'
  | 'feature_section_view'
  | 'app_preview_view'
  | 'waitlist_form_submit'
  | 'waitlist_form_success'
  | 'waitlist_form_error'

export type AnalyticsProps = Record<string, string | number | boolean>

export const ANALYTICS_DOM_EVENT = 'nutrios:analytics'

export function track(event: AnalyticsEvent, props: AnalyticsProps = {}): void {
  if (typeof window === 'undefined') return
  window.dispatchEvent(new CustomEvent(ANALYTICS_DOM_EVENT, { detail: { event, ...props } }))
  vercelTrack(event, props)
  if (import.meta.env.DEV) {
    console.debug('[analytics]', event, props)
  }
}
