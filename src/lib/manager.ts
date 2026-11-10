// Connection to 3H Manager, the owner's management app.
export const MANAGER_URL = (process.env.NEXT_PUBLIC_MANAGER_URL || 'https://3h-apartment-manager.vercel.app').replace(/\/$/, '')

/** Built-in prices, used when 3H Manager can't be reached: floor 1, floor 2, floors 3–4. */
export const DEFAULT_PRICES = [500_000, 550_000, 600_000]

/** Nightly price per tier as set in 3H Manager > Cài đặt > Phòng. Refreshed at most once an hour. */
export async function getPrices(): Promise<number[]> {
  try {
    const res = await fetch(`${MANAGER_URL}/api/public/rates`, { next: { revalidate: 3600 } })
    if (!res.ok) throw new Error(`rates ${res.status}`)
    const data = (await res.json()) as { tiers?: (number | null)[] }
    return DEFAULT_PRICES.map((p, i) => {
      const v = data.tiers?.[i]
      return typeof v === 'number' && v > 0 ? v : p
    })
  } catch {
    return DEFAULT_PRICES
  }
}

export interface Availability {
  nights: number
  free: number
  byTier: number[]
}
