import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import { NextIntlClientProvider } from 'next-intl'
import { getMessages, setRequestLocale } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { Analytics } from '@vercel/analytics/next'
import { routing } from '@/i18n/routing'
import Nav from '@/components/Nav'
import JsonLd from '@/components/JsonLd'
import { season } from '@/lib/season'
import '../globals.css'
import '../tet.css'

const inter = Inter({
  subsets: ['latin', 'latin-ext', 'vietnamese'],
  variable: '--font-inter',
  display: 'swap',
})

const jakarta = Playfair_Display({
  subsets: ['latin', 'latin-ext', 'vietnamese'],
  variable: '--font-jakarta',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
})

const BASE = 'https://www.3hapartment.com'

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const isVi = locale === 'vi'
  const ogImage = {
    url: `/og/og-${isVi ? 'vi' : 'en'}.jpg`,
    width: 1200,
    height: 630,
    alt: isVi
      ? '3H Apartment Đà Nẵng — Căn hộ studio mới 100%, full nội thất, gần biển Mỹ Khê'
      : '3H Apartment Da Nang — Brand-new, fully furnished studios near My Khe Beach',
  }

  return {
    metadataBase: new URL(BASE),
    icons: { icon: season === 'tet' ? '/tet/icon.svg' : '/icon.svg' },
    title: isVi
      ? '3H Apartment — Căn hộ studio gần biển Mỹ Khê, Đà Nẵng'
      : '3H Apartment — Studio Rentals Near My Khe Beach, Da Nang',
    description: isVi
      ? '13 căn hộ đầy đủ nội thất tại Mỹ An, Ngũ Hành Sơn, Đà Nẵng. Cách biển Mỹ Khê 1 km. Đầy đủ tiện nghi, thang máy, gia đình quản lý. Đặt phòng trực tiếp.'
      : '13 fully furnished apartments in Mỹ An, Ngũ Hành Sơn, Da Nang. 1 km from My Khe Beach. Fully equipped, elevator, family-run. Book direct for best rates.',
    keywords: isVi
      ? ['căn hộ Đà Nẵng', 'thuê phòng gần biển Mỹ Khê', 'studio Ngũ Hành Sơn', 'nhà trọ Đà Nẵng', '3H Apartment', 'phòng trọ Mỹ An']
      : ['Da Nang apartment', 'My Khe Beach accommodation', 'studio rental Da Nang', 'Ngu Hanh Son apartment', '3H Apartment', 'Da Nang studio'],
    alternates: {
      canonical: `${BASE}/${locale}`,
      languages: {
        vi: `${BASE}/vi`,
        en: `${BASE}/en`,
        'x-default': `${BASE}/vi`,
      },
    },
    openGraph: {
      siteName: '3H Apartment',
      type: 'website',
      url: `${BASE}/${locale}`,
      locale: isVi ? 'vi_VN' : 'en_US',
      title: isVi
        ? '3H Apartment Đà Nẵng — Studio ven biển Mỹ Khê'
        : '3H Apartment Da Nang — Studios Near My Khe Beach',
      description: isVi
        ? 'Căn hộ cho thuê theo tháng từ 12,5 triệu ₫. Cách biển Mỹ Khê 1 km, đầy đủ nội thất, gia đình quản lý.'
        : 'Furnished apartments for monthly rent from 12.5M VND. 1 km from My Khe Beach, family-run.',
      images: [ogImage],
    },
    twitter: {
      card: 'summary_large_image',
      title: isVi ? '3H Apartment Đà Nẵng' : '3H Apartment Da Nang',
      description: isVi
        ? 'Căn hộ cho thuê theo tháng từ 12,5 triệu ₫. Cách biển Mỹ Khê 1 km.'
        : 'Monthly-rent apartments from 12.5M VND. 1 km from My Khe Beach.',
      images: [ogImage],
    },
    robots: { index: true, follow: true },
  }
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params

  if (!routing.locales.includes(locale as 'en' | 'vi')) {
    notFound()
  }

  setRequestLocale(locale)
  const messages = await getMessages()

  return (
    <html
      lang={locale}
      data-season={season ?? undefined}
      className={`${inter.variable} ${jakarta.variable}`}
    >
      <body className="bg-cream font-sans antialiased">
        <JsonLd locale={locale} />
        <NextIntlClientProvider locale={locale} messages={messages}>
          <Nav />
          {children}
        </NextIntlClientProvider>
        <Analytics />
      </body>
    </html>
  )
}
