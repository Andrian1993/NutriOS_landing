import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import './Button.css'

type Variant = 'primary' | 'secondary'
type Size = 'md' | 'lg' | 'sm'

interface CommonProps {
  variant?: Variant
  size?: Size
  children: ReactNode
  className?: string
}

function classes({ variant = 'primary', size = 'md', className }: Omit<CommonProps, 'children'>) {
  return ['btn', `btn--${variant}`, `btn--${size}`, className].filter(Boolean).join(' ')
}

export function Button({
  variant,
  size,
  className,
  children,
  type = 'button',
  ...rest
}: CommonProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type={type} className={classes({ variant, size, className })} {...rest}>
      {children}
    </button>
  )
}

export function ButtonLink({
  variant,
  size,
  className,
  children,
  ...rest
}: CommonProps & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a className={classes({ variant, size, className })} {...rest}>
      {children}
    </a>
  )
}
