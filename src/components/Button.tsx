import type { ReactNode } from 'react'
import { ArrowRight01Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import './Button.css'

type ButtonProps = {
  href: string
  variant?: 'primary' | 'secondary' | 'text'
  children: ReactNode
}

export function Button({ href, variant = 'primary', children }: ButtonProps) {
  return (
    <a className={`button button-${variant}`} href={href}>
      {children}
      {variant === 'text' && <HugeiconsIcon icon={ArrowRight01Icon} size={16} />}
    </a>
  )
}
