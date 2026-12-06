import type { SalonSummary } from './types'

export const salonSortLabels = {
  popular: '인기순',
  priceAsc: '가격 낮은 순',
  priceDesc: '가격 높은 순',
} as const

export type SalonSort = keyof typeof salonSortLabels

export function sortSalons(salons: SalonSummary[], sort: SalonSort) {
  if (sort === 'popular') return salons
  const direction = sort === 'priceAsc' ? 1 : -1
  return [...salons].sort((a, b) => direction * (a.startingPrice - b.startingPrice))
}
