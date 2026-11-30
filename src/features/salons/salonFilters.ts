export const salonFilters = ['지역', '가격', '스타일', '여행 편의'] as const
export type SalonFilter = (typeof salonFilters)[number]
export type SalonFilterSelection = Record<SalonFilter, string[]>

export const emptySalonFilters: SalonFilterSelection = {
  지역: [], 가격: [], 스타일: [], '여행 편의': [],
}
