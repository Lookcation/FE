import type { ComponentPropsWithoutRef } from 'react'
import './Chip.css'

type ChipProps = ComponentPropsWithoutRef<'button'> & {
  leadingIcon?: string
  trailingIcon?: string
  variant?: 'outlined' | 'plain'
}

export function Chip({ children, leadingIcon, trailingIcon, variant = 'outlined', className = '', type = 'button', ...props }: ChipProps) {
  return (
    <button type={type} className={`chip chip--${variant} ${className}`} {...props}>
      {leadingIcon && <img src={leadingIcon} alt="" />}
      <span className="chip__label">{children}</span>
      {trailingIcon && <img src={trailingIcon} alt="" />}
    </button>
  )
}
