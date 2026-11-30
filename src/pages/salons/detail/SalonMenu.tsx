import { SalonImage } from '../../../features/salons/components/SalonImage'
import { formatYen } from '../../../features/salons/formatYen'
import type { SalonDetail } from '../../../features/salons/types'

export function SalonMenu({ menus, coupons, extras }: Pick<SalonDetail, 'menus' | 'coupons' | 'extras'>) {
  return (
    <section className="salon-section">
      <h2>예약 메뉴 및 가격</h2>
      <div>
        {menus.map((menu) => (
          <div className="salon-menu-row" key={menu.name}>
            <div className="salon-price-row"><h3>{menu.name}</h3><strong>{formatYen(menu.price)}</strong></div>
            <p>{menu.description}</p>
          </div>
        ))}
      </div>
      {coupons.length > 0 && (
        <div className="salon-coupons">
          <h3>쿠폰</h3>
          {coupons.map((coupon) => (
            <div className="salon-coupon" key={coupon.name}>
              <SalonImage src={coupon.imageUrl} />
              <div className="salon-menu-row">
                <div className="salon-price-row"><h3>{coupon.name}</h3><strong>{formatYen(coupon.price)}부터</strong></div>
                <p lang="ja">{coupon.japaneseName}</p>
                <p>{coupon.description}</p>
              </div>
            </div>
          ))}
        </div>
      )}
      {extras.length > 0 && (
        <div className="salon-extras">
          <h3>추가 요금</h3>
          {extras.map((extra) => <div className="salon-price-row" key={extra.name}>
            <span>{extra.name}</span><strong>+{formatYen(extra.price)}{extra.from && '부터'}</strong>
          </div>)}
        </div>
      )}
      <p>예약처에서 최종 금액과 이용 조건을 확인해 주세요.</p>
    </section>
  )
}
