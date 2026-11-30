import { DropdownTrigger } from '../../../shared/ui/DropdownTrigger'

const filters = ['지역', '가격', '스타일', '여행 편의']

export function SalonListToolbar() {
  return (
    <div className="salon-list-toolbar">
      <div className="salon-list-filters" role="group" aria-label="헤어숍 필터">
        {filters.map((filter) => (
          <DropdownTrigger key={filter} disabled>{filter}</DropdownTrigger>
        ))}
      </div>
      <DropdownTrigger className="salon-list-sort" variant="plain" aria-label="정렬 기준 추천순" disabled>
        추천순
      </DropdownTrigger>
    </div>
  )
}
