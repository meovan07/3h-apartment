'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'

// Desktop: a 12-column mosaic with staggered heights (rows are fixed-height, so the
// spans set each photo's shape). Mobile: a 2-column masonry with mixed aspect ratios.
const photos = [
  { src: '/images/phong-ngu-ban-cong.jpg', key: 'bedroom_balcony', mobile: 'aspect-[4/5]', desktop: 'md:col-[1/6] md:row-[1/9]' },
  { src: '/images/bep-phong-an-101.jpg', key: 'kitchen_101', mobile: 'aspect-[2/3]', desktop: 'md:col-[6/10] md:row-[2/8]' },
  { src: '/images/phong-ngu-rong.jpg', key: 'bedroom_wide', mobile: 'aspect-[3/4]', desktop: 'md:col-[10/13] md:row-[1/6]' },
  { src: '/images/phong-ngu-cua-kinh.jpg', key: 'bedroom_glass', mobile: 'aspect-square', desktop: 'md:col-[10/13] md:row-[6/11]' },
  { src: '/images/bep-mini.jpg', key: 'kitchenette', mobile: 'aspect-[2/3]', desktop: 'md:col-[6/10] md:row-[8/15]' },
  { src: '/images/phong-ngu-tu-ao.jpg', key: 'bedroom_wardrobe', mobile: 'aspect-[3/4]', desktop: 'md:col-[1/6] md:row-[9/15]' },
  { src: '/images/phong-ngu-rem-trang.jpg', key: 'bedroom_curtains', mobile: 'aspect-[4/5]', desktop: 'md:col-[10/13] md:row-[11/15]' },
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

        <div className="columns-2 gap-3 md:grid md:grid-cols-12 md:gap-4 md:auto-rows-[52px] lg:auto-rows-[64px] md:columns-auto">
          {photos.map((p, i) => (
            <motion.figure
              key={p.src}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, ease, delay: (i % 3) * 0.08 }}
              className={`group relative mb-3 break-inside-avoid overflow-hidden rounded-2xl bg-dark md:mb-0 md:aspect-auto ${p.mobile} ${p.desktop}`}
            >
              <Image
                src={p.src}
                alt={t(p.key)}
                fill
                sizes={i === 0 || i === 5 ? '(min-width: 768px) 42vw, 50vw' : '(min-width: 768px) 33vw, 50vw'}
                className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.04]"
              />
              <span className="absolute left-3 top-3 font-serif text-[13px] italic text-cream/85 md:left-4 md:top-4 md:text-[15px]">
                {String(i + 1).padStart(2, '0')}
              </span>
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-dark/75 via-dark/30 to-transparent px-3 pb-3 pt-10 text-[10px] tracking-wide text-cream md:translate-y-2 md:px-4 md:text-[11px] md:opacity-0 md:transition-all md:duration-500 md:group-hover:translate-y-0 md:group-hover:opacity-100">
                {t(p.key)}
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  )
}
