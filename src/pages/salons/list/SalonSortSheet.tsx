import { useId, useState } from 'react'
import { salonSortLabels, type SalonSort } from '../../../features/salons/salonSort'
import { ActionButton } from '../../../shared/ui/ActionButton'
import { BottomSheet } from '../../../shared/ui/BottomSheet'

type SalonSortSheetProps = {
  value: SalonSort
  onApply: (value: SalonSort) => void
  onClose: () => void
}

export function SalonSortSheet({ value, onApply, onClose }: SalonSortSheetProps) {
  const [draft, setDraft] = useState(value)
  const group = useId()

  return (
    <BottomSheet
      title="정렬 기준"
      onClose={onClose}
      footer={
        <div className="salon-filter-actions">
          <ActionButton variant="primary" onClick={() => onApply(draft)}>결과 보기</ActionButton>
        </div>
      }
    >
      <div className="salon-sort-options" role="radiogroup" aria-label="정렬 기준">
        {(Object.keys(salonSortLabels) as SalonSort[]).map(sort => (
          <label key={sort} className="salon-sort-option">
            {salonSortLabels[sort]}
            <input type="radio" name={group} value={sort} checked={draft === sort} onChange={() => setDraft(sort)} />
          </label>
        ))}
      </div>
    </BottomSheet>
  )
}
