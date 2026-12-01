/* Builds the Dentist (LocalBusiness) JSON-LD from config.
 * Used at build time by vite.config.ts (injected into index.html) so that
 * crawlers see it without running JavaScript. Keep this file free of
 * browser-only code. */
import { siteConfig } from '../config/site.config'
import { branches } from '../data/branches'
import { doctors } from '../data/doctors'

const dayMap: Record<string, string[]> = {
  'Mon – Sat': ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
  'Mon – Fri': ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
  Saturday: ['Saturday'],
  Sunday: ['Sunday'],
}

function to24h(t: string) {
  const m = t.trim().match(/(\d{1,2}):(\d{2})\s*(am|pm)/i)
  if (!m) return null
  let h = Number(m[1]) % 12
  if (m[3].toLowerCase() === 'pm') h += 12
  return `${String(h).padStart(2, '0')}:${m[2]}`
}

function openingHours(hours: { days: string; time: string }[]) {
  return hours.flatMap((h) => {
    const [open, close] = h.time.split('–').map((s) => to24h(s))
    const days = dayMap[h.days]
    if (!open || !close || !days) return []
    return [{ '@type': 'OpeningHoursSpecification', dayOfWeek: days, opens: open, closes: close }]
  })
}

export function buildDentistSchema() {
  const { brand, contact, seo } = siteConfig
  const list = siteConfig.features.showBranches ? branches : branches.filter((b) => b.isMain).slice(0, 1)
  const locations = list.map((b) => ({
    '@type': 'Dentist',
    '@id': `${brand.url}/#${b.id}`,
    name: `${brand.fullName} — ${b.name}`,
    image: `${brand.url}${brand.ogImage}`,
    url: brand.url,
    telephone: b.phone,
    email: contact.email,
    priceRange: seo.priceRange,
    currenciesAccepted: contact.currencyCode,
    address: {
      '@type': 'PostalAddress',
      streetAddress: b.addressLines.join(', '),
      addressLocality: b.city,
      postalCode: b.pincode,
      addressRegion: 'Maharashtra',
      addressCountry: 'IN',
    },
    ...(b.geo ? { geo: { '@type': 'GeoCoordinates', latitude: b.geo.lat, longitude: b.geo.lng } } : {}),
    hasMap: b.directionsUrl,
    openingHoursSpecification: openingHours(b.hours),
  }))

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['Dentist', 'MedicalOrganization'],
        '@id': `${brand.url}/#organization`,
        name: brand.fullName,
        url: brand.url,
        logo: `${brand.url}${brand.favicon}`,
        description: seo.description,
        telephone: contact.phone,
        email: contact.email,
        foundingDate: String(brand.foundedYear),
        sameAs: contact.socials.map((s) => s.href),
        employee: doctors.map((d) => ({
          '@type': 'Person',
          name: d.name,
          jobTitle: d.specialisation,
          hasCredential: d.qualifications,
        })),
        department: locations,
      },
    ],
  }
}
