'use client'

import { motion } from 'framer-motion'
import { MapPin, Phone, ExternalLink, Navigation, MessageCircle } from 'lucide-react'
import { PHONES, WHATSAPP, FACEBOOK_URL, MAPS_URL, MAPS_EMBED_URL } from '@/lib/contact'
import { distances } from '@/lib/data'
import { useTranslations } from 'next-intl'
import ContactForm from './ContactForm'

const distanceTranslationKeys = [
  'beach',
  'dragon',
  'marble',
  'airport',
  'hoian',
] as const

export default function Location() {
  const t = useTranslations('location')
  const tDist = useTranslations('distances')

  return (
    <section id="location" className="border-t border-ink/10 py-20">
      <div className="mx-auto max-w-screen-2xl px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12"
        >
          <span className="inline-flex items-center gap-2.5 text-[10px] tracking-[2px] uppercase text-gold font-semibold">
            <span className="w-5 h-px bg-gold inline-block" />
            {t('eyebrow')}
          </span>
          <h2 className="mt-3 font-serif text-[40px] md:text-[48px] font-normal leading-tight text-ink">
            {t('title')} <em className="italic text-gold">{t('titleAccent')}</em>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-12 md:grid-cols-2">

          {/* Left — address + distances + map */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
            className="flex flex-col gap-8"
          >
            <div className="flex items-start gap-3">
              <MapPin size={14} className="mt-0.5 shrink-0 text-gold" />
              <p className="whitespace-pre-line text-[13px] leading-relaxed text-ink/80">
                {t('address')}
              </p>
            </div>

            {/* Distance list */}
            <div className="flex flex-col">
              {distances.map((d, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: i * 0.07 }}
                  className={`flex items-center justify-between py-3.5 ${
                    i < distances.length - 1 ? 'border-b border-ink/10' : ''
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                    <span className="text-[13px] text-ink">
                      {tDist(distanceTranslationKeys[i])}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-[12px] font-medium text-muted">{d.dist}</span>
                    <p className="text-[10px] text-muted/60 mt-0.5">{d.time}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Map */}
            <div className="flex flex-col gap-2">
              <div className="relative h-[280px] w-full overflow-hidden rounded-xl border border-ink/10">
                <iframe
                  src={MAPS_EMBED_URL}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="3H Apartment location"
                  className="absolute inset-0"
                />
              </div>
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 self-start bg-gold text-cream text-[11px] font-semibold tracking-wide px-6 py-3 rounded-lg hover:bg-ink transition-colors duration-300"
              >
                <Navigation size={14} />
                {t('directions')}
              </a>
            </div>
          </motion.div>

          {/* Right — contact info + form */}
          <motion.div
            id="contact"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            className="bg-surface p-8 md:p-10 rounded-2xl"
          >
            <div className="mb-8 border-b border-ink/10 pb-8">
              <h3 className="mb-5 font-serif text-2xl font-normal text-ink">{t('contact_title')}</h3>
              <div className="flex flex-col gap-3.5">
                {PHONES.map((p) => (
                  <a
                    key={p}
                    href={`tel:+84${p.replace(/\s/g, '').slice(1)}`}
                    className="flex items-center gap-3 text-[13px] text-muted transition-colors hover:text-gold"
                  >
                    <Phone size={14} className="shrink-0 text-gold" />
                    <span>{p} <span className="text-muted/60">· {t('phone_zalo')}</span></span>
                  </a>
                ))}
                <a
                  href={`https://wa.me/84${WHATSAPP.replace(/\s/g, '').slice(1)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-[13px] text-muted transition-colors hover:text-gold"
                >
                  <MessageCircle size={14} className="shrink-0 text-gold" />
                  <span>{WHATSAPP} <span className="text-muted/60">· WhatsApp</span></span>
                </a>
                <a
                  href={FACEBOOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-[13px] text-muted transition-colors hover:text-gold"
                >
                  <ExternalLink size={14} className="shrink-0 text-gold" />
                  <span>{t('facebook')}</span>
                </a>
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-[13px] text-muted transition-colors hover:text-gold"
                >
                  <Navigation size={14} className="mt-0.5 shrink-0 text-gold" />
                  <span>{t('address_short')}</span>
                </a>
              </div>
            </div>

            <div>
              <span className="flex items-center gap-2.5 text-[10px] tracking-[2px] uppercase text-gold font-semibold mb-6">
                {t('form_eyebrow')}
              </span>
              <ContactForm />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
