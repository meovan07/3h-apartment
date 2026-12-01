'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'

// A compact mosaic of cropped tiles. Desktop: heading on the left, an 8-column grid of
// fixed-height rows on the right (each tile's span sets its crop). Mobile: one wide tile
// over a 3-column grid of squares.
const photos = [
  { src: '/images/phong-ngu-ban-cong.jpg', key: 'bedroom_balcony', pos: 'object-[50%_60%]', mobile: 'col-span-3 aspect-[16/10]', desktop: 'md:col-[1/5] md:row-[1/8]' },
  { src: '/images/bep-phong-an-101.jpg', key: 'kitchen_101', pos: 'object-[50%_72%]', mobile: 'aspect-square', desktop: 'md:col-[5/9] md:row-[1/4]' },
  { src: '/images/phong-ngu-rong.jpg', key: 'bedroom_wide', pos: 'object-[50%_60%]', mobile: 'aspect-square', desktop: 'md:col-[5/7] md:row-[4/8]' },
  { src: '/images/phong-ngu-cua-kinh.jpg', key: 'bedroom_glass', pos: 'object-[40%_50%]', mobile: 'aspect-square', desktop: 'md:col-[7/9] md:row-[4/8]' },
  { src: '/images/bep-mini.jpg', key: 'kitchenette', pos: 'object-[60%_60%]', mobile: 'aspect-square', desktop: 'md:col-[1/3] md:row-[8/12]' },
  { src: '/images/phong-ngu-tu-ao.jpg', key: 'bedroom_wardrobe', pos: 'object-[50%_65%]', mobile: 'aspect-square', desktop: 'md:col-[3/6] md:row-[8/12]' },
  { src: '/images/phong-ngu-rem-trang.jpg', key: 'bedroom_curtains', pos: 'object-[50%_60%]', mobile: 'aspect-square', desktop: 'md:col-[6/9] md:row-[8/12]' },
  { src: '/images/phong-ngu-den-hat.jpg', key: 'bedroom_cove', pos: 'object-[50%_45%]', mobile: 'aspect-square', desktop: 'md:col-[1/4] md:row-[12/16]' },
  { src: '/images/phong-ngu-vach-kinh.jpg', key: 'bedroom_partition', pos: 'object-[50%_55%]', mobile: 'aspect-square', desktop: 'md:col-[4/6] md:row-[12/16]' },
  { src: '/images/phong-ngu-ban-lam-viec.jpg', key: 'bedroom_desk', pos: 'object-[50%_60%]', mobile: 'aspect-square', desktop: 'md:col-[6/9] md:row-[12/16]' },
  { src: '/images/phong-tam-may-giat.jpg', key: 'bathroom', pos: 'object-[50%_50%]', mobile: 'aspect-square', desktop: 'md:col-[1/4] md:row-[16/20]' },
  { src: '/images/ban-an-bep.jpg', key: 'dining', pos: 'object-[50%_60%]', mobile: 'col-span-2 aspect-[2/1]', desktop: 'md:col-[4/9] md:row-[16/20]' },
] as const

const ease = [0.22, 1, 0.36, 1] as const

export default function Gallery() {
  const t = useTranslations('gallery')

  return (
    <section id="gallery" className="py-20 border-t border-ink/8 bg-surface">
      <div className="mx-auto max-w-screen-xl px-6 md:px-12 lg:grid lg:grid-cols-12 lg:gap-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease }}
          className="mb-8 lg:col-span-4 lg:mb-0 lg:self-start lg:sticky lg:top-28"
        >
          <span className="inline-flex items-center gap-2.5 text-[10px] font-semibold uppercase tracking-[2px] text-gold">
            <span className="inline-block h-px w-5 bg-gold" />
            {t('eyebrow')}
          </span>
          <h2 className="mt-3 font-serif text-[36px] md:text-[44px] font-normal leading-tight text-ink">
            {t('title')} <em className="italic text-gold">{t('titleAccent')}</em>
          </h2>
        </motion.div>

        <div className="grid grid-cols-3 gap-2 md:grid-cols-8 md:gap-2.5 md:auto-rows-[40px] lg:col-span-8 lg:auto-rows-[44px]">
          {photos.map((p, i) => (
            <motion.figure
              key={p.src}
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, ease, delay: i * 0.05 }}
              className={`group relative overflow-hidden rounded-lg bg-dark md:aspect-auto ${p.mobile} ${p.desktop}`}
            >
              <Image
                src={p.src}
                alt={t(p.key)}
                fill
                sizes={i === 0 ? '(min-width: 1024px) 30vw, 100vw' : '(min-width: 1024px) 20vw, 33vw'}
                className={`object-cover ${p.pos} transition-transform duration-[900ms] ease-out group-hover:scale-[1.05]`}
              />
              <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 hidden bg-gradient-to-t from-dark/75 to-transparent px-3 pb-2.5 pt-8 text-[10.5px] tracking-wide text-cream opacity-0 transition-opacity duration-500 group-hover:opacity-100 md:block">
                {t(p.key)}
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  )
}
