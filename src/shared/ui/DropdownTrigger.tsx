import type { ComponentProps } from 'react'
import chevron from '../../assets/icons/ic_chevron_down.svg'
import { Chip } from './Chip'

type DropdownTriggerProps = Omit<ComponentProps<typeof Chip>, 'leadingIcon' | 'trailingIcon'>

export function DropdownTrigger(props: DropdownTriggerProps) {
  return <Chip {...props} trailingIcon={chevron} />
}
