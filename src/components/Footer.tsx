'use client'

import { useTranslations } from 'next-intl'
import Logo from './Logo'

export default function Footer() {
  const t = useTranslations('nav')
  const tFooter = useTranslations('footer')

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="border-t border-ink/10 bg-[#073f37]">
      <div className="max-w-screen-2xl mx-auto px-6 md:px-12 py-10 flex flex-col md:flex-row justify-between items-center gap-6 md:gap-0">
        <Logo />

        <nav className="flex items-center gap-6">
          {(['rooms', 'amenities', 'pricing', 'location'] as const).map((id) => (
            <button
              key={id}
              onClick={() => scrollTo(id)}
              className="text-[11px] font-medium text-cream hover:text-gold-lt transition-colors duration-200"
            >
              {t(id)}
            </button>
          ))}
        </nav>

        <p className="text-[11px] text-cream text-center md:text-right">
          {tFooter('copyright')}
        </p>
      </div>
    </footer>
  )
}
