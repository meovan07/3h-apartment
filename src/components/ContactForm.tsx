'use client'

import { canBookTier } from '@/lib/booking'
import { useEffect, useState, useTransition } from 'react'
import { Send, CheckCircle, AlertCircle, ChevronDown } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { submitContactForm } from '@/app/actions/contact'
import { MANAGER_URL, type Availability } from '@/lib/manager'

type Status = 'idle' | 'loading' | 'success' | 'error'

/** The lease end date (YYYY-MM-DD) for a move-in date and a number of months. */
function endDate(start: string, months: number): string {
  if (!start) return ''
  const d = new Date(`${start}T00:00:00Z`)
  if (Number.isNaN(d.getTime())) return ''
  d.setUTCMonth(d.getUTCMonth() + months)
  return d.toISOString().slice(0, 10)
}

export default function ContactForm() {
  const t = useTranslations('form')
  const [status, setStatus] = useState<Status>('idle')
  const [isPending, startTransition] = useTransition()
  const [form, setForm] = useState({
    name: '',
    phone: '',
    checkIn: '',
    months: '6',
    floor: '',
    message: '',
    website: '',
  })
  const [avail, setAvail] = useState<'checking' | Availability | null>(null)

  const durations = t.raw('duration_options') as string[]
  const monthValues = ['3', '6', '12', '24']
  const checkOut = endDate(form.checkIn, Number(form.months))

  // As soon as a move-in date is picked, ask 3H Manager how many apartments are free for the lease.
  useEffect(() => {
    const { checkIn } = form
    if (!checkIn || !checkOut) {
      setAvail(null)
      return
    }
    const ctrl = new AbortController()
    setAvail('checking')
    fetch(`${MANAGER_URL}/api/public/availability?from=${checkIn}&to=${checkOut}`, { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : null))
      .then((d: Availability | null) => setAvail(d))
      .catch(() => {
        if (!ctrl.signal.aborted) setAvail(null)
      })
    return () => ctrl.abort()
  }, [form.checkIn, checkOut])

  const floorTiers = [1, 2, 3] as const

  const set =
    (k: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [k]: e.target.value }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')
    startTransition(async () => {
      const { months, ...rest } = form
      const lease = durations[monthValues.indexOf(months)] ?? `${months}`
      const result = await submitContactForm({
        ...rest,
        checkOut,
        message: `[${t('duration')}: ${lease}]${rest.message ? `\n${rest.message}` : ''}`,
      })
      if (result.ok) {
        setStatus('success')
        setForm({ name: '', phone: '', checkIn: '', months: '6', floor: '', message: '', website: '' })
      } else {
        setStatus('error')
      }
    })
  }

  const inputClass =
    'w-full bg-transparent border-b border-ink/15 py-2.5 text-[13px] text-ink placeholder:text-muted/45 outline-none focus:border-gold transition-colors duration-200'
  const labelClass = 'block text-[9px] tracking-[2px] uppercase text-gold font-semibold mb-1.5'
  const isLoading = status === 'loading' || isPending

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className={labelClass}>
            {t('name')} {t('required')}
          </label>
          <input
            required
            value={form.name}
            onChange={set('name')}
            placeholder={t('name_placeholder')}
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass}>
            {t('phone')} {t('required')}
          </label>
          <input
            required
            value={form.phone}
            onChange={set('phone')}
            placeholder={t('phone_placeholder')}
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className={labelClass}>
            {t('checkin')} {t('required')}
          </label>
          <input
            required
            type="date"
            value={form.checkIn}
            onChange={set('checkIn')}
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass}>
            {t('duration')} {t('required')}
          </label>
          <div className="relative">
            <select value={form.months} onChange={set('months')} className={`${inputClass} appearance-none pr-7 cursor-pointer`}>
              {monthValues.map((v, i) => (
                <option key={v} value={v}>{durations[i]}</option>
              ))}
            </select>
            <ChevronDown size={13} strokeWidth={1.25} className="absolute right-1 top-1/2 -translate-y-1/2 text-muted pointer-events-none" />
          </div>
        </div>
      </div>

      {avail && (
        <p aria-live="polite" className={`-mt-2 text-[11px] ${avail !== 'checking' && avail.free === 0 ? 'text-red-700' : 'text-muted'}`}>
          {avail === 'checking' ? t('avail_checking') : avail.free > 0 ? t('avail_free', { count: avail.free }) : t('avail_full')}
        </p>
      )}

      {/* Honeypot: hidden from people, often filled by bots. */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        value={form.website}
        onChange={set('website')}
        style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, opacity: 0 }}
      />

      <div>
        <label className={labelClass}>{t('floor')}</label>
        <div className="relative">
          <select value={form.floor} onChange={set('floor')} className={`${inputClass} appearance-none pr-7 cursor-pointer`}>
            <option value="">{t('floor_none')}</option>
            {floorTiers.map((id) => {
              const label = t(`floor_${id}`)
              return (
                <option key={id} value={label} disabled={!canBookTier(id)}>
                  {label}
                </option>
              )
            })}
          </select>
          <ChevronDown size={13} strokeWidth={1.25} className="absolute right-1 top-1/2 -translate-y-1/2 text-muted pointer-events-none" />
        </div>
      </div>

      <div>
        <label className={labelClass}>{t('message')}</label>
        <textarea
          value={form.message}
          onChange={set('message')}
          placeholder={t('message_placeholder')}
          rows={4}
          className="w-full bg-transparent border-b border-ink/15 py-2.5 text-[13px] text-ink placeholder:text-muted/45 outline-none focus:border-gold transition-colors duration-200 resize-none"
        />
      </div>

      {status === 'success' && (
        <div className="flex items-center gap-2 text-[11px] text-green-700 bg-green-50 border border-green-200 px-4 py-3">
          <CheckCircle size={14} />
          {t('success')}
        </div>
      )}
      {status === 'error' && (
        <div className="flex items-center gap-2 text-[11px] text-red-700 bg-red-50 border border-red-200 px-4 py-3">
          <AlertCircle size={14} />
          {t('error')}
        </div>
      )}

      <button
        type="submit"
        disabled={isLoading}
        className="flex items-center justify-center gap-2 bg-gold text-cream text-[11px] font-semibold tracking-wide px-6 py-4 rounded-lg hover:bg-ink transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isLoading ? (
          t('submitting')
        ) : (
          <>
            {t('submit')}
            <Send size={12} strokeWidth={1.75} />
          </>
        )}
      </button>
    </form>
  )
}
