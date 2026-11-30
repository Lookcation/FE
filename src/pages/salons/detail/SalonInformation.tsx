import { useState } from 'react'
import externalIcon from '../../../assets/icons/ic_external_link_12.svg'
import bookingIcon from '../../../assets/icons/ic_external_link_14.svg'
import arrowIcon from '../../../assets/icons/ic_arrow_right_gray.svg'
import pinIcon from '../../../assets/icons/ic_map_pin.svg'
import { SalonImage } from '../../../features/salons/components/SalonImage'
import type { SalonDetail } from '../../../features/salons/types'
import { ActionButton } from '../../../shared/ui/ActionButton'
import { SalonInfoTabs, type SalonInfoTab } from './SalonInfoTabs'
import { BookingGuide } from './BookingGuide'
import { SalonMenu } from './SalonMenu'
import './SalonInformation.css'

export function SalonInformation({ salon }: { salon: SalonDetail }) {
  const [tab, setTab] = useState<SalonInfoTab>('information')

  return (
    <>
      <SalonInfoTabs value={tab} onChange={setTab} />
      {tab === 'booking' ? <BookingGuide /> : (
        <>
          <SalonMenu menus={salon.menus} coupons={salon.coupons} extras={salon.extras} />
          {salon.styles.length > 0 && (
            <section className="salon-section">
              <div className="salon-price-row">
                <h2>시술 스타일 예시</h2>
                <ActionButton variant="text" icon={arrowIcon} disabled>전체 보기</ActionButton>
              </div>
              <div className="salon-style-photos">
                {salon.styles.map((style) => <SalonImage key={style.alt} src={style.imageUrl} alt={style.alt} />)}
              </div>
            </section>
          )}
          {salon.amenities.length > 0 && (
            <section className="salon-section">
              <h2>여행 편의</h2>
              {salon.amenities.map((amenity) => (
                <div key={amenity.label}><h3>{amenity.label}</h3><p>{amenity.description}</p></div>
              ))}
            </section>
          )}
          <section className="salon-section">
            <h2>위치 &amp; 오시는 길</h2>
            <div className="salon-location">
              <img src={pinIcon} alt="" />
              <span>{salon.location.landmark}</span>
              <p>{salon.location.directions}</p>
            </div>
            {salon.location.address && <p>{salon.location.address}</p>}
            <ActionButton variant="outline" icon={externalIcon} disabled>지도 보기</ActionButton>
          </section>
        </>
      )}
      <footer className="salon-booking">
        <ActionButton variant="primary" icon={bookingIcon} disabled>예약하기</ActionButton>
      </footer>
    </>
  )
}
