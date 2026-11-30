import { setRequestLocale } from 'next-intl/server'
import { routing } from '@/i18n/routing'
import Hero from '@/components/Hero'
import Stats from '@/components/Stats'
import Rooms from '@/components/Rooms'
import Amenities from '@/components/Amenities'
import Gallery from '@/components/Gallery'
import Testimonials from '@/components/Testimonials'
import Pricing from '@/components/Pricing'
import CityBanner from '@/components/CityBanner'
import Location from '@/components/Location'
import Footer from '@/components/Footer'
import { getPrices } from '@/lib/manager'

// Prices come from 3H Manager; rebuild this page at most once an hour.
export const revalidate = 3600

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
  const prices = await getPrices()

  return (
    <main>
      <Hero fromPrice={Math.min(...prices)} />
      <Stats />
      <Rooms prices={prices} />
      <Gallery />
      <Amenities />
      <Testimonials />
      <Pricing prices={prices} />
      <CityBanner />
      <Location />
      <Footer />
    </main>
  )
}
