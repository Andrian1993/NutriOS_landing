import { useRef, type CSSProperties, type ReactNode } from 'react'
import { useTrackView } from '../../hooks/useTrackView'
import type { AnalyticsEvent } from '../../services/analytics'
import { Container } from './Container'

interface SectionProps {
  id: string
  /** id заголовка секции — используется как доступное имя региона */
  labelledBy: string
  tone?: 'warm' | 'surface' | 'forest'
  className?: string
  children: ReactNode
  /** Событие аналитики при первом показе секции */
  viewEvent?: AnalyticsEvent
  /** Высота секции в экранах на десктопе: 1 или 2 */
  screens?: 1 | 2
  /** Высота на телефоне (до 640px), если отличается: контент, который не влезает в экран, получает ровно два */
  phoneScreens?: 1 | 2
  /** Момент прокрутки из скилла (public/assets/moments), например `word-highlight` */
  moment?: string
  /** Класс контейнера внутри секции */
  containerClassName?: string
}

export function Section({
  id,
  labelledBy,
  tone = 'warm',
  className,
  children,
  viewEvent,
  screens = 1,
  phoneScreens,
  moment,
  containerClassName,
}: SectionProps) {
  const ref = useRef<HTMLElement>(null)
  useTrackView(ref, viewEvent)

  return (
    <section
      ref={ref}
      id={id}
      aria-labelledby={labelledBy}
      tabIndex={-1}
      className={['section', `section--${tone}`, className].filter(Boolean).join(' ')}
      style={{ '--h': screens, '--hm': phoneScreens ?? screens } as CSSProperties}
      data-moment={moment}
    >
      <Container className={containerClassName}>{children}</Container>
    </section>
  )
}
