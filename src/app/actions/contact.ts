'use server'

import { MANAGER_URL } from '@/lib/manager'

export interface ContactFormData {
  name: string
  phone: string
  checkIn: string
  checkOut: string
  floor: string
  message: string
  /** Hidden honeypot field. People never fill it; bots usually do. */
  website?: string
}

export interface ContactResult {
  ok: boolean
  error?: string
}

/** Puts the request on the "Hôm nay" screen of 3H Manager. */
async function sendToManager(data: ContactFormData): Promise<boolean> {
  try {
    const res = await fetch(`${MANAGER_URL}/api/booking-requests`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: data.name,
        contact: data.phone,
        checkIn: data.checkIn,
        checkOut: data.checkOut,
        preference: data.floor,
        note: data.message,
        website: data.website ?? '',
      }),
      cache: 'no-store',
    })
    if (!res.ok) console.error('3H Manager rejected booking request:', res.status, await res.text().catch(() => ''))
    return res.ok
  } catch (err) {
    console.error('3H Manager unreachable:', err)
    return false
  }
}

/** Emails the owner, as before. Returns false when no email service is configured. */
async function sendEmail(data: ContactFormData): Promise<boolean> {
  const emailBody = `
New booking enquiry from 3H Apartment website

Name:       ${data.name}
Phone/Zalo: ${data.phone}
Check-in:   ${data.checkIn}
Check-out:  ${data.checkOut}
Floor pref: ${data.floor || 'No preference'}

Message:
${data.message || '(none)'}
  `.trim()

  const resendKey = process.env.RESEND_API_KEY
  if (!resendKey) {
    console.log('=== CONTACT FORM SUBMISSION (no RESEND_API_KEY) ===')
    console.log(emailBody)
    return false
  }
  try {
    const { Resend } = await import('resend')
    await new Resend(resendKey).emails.send({
      from: 'booking@3hapartment.vn',
      to: process.env.OWNER_EMAIL ?? 'hung.do181199@gmail.com',
      subject: `[3H Apartment] Booking enquiry from ${data.name}`,
      text: emailBody,
    })
    return true
  } catch (err) {
    console.error('Contact email error:', err)
    return false
  }
}

export async function submitContactForm(data: ContactFormData): Promise<ContactResult> {
  if (!data.name || !data.phone || !data.checkIn || !data.checkOut) {
    return { ok: false, error: 'Missing required fields' }
  }
  // Bots that fill the hidden field get a normal-looking success and nothing is sent.
  if (data.website) return { ok: true }

  const [saved, emailed] = await Promise.all([sendToManager(data), sendEmail(data)])
  return saved || emailed ? { ok: true } : { ok: false, error: 'Failed to send message' }
}
