export type SalonSummary = {
  id: string
  name: string
  area: string
  imageUrl: string | null
  tags: string[]
  startingPrice: number
  durationMinutes: number
}

export type SalonMenu = {
  name: string
  price: number
  description: string
}

export type SalonCoupon = SalonMenu & {
  japaneseName: string
  imageUrl: string | null
}

export type SalonDetail = SalonSummary & {
  category: string
  description: string
  gallery: { imageUrl: string | null; alt: string }[]
  menus: SalonMenu[]
  coupons: SalonCoupon[]
  extras: { name: string; price: number; from?: boolean }[]
  styles: { imageUrl: string | null; alt: string }[]
  amenities: { label: string; description: string }[]
  location: { landmark: string; directions: string; address?: string }
}
