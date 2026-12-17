'use client'

import { useBooking } from './BookingProvider'
import { useEffect, useState, useTransition } from 'react'
import { Send, CheckCircle, AlertCircle, ChevronDown } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { submitContactForm } from '@/app/actions/contact'
import { endDate, todayVN } from '@/lib/booking'

type Status = 'idle' | 'loading' | 'success' | 'error'

export default function ContactForm() {
  const t = useTranslations('form')
  const [status, setStatus] = useState<Status>('idle')
  const [isPending, startTransition] = useTransition()
  const [form, setForm] = useState({
    name: '',
    phone: '',
    floor: '',
    message: '',
    website: '',
  })
  const { period, setPeriod, avail, tier } = useBooking()
  const { checkIn, months } = period
  const durations = t.raw('duration_options') as string[]
  const monthValues = ['3', '6', '12', '24']
  const checkOut = endDate(checkIn, Number(months))
  const floorTiers = [1, 2, 3] as const
  const floor = tier(Number(form.floor)).bookable ? form.floor : ''

  useEffect(() => {
    if (avail !== 'checking' && form.floor && !floor) setForm(f => ({ ...f, floor: '' }))
  }, [avail, form.floor, floor])

  const set =
    (k: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [k]: e.target.value }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')
    startTransition(async () => {
      const lease = durations[monthValues.indexOf(months)] ?? `${months}`
      const result = await submitContactForm({
        ...form,
        floor: floor ? t(`floor_${floor}`) : '',
        checkIn,
        checkOut,
        message: `[${t('duration')}: ${lease}]${form.message ? `\n${form.message}` : ''}`,
      })
      if (result.ok) {
        setStatus('success')
        setPeriod({ checkIn: '', months: '6' })
        setForm({ name: '', phone: '', floor: '', message: '', website: '' })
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
            min={avail === 'checking' ? undefined : todayVN()}
            value={checkIn}
            onChange={e => setPeriod({ ...period, checkIn: e.target.value })}
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass}>
            {t('duration')} {t('required')}
          </label>
          <div className="relative">
            <select value={months} onChange={e => setPeriod({ ...period, months: e.target.value })} className={`${inputClass} appearance-none pr-7 cursor-pointer`}>
              {monthValues.map((v, i) => (
                <option key={v} value={v}>{durations[i]}</option>
              ))}
            </select>
            <ChevronDown size={13} strokeWidth={1.25} className="absolute right-1 top-1/2 -translate-y-1/2 text-muted pointer-events-none" />
          </div>
        </div>
      </div>

      {checkIn && (
        <p aria-live="polite" className={`-mt-2 text-[11px] ${avail && avail !== 'checking' && avail.free === 0 ? 'text-red-700' : 'text-muted'}`}>
          {avail === null ? t('avail_unknown') : avail === 'checking' ? t('avail_checking') : avail.free > 0 ? t('avail_free', { count: avail.free }) : t('avail_full')}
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
          <select value={floor} onChange={set('floor')} className={`${inputClass} appearance-none pr-7 cursor-pointer`}>
            <option value="">{t('floor_none')}</option>
            {floorTiers.map((id) => {
              const { label, bookable } = tier(id)
              return (
                <option key={id} value={id} disabled={!bookable}>
                  {t(`floor_${id}`)} · {label}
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
        disabled={isLoading || avail === 'checking'}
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
