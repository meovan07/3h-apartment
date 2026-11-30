export interface Room {
  id: number
  priceVND: number
  monthlyVND: number
  size: number
  maxGuests: number
  imgSrc: string
}

export const rooms: Room[] = [
  {
    id: 1,
    priceVND: 500_000,
    monthlyVND: 26_000_000,
    size: 54,
    maxGuests: 4,
    imgSrc: '/images/bep-phong-an-101.jpg',
  },
  {
    id: 2,
    priceVND: 550_000,
    monthlyVND: 12_500_000,
    size: 27,
    maxGuests: 2,
    imgSrc: '/images/phong-ngu-tu-ao.jpg',
  },
  {
    id: 3,
    priceVND: 600_000,
    monthlyVND: 13_000_000,
    size: 27,
    maxGuests: 2,
    imgSrc: '/images/phong-ngu-ban-cong.jpg',
  },
]

// icon keys only — names/descs live in translations
export const amenityIcons = [
  'Wifi',
  'ArrowUpDown',
  'Car',
  'UtensilsCrossed',
  'WashingMachine',
  'Sun',
  'PlaneLanding',
  'Sparkles',
]

export interface PricingTier {
  id: number
  priceVND: number
  monthlyVND: number
  hot?: boolean
}

export const pricingTiers: PricingTier[] = [
  { id: 1, priceVND: 500_000, monthlyVND: 26_000_000 },
  { id: 2, priceVND: 550_000, monthlyVND: 12_500_000, hot: true },
  { id: 3, priceVND: 600_000, monthlyVND: 13_000_000 },
]

export interface Distance {
  dist: string
  time: string
}

export const distances: Distance[] = [
  { dist: '1 km',   time: '10 min walk · 3 min bike' },
  { dist: '3.5 km', time: '8 min drive · 15 min bike' },
  { dist: '4 km',   time: '10 min drive · 15 min bike' },
  { dist: '6 km',   time: '15 min drive' },
  { dist: '22 km',  time: '35 min drive' },
]
