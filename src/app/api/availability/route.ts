import { MANAGER_URL, type Availability } from '@/lib/manager'
import { NextRequest, NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'

// Keep Manager requests same-origin for visitors and expose aggregate counts only.
export async function GET(request: NextRequest) {
  const from = request.nextUrl.searchParams.get('from') ?? ''
  const to = request.nextUrl.searchParams.get('to') ?? ''
  const iso = /^\d{4}-\d{2}-\d{2}$/
  const nights = (Date.parse(to) - Date.parse(from)) / 86400000
  if (!iso.test(from) || !iso.test(to) || !(nights > 0 && nights <= 366)) {
    return NextResponse.json(null, { status: 400 })
  }

  try {
    const res = await fetch(`${MANAGER_URL}/api/public/availability?from=${from}&to=${to}`, {
      cache: 'no-store',
      signal: AbortSignal.timeout(8000),
    })
    if (!res.ok) throw new Error('Manager unavailable')
    const data: Availability = await res.json()
    const { byTier, free } = data
    if (data.nights !== nights || !Array.isArray(byTier) || byTier.length !== 3 ||
        !byTier.every(n => Number.isSafeInteger(n) && n >= 0) ||
        byTier.reduce((sum, n) => sum + n, 0) !== free) {
      throw new Error('Invalid availability')
    }
    return NextResponse.json({ byTier, free, nights }, { headers: { 'Cache-Control': 'no-store' } })
  } catch {
    return NextResponse.json(null, { status: 503 })
  }
}
