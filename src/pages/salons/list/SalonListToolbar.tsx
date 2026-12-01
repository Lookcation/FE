import { useState } from 'react'
import { salonFilters, type SalonFilter, type SalonFilterSelection } from '../../../features/salons/salonFilters'
import { salonSortLabels, type SalonSort } from '../../../features/salons/salonSort'
import { DropdownTrigger } from '../../../shared/ui/DropdownTrigger'
import { SalonFilterSheet } from './SalonFilterSheet'
import { SalonSortSheet } from './SalonSortSheet'

function filterLabel(filter: SalonFilter, selected: string[]) {
  if (!selected.length) return filter
  if (filter === '지역') return selected.join(' · ')
  if (selected.length === 1) return selected[0]
  return `${filter} · ${selected.length}`
}

type SalonListToolbarProps = {
  applied: SalonFilterSelection
  onApply: (filter: SalonFilter, value: string[]) => void
  sort: SalonSort
  onSortChange: (sort: SalonSort) => void
}

export function SalonListToolbar({ applied, onApply, sort, onSortChange }: SalonListToolbarProps) {
  const [activeSheet, setActiveSheet] = useState<SalonFilter | '정렬' | null>(null)

  function openSheet(button: HTMLButtonElement, sheet: SalonFilter | '정렬') {
    button.focus({ preventScroll: true })
    setActiveSheet(sheet)
  }

  function closeSheet() {
    setActiveSheet(null)
  }

  return (
    <div className="salon-list-toolbar">
      <div className="salon-list-filters" role="group" aria-label="헤어숍 필터">
        {salonFilters.map((filter) => (
          <DropdownTrigger
            key={filter}
            applied={applied[filter].length > 0}
            aria-label={[filter, ...applied[filter]].join(', ')}
            aria-haspopup="dialog"
            aria-expanded={activeSheet === filter}
            onClick={(event) => openSheet(event.currentTarget, filter)}
          >
            {filterLabel(filter, applied[filter])}
          </DropdownTrigger>
        ))}
      </div>
      <DropdownTrigger
        className="salon-list-sort"
        variant="plain"
        aria-label={`정렬 기준 ${salonSortLabels[sort]}`}
        aria-haspopup="dialog"
        aria-expanded={activeSheet === '정렬'}
        onClick={(event) => openSheet(event.currentTarget, '정렬')}
      >
        {salonSortLabels[sort]}
      </DropdownTrigger>
      {activeSheet === '정렬' ? (
        <SalonSortSheet value={sort} onClose={closeSheet} onApply={value => {
          onSortChange(value)
          closeSheet()
        }} />
      ) : activeSheet && (
        <SalonFilterSheet
          filter={activeSheet}
          value={applied[activeSheet]}
          onClose={closeSheet}
          onApply={value => {
            onApply(activeSheet, value)
            closeSheet()
          }}
        />
      )}
    </div>
  )
}
