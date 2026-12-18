import type { ReactNode } from 'react'

interface SectionHeadingProps {
  id: string
  title: string
  description?: ReactNode
  tone?: 'dark' | 'light'
  className?: string
}

/** Заголовок секции: h2 и необязательный лид. Надписей капсом над заголовком нет. */
export function SectionHeading({ id, title, description, tone = 'dark', className }: SectionHeadingProps) {
  return (
    <div className={['section-heading', `section-heading--${tone}`, className].filter(Boolean).join(' ')}>
      <h2 id={id} className="section-heading__title">
        {title}
      </h2>
      {description && <p className="section-heading__desc">{description}</p>}
    </div>
  )
}
