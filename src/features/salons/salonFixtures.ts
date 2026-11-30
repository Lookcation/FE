import type { SalonDetail, SalonSummary } from './types'

function sampleStudio(summary: SalonSummary, style: string): SalonDetail {
  const photo = { imageUrl: summary.imageUrl, alt: `${summary.name}의 ${style}` }

  return {
    ...summary,
    category: '헤어 스타일링',
    description: `${summary.area.split(' · ')[1]}에서 ${style}을 만날 수 있는 헤어숍이에요.`,
    gallery: [photo],
    menus: [{ name: style, price: summary.startingPrice, description: `예상 소요 약 ${summary.durationMinutes}분` }],
    styles: [photo],
    coupons: [],
    extras: [],
    amenities: [{ label: '스타일 요청', description: summary.tags.join(' · ') }],
    location: { landmark: summary.area, directions: '정확한 위치는 예약 시 확인해 주세요.' },
  }
}

const studioTags = ['사진 상담 가능', '액세서리 지참 가능']

export const salonFixtures: SalonDetail[] = [
  sampleStudio({
    id: 'miette-ribbon-atelier', name: 'Miette Ribbon Atelier', area: '도쿄 · 신주쿠',
    imageUrl: null, tags: studioTags, startingPrice: 4500, durationMinutes: 40,
  }, '로우 번 스타일링'),
  sampleStudio({
    id: 'reverie-hair-room', name: 'Rêverie Hair Room', area: '도쿄 · 시부야',
    imageUrl: null, tags: studioTags, startingPrice: 3800, durationMinutes: 30,
  }, '하프 업 스타일링'),
  sampleStudio({
    id: 'bow-and-bloom-studio', name: 'Bow & Bloom Studio', area: '도쿄 · 하라주쿠',
    imageUrl: null, tags: studioTags, startingPrice: 5000, durationMinutes: 45,
  }, '리본 스타일링'),
  {
    id: 'aries-yaesu',
    name: '아리에스 야에스점',
    area: '도쿄 · 도쿄역 야에스',
    imageUrl: null,
    startingPrice: 2000,
    durationMinutes: 30,
    tags: ['헤어 스타일링 쿠폰'],
    category: '헤어 스타일링 쿠폰',
    description: '도쿄역 야에스 중앙 출구에서 도보 5분인 헤어 스타일링 전문점',
    gallery: [
      { imageUrl: null, alt: '아리에스 야에스점의 헤어 스타일링' },
      { imageUrl: null, alt: '아리에스 야에스점 매장 내부' },
      { imageUrl: null, alt: '아리에스 야에스점의 스타일링 공간' },
    ],
    menus: [
      { name: '유카타 착용', price: 3300, description: '浴衣 着付け · 준비물은 매장 안내 확인' },
      { name: '풀 메이크업', price: 3500, description: 'フルメイク · 메이크업 전 맨얼굴로 방문' },
    ],
    coupons: [
      { name: '헤어 스타일링', japaneseName: 'ヘアセット', imageUrl: null, price: 3000,
        description: '평일 10시 전 또는 토·일·공휴일 · 이른 아침 추가 요금' },
      { name: '신규 고객 헤어 스타일링', japaneseName: 'ご新規様ヘアセット', imageUrl: null, price: 2000,
        description: '신규 고객 · 평일 10시 이후 · 12월 23일까지' },
    ],
    extras: [
      { name: '리본 땋기 · 헤어 스타일링에 추가', price: 300, from: true },
      { name: '펄 핀 · 최대 6개', price: 300 },
    ],
    styles: [{ imageUrl: null, alt: '길게 땋아 내린 헤어 스타일링' }],
    amenities: [
      { label: '언어 지원', description: '한국어·영어 응대 여부 확인 필요' },
      { label: '스타일 요청', description: '땋아 내린 스타일 예시 제공 · 추가 장식은 메뉴에서 선택' },
      { label: '시술 조건', description: '롱 헤어·이른 아침에는 추가 요금이 적용될 수 있어요.' },
    ],
    location: {
      landmark: '도쿄역 야에스 중앙 출구',
      directions: 'JR 도쿄역 야에스 중앙 출구에서 도보 5분',
      address: '도쿄도 주오구 니혼바시 3-4-14 야에스 N3빌딩 2층',
    },
  },
]
