import { FACEBOOK_URL, MAPS_URL, PHONE_E164 } from '@/lib/contact'

export default function JsonLd({ locale }: { locale: string }) {
  const isVi = locale === 'vi'
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'LodgingBusiness',
    name: '3H Apartment',
    url: `https://www.3hapartment.com/${locale}`,
    description: isVi
      ? '13 căn hộ đầy đủ nội thất (1 căn gia đình 2 phòng ngủ, 12 căn 1 phòng ngủ) cách biển Mỹ Khê 1 km tại Đà Nẵng. Thang máy, gia đình quản lý.'
      : '13 fully furnished apartments (one 2-bedroom family unit, twelve one-bedrooms) 1 km from My Khe Beach, Da Nang. Elevator, family-run.',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'K63/1 Chế Lan Viên',
      addressLocality: 'Ngũ Hành Sơn',
      addressRegion: 'Đà Nẵng',
      addressCountry: 'VN',
      postalCode: '550000',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 16.040982,
      longitude: 108.24667,
    },
    telephone: PHONE_E164,
    hasMap: MAPS_URL,
    sameAs: [FACEBOOK_URL, MAPS_URL],
    priceRange: '12.500.000 – 26.000.000 VND / tháng',
    currenciesAccepted: 'VND',
    paymentAccepted: 'Cash, Bank Transfer',
    amenityFeature: [
      { '@type': 'LocationFeatureSpecification', name: 'WiFi', value: true },
      { '@type': 'LocationFeatureSpecification', name: 'Air conditioning', value: true },
      { '@type': 'LocationFeatureSpecification', name: 'Elevator', value: true },
      { '@type': 'LocationFeatureSpecification', name: 'Kitchenette', value: true },
      { '@type': 'LocationFeatureSpecification', name: 'Parking', value: true },
      { '@type': 'LocationFeatureSpecification', name: 'Laundry facilities', value: true },
      { '@type': 'LocationFeatureSpecification', name: 'Rooftop terrace', value: true },
    ],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}
