import { BookingProvider } from '@/components/BookingProvider'
import { setRequestLocale } from 'next-intl/server'
import { routing } from '@/i18n/routing'
import Hero from '@/components/Hero'
import Stats from '@/components/Stats'
import Rooms from '@/components/Rooms'
import Amenities from '@/components/Amenities'
import Gallery from '@/components/Gallery'
import Pricing from '@/components/Pricing'
import CityBanner from '@/components/CityBanner'
import Location from '@/components/Location'
import Footer from '@/components/Footer'
import { TetBanner } from '@/components/Tet'
import { season } from '@/lib/season'

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  setRequestLocale(locale)

  return (
    <main>
      <BookingProvider>
        <Hero />
        {season === 'tet' && <TetBanner />}
        <Stats />
        <Rooms />
        <Gallery />
        <Amenities />
        <Pricing />
        <CityBanner />
        <Location />
        <Footer />
      </BookingProvider>
    </main>
  )
}
