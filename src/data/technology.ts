/* =====================================================================
 *  CLINIC TECHNOLOGY — plain-language benefits.
 *  Images: /public/images/technology/<file>.webp (optional; an icon is
 *  always shown).
 * ===================================================================== */

import type { TechItem } from '../config/types'

export const technology: TechItem[] = [
  {
    id: 'rvg',
    name: 'Digital X-ray (RVG)',
    shortName: 'Digital X-ray',
    icon: 'xray',
    benefit: 'Lower radiation and instant images you can see on screen.',
    details:
      'Radiovisiography (RVG) sensors capture X-rays digitally using a fraction of the radiation of traditional film. Images appear in seconds, so we can show you exactly what we see and explain it.',
    image: '/images/technology/rvg.webp',
    imageAlt: 'A dentist reviewing X-ray images on a light box',
  },
  {
    id: 'scanner',
    name: 'Intraoral scanner',
    icon: 'scan',
    benefit: 'Accurate 3D models without messy impression trays.',
    details:
      'A small wand captures a detailed 3D model of your teeth. It is more comfortable than traditional impression putty, especially if you have a strong gag reflex, and is used for crowns, aligners and implant planning.',
    image: '/images/technology/scanner.webp',
    imageAlt: 'A dental model with a crown being placed using tweezers',
  },
  {
    id: 'rotary',
    name: 'Rotary endodontics',
    icon: 'rotate',
    benefit: 'Smoother, more predictable root canal treatment.',
    details:
      'Flexible nickel-titanium files driven by a controlled motor clean and shape root canals consistently. This often means shorter appointments and fewer visits.',
    image: '/images/technology/rotary.webp',
    imageAlt: 'A dental handpiece on a treatment unit',
  },
  {
    id: 'autoclave',
    name: 'Class B autoclave & sterilisation',
    shortName: 'Sterilisation',
    icon: 'shield',
    benefit: 'Hospital-grade sterilisation for every instrument.',
    details:
      'Instruments are cleaned, sealed in pouches and sterilised in a Class B vacuum autoclave. Each cycle is logged, and sealed pouches are opened in front of you.',
    image: '/images/technology/autoclave.webp',
    imageAlt: 'Clean dental instruments laid out on a white surface',
  },
  {
    id: 'laser',
    name: 'Dental laser',
    icon: 'zap',
    benefit: 'Gentler gum procedures with less bleeding.',
    details:
      'A soft-tissue laser is used for selected gum procedures and to help manage sensitivity. It can reduce bleeding and the need for stitches in suitable cases.',
    image: '/images/technology/laser.webp',
    imageAlt: 'A dental chair with its operating light',
  },
  {
    id: 'microscope',
    name: 'Dental microscope',
    icon: 'microscope',
    benefit: 'Magnification for precise, conservative treatment.',
    details:
      'Magnification and focused light help locate fine root canals, detect cracks and remove only what is necessary — preserving more of your natural tooth.',
    image: '/images/technology/microscope.webp',
    imageAlt: 'A dental chair and instrument unit in a treatment room',
  },
]
