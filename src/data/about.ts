/* =====================================================================
 *  ABOUT, CLINIC TOUR & GALLERY
 *  Gallery images: /public/images/clinic/<file>.webp
 * ===================================================================== */

import type { GalleryImage, IconName } from '../config/types'

export const about = {
  storyTitle: 'Our story',
  story: [
    'DENTARA began in 2011 as a two-chair practice on a quiet road in Khar West. The idea was simple: a dental clinic that feels calm rather than clinical, where people are given time, information and choices.',
    'Today the studio has grown to two locations and a team of specialists, but the approach has not changed. We explain before we treat, write down our estimates, and only recommend what we would choose for our own families.',
  ],
  missionTitle: 'Our mission',
  mission: 'To make good dental care feel approachable — by being careful, honest and clear at every step.',
  valuesTitle: 'What we value',
  values: [
    { title: 'Clarity', text: 'You should always understand what is being done, why, and what it will cost.' },
    { title: 'Restraint', text: 'We prefer the most conservative treatment that will work well for you.' },
    { title: 'Hygiene', text: 'Sterilisation standards are non-negotiable, for every patient, every time.' },
    { title: 'Respect', text: 'For your time, your privacy and your decisions.' },
  ],
  sterilisationTitle: 'Sterilisation & hygiene',
  sterilisationIntro: 'Infection control is the part of dentistry patients rarely see. Here is what happens between every appointment.',
  sterilisation: [
    'Instruments are cleaned in an ultrasonic bath, then sealed in dated pouches.',
    'Sealed pouches are sterilised in a Class B vacuum autoclave; each cycle is tested and logged.',
    'Needles, gloves, masks, suction tips and patient bibs are single-use.',
    'Chair, light and surfaces are disinfected and barrier-wrapped between patients.',
    'Dental unit water lines are treated and flushed daily.',
    'Biomedical waste is segregated and disposed of through an authorised agency.',
  ],
  comfortTitle: 'Comfort & access',
  comfort: [
    { icon: 'sofa' as IconName, title: 'Calm waiting area', text: 'Natural light, quiet seating, drinking water and minimal waiting times.' },
    { icon: 'car' as IconName, title: 'Parking', text: 'Visitor parking at both clinics — see branch details for specifics.' },
    { icon: 'accessibility' as IconName, title: 'Accessibility', text: 'Lift access and a step-free entrance at both locations. Tell us if you need assistance.' },
    { icon: 'clock' as IconName, title: 'On-time appointments', text: 'We schedule realistically so you are seen close to your appointment time.' },
  ],
  tourTitle: 'Clinic tour',
  tourText: 'A look inside the studio. Tap any image to view it larger.',
}

export const gallery: GalleryImage[] = [
  { src: '/images/clinic/tour-1.webp', alt: 'A bright treatment room with a grey dental chair', caption: 'Treatment room' },
  { src: '/images/clinic/tour-2.webp', alt: 'A dental chair with blue upholstery beside window blinds', caption: 'Operatory' },
  { src: '/images/clinic/tour-3.webp', alt: 'Sterilised dental hand instruments', caption: 'Sterilised instruments' },
  { src: '/images/clinic/tour-4.webp', alt: 'A treatment room with an orange dental chair and natural light', caption: 'Natural light' },
  { src: '/images/clinic/tour-5.webp', alt: 'A treatment room with an orange dental chair against a dark wall', caption: 'Calm colours' },
  { src: '/images/clinic/tour-6.webp', alt: 'A treatment room with ceiling light panels', caption: 'Bright, airy rooms' },
]
