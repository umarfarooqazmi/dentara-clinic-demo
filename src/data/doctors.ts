/* =====================================================================
 *  DOCTORS — DEMO CONTENT (fictional dentists).
 *  Registration numbers are SAMPLE values and are labelled as such.
 *  Add `photo: '/images/doctors/<file>.webp'` to show a photo; without it
 *  a typographic initials card is displayed.
 *  `branches` lists branch ids from branches.ts.
 * ===================================================================== */

import type { Doctor } from '../config/types'

export const doctors: Doctor[] = [
  {
    id: 'arjun-mehta',
    name: 'Dr. Arjun Mehta',
    initials: 'AM',
    qualifications: 'BDS, MDS (Prosthodontics & Implantology)',
    specialisation: 'Implants, crowns & full-mouth rehabilitation',
    experienceYears: 14,
    registrationNumber: 'A-00000 (sample)',
    languages: ['English', 'Hindi', 'Marathi', 'Gujarati'],
    focusAreas: ['Dental implants', 'Crowns & bridges', 'Dentures'],
    bio: [
      'Dr. Arjun founded the studio in 2011 after training in prosthodontics in Mumbai. He focuses on replacing missing teeth with implants, crowns and dentures, and on planning complex treatment in clear, staged steps.',
      'Patients often mention that he draws out the plan on paper before starting — a habit he says helps people make decisions without pressure.',
    ],
    branches: ['khar'],
  },
  {
    id: 'faizan-shaikh',
    name: 'Dr. Faizan Shaikh',
    initials: 'FS',
    qualifications: 'BDS, MDS (Conservative Dentistry & Endodontics)',
    specialisation: 'Root canal treatment & restorative dentistry',
    experienceYears: 10,
    registrationNumber: 'A-00001 (sample)',
    languages: ['English', 'Hindi', 'Urdu', 'Marathi'],
    focusAreas: ['Root canal treatment', 'Re-treatment of failed root canals', 'Tooth-coloured fillings'],
    bio: [
      'Dr. Faizan is an endodontist who uses rotary instruments and magnification for precise, comfortable root canal treatment, including re-treatment of previously treated teeth.',
      'He is known for a patient, step-by-step approach with anxious patients and will always pause when you need a break.',
    ],
    branches: ['khar', 'powai'],
  },
  {
    id: 'rohan-kulkarni',
    name: 'Dr. Rohan Kulkarni',
    initials: 'RK',
    qualifications: 'BDS, MDS (Orthodontics & Dentofacial Orthopaedics)',
    specialisation: 'Braces & clear aligners',
    experienceYears: 9,
    registrationNumber: 'A-00002 (sample)',
    languages: ['English', 'Hindi', 'Marathi'],
    focusAreas: ['Clear aligners', 'Metal & ceramic braces', 'Early orthodontic assessment'],
    bio: [
      'Dr. Rohan treats teenagers and adults with braces and clear aligners. He believes in conservative, realistic treatment plans and explains what aligners can and cannot do before you commit.',
    ],
    branches: ['khar', 'powai'],
  },
  {
    id: 'imran-qureshi',
    name: 'Dr. Imran Qureshi',
    initials: 'IQ',
    qualifications: 'BDS, MDS (Paediatric & Preventive Dentistry)',
    specialisation: 'Children’s dentistry & preventive care',
    experienceYears: 7,
    registrationNumber: 'A-00003 (sample)',
    languages: ['English', 'Hindi', 'Urdu'],
    focusAreas: ['Children’s check-ups', 'Fluoride & sealants', 'Treating anxious young patients'],
    bio: [
      'Dr. Imran works with children from their first tooth onwards. His calm “tell–show–do” approach helps young patients — and their parents — feel at ease in the dental chair.',
    ],
    branches: ['powai'],
  },
]
