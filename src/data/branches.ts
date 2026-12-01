/* =====================================================================
 *  BRANCHES — DEMO addresses (fictional buildings in real Mumbai areas).
 *  mapEmbedUrl: any Google Maps "embed" URL — no API key needed:
 *    https://www.google.com/maps?q=<encoded address>&output=embed
 *  directionsUrl:
 *    https://www.google.com/maps/dir/?api=1&destination=<encoded address>
 *  The first branch with `isMain: true` is used for the footer, schema
 *  and the single-clinic view when `showBranches` is off.
 * ===================================================================== */

import type { Branch } from '../config/types'

export const branches: Branch[] = [
  {
    id: 'khar',
    name: 'Khar West',
    isMain: true,
    addressLines: ['2nd Floor, Sample Heights', '14th Road, Khar West'],
    city: 'Mumbai',
    pincode: '400052',
    landmark: 'Near Khar Gymkhana',
    hours: [
      { days: 'Mon – Sat', time: '10:00 am – 8:30 pm' },
      { days: 'Sunday', time: '10:00 am – 1:00 pm (by appointment)' },
    ],
    phone: '+91 55500 01234',
    whatsapp: '915550001234',
    mapEmbedUrl: 'https://www.google.com/maps?q=14th%20Road%2C%20Khar%20West%2C%20Mumbai%20400052&output=embed',
    directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=14th%20Road%2C%20Khar%20West%2C%20Mumbai%20400052',
    parking: 'Limited visitor parking in the building; paid parking on 14th Road.',
    geo: { lat: 19.0718, lng: 72.8365 },
  },
  {
    id: 'powai',
    name: 'Powai',
    addressLines: ['Unit 3, Sample Court', 'Hiranandani Gardens, Powai'],
    city: 'Mumbai',
    pincode: '400076',
    landmark: 'Opposite the central avenue garden',
    hours: [
      { days: 'Mon – Sat', time: '11:00 am – 8:00 pm' },
      { days: 'Sunday', time: 'Closed' },
    ],
    phone: '+91 55500 01235',
    whatsapp: '915550001235',
    mapEmbedUrl: 'https://www.google.com/maps?q=Hiranandani%20Gardens%2C%20Powai%2C%20Mumbai%20400076&output=embed',
    directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=Hiranandani%20Gardens%2C%20Powai%2C%20Mumbai%20400076',
    parking: 'Basement parking available for patients.',
    geo: { lat: 19.1176, lng: 72.9060 },
  },
]
