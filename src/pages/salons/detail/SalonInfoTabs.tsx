import './SalonInfoTabs.css'

export type SalonInfoTab = 'information' | 'booking'

const tabs = [
  { value: 'information', label: '헤어숍 정보' },
  { value: 'booking', label: '예약 안내' },
] as const

type SalonInfoTabsProps = {
  value: SalonInfoTab
  onChange: (value: SalonInfoTab) => void
}

export function SalonInfoTabs({ value, onChange }: SalonInfoTabsProps) {
  return (
    <div className="salon-info-tabs" role="group" aria-label="상세 정보 선택">
      {tabs.map((tab) => (
        <button key={tab.value} type="button" aria-pressed={value === tab.value} onClick={() => onChange(tab.value)}>
          <span>{tab.label}</span>
        </button>
      ))}
    </div>
  )
}
