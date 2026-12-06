import searchIcon from '../../../assets/icons/ic_search_empty.svg'
import { ActionButton } from '../../../shared/ui/ActionButton'

export function SalonFilterEmpty({ onReset }: { onReset: () => void }) {
  return (
    <div className="salon-filter-empty">
      <img src={searchIcon} alt="" width="40" height="40" />
      <div role="status">
        <h2>조건에 맞는 헤어숍이 없어요</h2>
        <p>필터를 변경해 다시 찾아보세요.</p>
      </div>
      <ActionButton variant="outline" onClick={onReset}>필터 초기화</ActionButton>
    </div>
  )
}
