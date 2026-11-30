import { IconButton } from '../../../shared/ui/IconButton'
import { useState } from 'react'
import copyIcon from '../../../assets/icons/ic_copy.svg'

const questions = [
  ['이 사진과 같은 헤어스타일로 시술받을 수 있나요?', 'この写真のようなヘアアレンジをお願いできますか？'],
  ['제가 가져간 리본을 사용해서 시술받을 수 있나요?', '持参したリボンを使っていただくことはできますか？'],
  ['○월 ○일 오전 ○시쯤 예약할 수 있나요?', '○月○日の午前○時ごろに予約できますか？'],
]

export function BookingGuide() {
  const [notice, setNotice] = useState('')
  async function copy(phrase: string) {
    try {
      await navigator.clipboard.writeText(phrase)
      setNotice('문의 문장을 복사했어요.')
    } catch {
      setNotice('문장을 길게 눌러 복사해 주세요.')
    }
  }

  return (
    <>
      <section className="salon-section">
        <h2>예약 방법</h2>
        <p>예약처에서 메뉴와 가격을 확인하고, 방문 날짜와 시간을 선택해 주세요.</p>
      </section>
      <section className="salon-section">
        <h2>예약 전 확인사항</h2>
        <div><h3>스타일 사진 준비</h3><p>원하는 스타일 사진을 준비하고, 같은 스타일로 시술 가능한지 매장에 문의해 주세요.</p></div>
        <div><h3>액세서리 및 추가 요금</h3><p>리본이나 헤어핀을 매장에서 제공하는지, 직접 가져와야 하는지 확인해 주세요. 추가 요금도 함께 확인해 주세요.</p></div>
        <div><h3>방문 및 예약 조건</h3><p>매장 위치와 시술 소요 시간, 예약 변경·취소 조건을 확인해 주세요.</p></div>
      </section>
      <section className="salon-section">
        <h2>일본어 문의 문장</h2>
        {questions.map(([label, phrase]) => (
          <div className="salon-phrase" key={phrase}>
            <div><p>{label}</p><span lang="ja">{phrase}</span></div>
            <IconButton icon={copyIcon} onClick={() => copy(phrase)} aria-label={`${label} 일본어 복사`} />
          </div>
        ))}
        <p>날짜와 시간은 실제 문의 전에 수정해 주세요.</p>
        {notice && <p role="status">{notice}</p>}
      </section>
    </>
  )
}
