import { useTranslations } from 'next-intl'

export function TetPetals() {
  return (
    <div aria-hidden="true" className="tet-petals">
      {Array.from({ length: 14 }, (_, i) => (
        <i
          key={i}
          style={{
            left: ((i * 37) % 97) + '%',
            width: 7 + (i % 4) * 2 + 'px',
            animationDuration: 11 + (i % 5) * 1.6 + 's',
            animationDelay: -i * 2.3 + 's',
          }}
        />
      ))}
    </div>
  )
}

export function TetBanner() {
  const t = useTranslations('tet')
  return (
    <section className="tet-banner" aria-label={t('title')}>
      <div className="tet-greeting">
        <p className="pl-[3px] text-[10px] font-semibold uppercase tracking-[3px] text-bar-accent">
          3H Apartment · Đà Nẵng
        </p>
        <h2 className="mt-3 font-serif text-[34px] font-semibold leading-[1.15] text-on-bar lg:text-[44px] xl:text-[54px]">
          {t('title')}
          <span className="mt-1 block text-[24px] text-bar-accent lg:text-[30px] xl:text-[36px]">
            {t('year')}
          </span>
        </h2>
        <p className="mt-3 text-[13px] leading-relaxed text-on-bar/85">{t('wish')}</p>
      </div>
    </section>
  )
}
