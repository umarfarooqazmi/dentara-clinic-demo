/* =====================================================================
 *  GENERAL FAQs — shown on the home page and contact page.
 *  Treatment-specific FAQs live inside each treatment in treatments.ts.
 * ===================================================================== */

import type { FAQ } from '../config/types'

export const faqs: FAQ[] = [
  {
    q: 'How do I book an appointment?',
    a: 'Send us a WhatsApp message, call the front desk, or use the appointment form on the Contact page. We will reply with available slots — your appointment is confirmed only once we confirm the time with you.',
  },
  {
    q: 'What should I bring to my first visit?',
    a: 'Any previous dental X-rays or reports, a list of medicines you take, and your insurance card if you plan to claim. Please arrive 10 minutes early to fill in a short medical history form.',
  },
  {
    q: 'I am very anxious about dental treatment. Can you help?',
    a: 'Yes — many of our patients feel the same way. Tell us when you book. We will take extra time to explain, agree on a stop signal, and never start treatment without your consent.',
  },
  {
    q: 'How do you sterilise instruments?',
    a: 'Reusable instruments are cleaned, sealed in pouches and sterilised in a Class B autoclave. Single-use items such as needles, gloves and suction tips are never reused.',
  },
  {
    q: 'Will I know the cost before treatment?',
    a: 'Yes. After examination and any necessary X-rays, you receive a written treatment plan and estimate. Indicative starting prices are listed on our Pricing page.',
  },
  {
    q: 'Do you accept insurance and card payments?',
    a: 'We accept UPI, cards and cash, and can help with reimbursement paperwork for dental insurance. Cashless treatment depends on your insurer and policy — please check with us before your visit.',
  },
]
