import type { ComponentProps } from 'react'
import chevron from '../../assets/icons/ic_chevron_down.svg'
import activeChevron from '../../assets/icons/ic_chevron_down_active.svg'
import { Chip } from './Chip'

type DropdownTriggerProps = Omit<ComponentProps<typeof Chip>, 'leadingIcon' | 'trailingIcon'> & {
  applied?: boolean
}

export function DropdownTrigger({ applied, ...props }: DropdownTriggerProps) {
  return <Chip {...props} data-applied={applied || undefined} trailingIcon={applied ? activeChevron : chevron} />
}
