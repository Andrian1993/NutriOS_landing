import type { ReactNode } from 'react'

interface ContainerProps {
  children: ReactNode
  className?: string
  size?: 'default' | 'narrow'
}

export function Container({ children, className, size = 'default' }: ContainerProps) {
  return (
    <div className={['container', 'wrap', size === 'narrow' && 'container--narrow', className].filter(Boolean).join(' ')}>
      {children}
    </div>
  )
}
