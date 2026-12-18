import { useEffect, type RefObject } from 'react'
import { track, type AnalyticsEvent } from '../services/analytics'

/** Отправляет событие аналитики один раз, когда элемент впервые попадает во вьюпорт. */
export function useTrackView(ref: RefObject<HTMLElement | null>, event: AnalyticsEvent | undefined) {
  useEffect(() => {
    const node = ref.current
    if (!node || !event || !('IntersectionObserver' in window)) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          track(event)
          observer.disconnect()
        }
      },
      // Секция считается «увиденной», когда её верх поднялся выше 60% высоты экрана.
      // Не используем threshold по доле площади: высокие секции на мобильных его не достигают.
      { rootMargin: '0px 0px -40% 0px' },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [ref, event])
}
