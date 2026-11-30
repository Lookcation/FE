import type { ComponentPropsWithoutRef } from 'react'
import './IconButton.css'

type IconButtonProps = Omit<ComponentPropsWithoutRef<'button'>, 'children'> & {
  icon: string
  'aria-label': string
}

export function IconButton({ icon, className = '', type = 'button', ...props }: IconButtonProps) {
  return (
    <button type={type} className={`icon-button ${className}`} {...props}>
      <img src={icon} alt="" />
    </button>
  )
}
