'use client'

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { useTranslations } from 'next-intl'
import { todayVN, endDate } from '@/lib/booking'
import type { Availability } from '@/lib/manager'

type Result = Availability | 'checking' | null
type Period = { checkIn: string; months: string }
const Booking = createContext<{
  period: Period
  setPeriod: (period: Period) => void
  avail: Result
} | null>(null)

export function BookingProvider({ children }: { children: ReactNode }) {
  const [period, setPeriod] = useState({ checkIn: '', months: '6' })
  const [today, setToday] = useState(todayVN)
  const from = period.checkIn || today
  const to = endDate(from, period.checkIn ? Number(period.months) : 1)
  const key = new URLSearchParams({ from, to }).toString()
  const [snapshot, setSnapshot] = useState<{ key: string; data: Result }>()
  const avail = snapshot?.key === key ? snapshot.data : 'checking'

  useEffect(() => {
    let active: AbortController | undefined
    const refresh = async () => {
      if (document.hidden) return
      const now = todayVN()
      setToday(now)
      if (!period.checkIn && now !== today) return
      active?.abort()
      const ctrl = new AbortController()
      active = ctrl
      // Manager supports up to 366 nights. Longer leases need manual confirmation.
      if (from < now || !to || (period.checkIn && Number(period.months) > 12)) {
        setSnapshot({ key, data: null })
        return
      }
      try {
        const res = await fetch('/api/availability?' + key, { cache: 'no-store', signal: ctrl.signal })
        const data: Availability | null = res.ok ? await res.json() : null
        if (!ctrl.signal.aborted) setSnapshot({ key, data })
      } catch {
        if (!ctrl.signal.aborted) setSnapshot({ key, data: null })
      }
    }
    void refresh()
    const timer = window.setInterval(refresh, 60000)
    document.addEventListener('visibilitychange', refresh)
    return () => {
      active?.abort()
      window.clearInterval(timer)
      document.removeEventListener('visibilitychange', refresh)
    }
  }, [key, from, to, period.checkIn, period.months, today])

  return <Booking.Provider value={{ period, setPeriod, avail }}>{children}</Booking.Provider>
}

export function useBooking() {
  const state = useContext(Booking)
  const t = useTranslations('availability')
  if (!state) throw new Error('Missing BookingProvider')
  const { avail } = state
  function tier(id: number) {
    const count = avail && avail !== 'checking' ? avail.byTier[id - 1] : undefined
    const label = avail === 'checking' ? t('checking') : count === undefined ? t('unknown')
      : count > 0 ? t('free', { count }) : t('full')
    return { label, bookable: count !== undefined && count > 0 }
  }
  return { ...state, tier }
}
