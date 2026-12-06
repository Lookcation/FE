import { useState } from 'react'
import { ActionButton } from '../../../shared/ui/ActionButton'
import { BottomSheet } from '../../../shared/ui/BottomSheet'
import type { SalonFilter } from '../../../features/salons/salonFilters'
import { SalonFilterOptions } from './SalonFilterOptions'

type SalonFilterSheetProps = {
  filter: SalonFilter
  value: string[]
  onApply: (value: string[]) => void
  onClose: () => void
}

export function SalonFilterSheet({ filter, value, onApply, onClose }: SalonFilterSheetProps) {
  const [draft, setDraft] = useState(value)
  const showReset = filter === '스타일' || filter === '여행 편의'

  return (
    <BottomSheet
      title={filter}
      onClose={onClose}
      footer={
        <div className="salon-filter-actions">
          {showReset && (
            <ActionButton variant="outline" className="salon-filter-reset" onClick={() => setDraft([])}>
              초기화
            </ActionButton>
          )}
          <ActionButton variant="primary" onClick={() => onApply(draft)}>
            결과 보기
          </ActionButton>
        </div>
      }
    >
      <SalonFilterOptions filter={filter} selected={draft} onChange={setDraft} />
    </BottomSheet>
  )
}
