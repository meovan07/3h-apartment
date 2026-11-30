'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'

const photos = [
  { src: '/images/phong-ngu-ban-cong.jpg', key: 'bedroom_balcony' },
  { src: '/images/bep-phong-an-101.jpg', key: 'kitchen_101' },
  { src: '/images/phong-ngu-rong.jpg', key: 'bedroom_wide' },
  { src: '/images/phong-ngu-cua-kinh.jpg', key: 'bedroom_glass' },
  { src: '/images/bep-mini.jpg', key: 'kitchenette' },
  { src: '/images/phong-ngu-tu-ao.jpg', key: 'bedroom_wardrobe' },
  { src: '/images/phong-ngu-rem-trang.jpg', key: 'bedroom_curtains' },
] as const

const ease = [0.22, 1, 0.36, 1] as const

export default function Gallery() {
  const t = useTranslations('gallery')

  return (
    <section id="gallery" className="py-20 border-t border-ink/8 bg-surface">
      <div className="mx-auto max-w-screen-2xl px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease }}
          className="mb-10"
        >
          <span className="inline-flex items-center gap-2.5 text-[10px] font-semibold uppercase tracking-[2px] text-gold">
            <span className="inline-block h-px w-5 bg-gold" />
            {t('eyebrow')}
          </span>
          <h2 className="mt-3 font-serif text-[36px] md:text-[44px] font-normal leading-tight text-ink">
            {t('title')} <em className="italic text-gold">{t('titleAccent')}</em>
          </h2>
        </motion.div>

        {/* Mobile: horizontal swipe strip. Desktop: 4-column grid with a large lead photo. */}
        <div className="-mx-6 flex snap-x snap-mandatory gap-3 overflow-x-auto px-6 pb-2 md:mx-0 md:grid md:grid-cols-4 md:gap-4 md:overflow-visible md:px-0">
          {photos.map((p, i) => (
            <motion.figure
              key={p.src}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, ease, delay: (i % 4) * 0.06 }}
              className={`relative shrink-0 snap-start overflow-hidden rounded-xl bg-dark w-[72vw] aspect-[2/3] md:w-auto ${
                i === 0 ? 'md:col-span-2 md:row-span-2' : i >= 5 ? 'md:col-span-2 md:aspect-[4/3]' : ''
              }`}
            >
              <Image
                src={p.src}
                alt={t(p.key)}
                fill
                sizes={i === 0 || i >= 5 ? '(min-width: 768px) 50vw, 72vw' : '(min-width: 768px) 25vw, 72vw'}
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-dark/70 to-transparent px-4 pb-3 pt-10 text-[11px] tracking-wide text-cream">
                {t(p.key)}
              </figcaption>
            </motion.figure>
          ))}
        </div>
        <p className="mt-4 text-[11px] text-muted">{t('note')}</p>
      </div>
    </section>
  )
}
