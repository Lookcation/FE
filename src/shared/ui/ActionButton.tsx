import type { ComponentPropsWithoutRef } from 'react'
import './ActionButton.css'

type ActionButtonProps = ComponentPropsWithoutRef<'button'> & {
  variant: 'primary' | 'outline' | 'text'
  icon?: string
}

export function ActionButton({ children, variant, icon, className = '', type = 'button', ...props }: ActionButtonProps) {
  return (
    <button className={`action-button action-button--${variant} ${className}`} type={type} {...props}>
      {children}
      {icon && <img src={icon} alt="" />}
    </button>
  )
}
