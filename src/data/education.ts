/* =====================================================================
 *  PATIENT EDUCATION ARTICLES — rendered at /education/<slug>
 *  Body blocks: p | h2 | list | note | compare (a 3-column table)
 *  Images: /public/images/education/<file>.webp
 * ===================================================================== */

import type { Article } from '../config/types'

export const articles: Article[] = [
  {
    slug: 'how-to-brush-properly',
    title: 'How to brush your teeth properly',
    excerpt: 'Two minutes, twice a day — but technique matters more than force. A simple routine our dentists recommend.',
    readingMinutes: 4,
    category: 'Daily care',
    image: '/images/education/brushing.webp',
    imageAlt: 'Bamboo toothbrushes in a glass jar',
    updated: '2026-10-12',
    body: [
      { type: 'p', text: 'Most people brush every day, yet plaque still builds up along the gum line and between teeth. The reason is usually technique, not effort. Brushing harder does not clean better — it can wear enamel and push gums back.' },
      { type: 'h2', text: 'What you need' },
      { type: 'list', items: ['A soft-bristled toothbrush with a small head (manual or electric)', 'Fluoride toothpaste — a pea-sized amount for adults', 'Floss or interdental brushes for between teeth'] },
      { type: 'h2', text: 'The technique' },
      { type: 'list', items: ['Hold the brush at a 45° angle to the gum line.', 'Use small, gentle circular movements — one or two teeth at a time.', 'Clean the outer, inner and chewing surfaces of every tooth.', 'Brush for two full minutes; use a timer if it helps.', 'Gently brush your tongue to reduce bacteria and bad breath.', 'Spit out the toothpaste, but do not rinse with water — this leaves fluoride on the teeth.'] },
      { type: 'h2', text: 'Between the teeth' },
      { type: 'p', text: 'A toothbrush cannot reach between teeth, where many cavities and gum problems begin. Clean these spaces once a day with floss or correctly sized interdental brushes. Ask us to show you the right size at your next visit.' },
      { type: 'h2', text: 'When to replace your brush' },
      { type: 'p', text: 'Every three months, or sooner if the bristles are splayed. After a cold or fever, a fresh brush is a good idea.' },
      { type: 'note', text: 'Bleeding when you brush is a sign of gum inflammation, not a reason to stop. Keep brushing gently and book a check-up if it continues for more than a week or two.' },
    ],
  },
  {
    slug: 'when-to-see-a-dentist',
    title: 'When should you see a dentist?',
    excerpt: 'Some problems can wait for your routine check-up. Others should not. A simple guide to what is urgent.',
    readingMinutes: 3,
    category: 'Know the signs',
    image: '/images/education/when-to-visit.webp',
    imageAlt: 'Empty, calm dental treatment room',
    updated: '2026-09-20',
    body: [
      { type: 'p', text: 'Dental problems are usually easier, quicker and less expensive to treat when they are caught early. Here is a practical way to decide how soon to come in.' },
      { type: 'h2', text: 'Routine — book a check-up' },
      { type: 'list', items: ['It has been more than six months since your last visit', 'Mild sensitivity to cold that goes away quickly', 'Staining or tartar you can see', 'Gums that bleed occasionally when you brush'] },
      { type: 'h2', text: 'Soon — within a few days' },
      { type: 'list', items: ['A tooth that hurts when you bite', 'Sensitivity that lingers after hot or cold', 'A lost filling or crown', 'A small chip in a tooth'] },
      { type: 'h2', text: 'Urgent — call the same day' },
      { type: 'list', items: ['Severe or throbbing toothache that keeps you awake', 'Swelling of the gum or face', 'A knocked-out adult tooth — keep it in milk and come in immediately', 'A broken tooth with pain'] },
      { type: 'note', text: 'Go to a hospital emergency department straight away if swelling spreads to your eye or neck, or you have difficulty breathing or swallowing.' },
    ],
  },
  {
    slug: 'braces-vs-aligners',
    title: 'Braces vs aligners: which is right for you?',
    excerpt: 'Both can straighten teeth well. The right choice depends on your bite, lifestyle and how consistently you will wear them.',
    readingMinutes: 5,
    category: 'Orthodontics',
    image: '/images/education/braces-vs-aligners.webp',
    imageAlt: 'A clear aligner in its storage case',
    updated: '2026-08-02',
    body: [
      { type: 'p', text: 'Fixed braces and clear aligners both move teeth by applying gentle, controlled pressure. Neither is “better” for everyone. An orthodontic assessment will tell you which options suit your case.' },
      { type: 'compare', headers: ['', 'Braces', 'Clear aligners'], rows: [
        ['Appearance', 'Visible (ceramic is more discreet)', 'Nearly invisible'],
        ['Removable', 'No', 'Yes — for eating and brushing'],
        ['Complex cases', 'Handles most movements well', 'Suits mild to moderate cases best'],
        ['Discipline needed', 'Lower — they are always working', 'High — 20–22 hours of wear a day'],
        ['Food restrictions', 'Avoid hard and sticky food', 'None while trays are out'],
        ['Visits', 'Every 4–6 weeks', 'Every 6–8 weeks'],
      ] },
      { type: 'h2', text: 'Choose braces if…' },
      { type: 'list', items: ['Your bite needs significant correction', 'You are worried you might forget to wear aligners', 'You want the most cost-effective option'] },
      { type: 'h2', text: 'Choose aligners if…' },
      { type: 'list', items: ['Your case is mild to moderate', 'Appearance during treatment matters to you', 'You can commit to wearing them consistently'] },
      { type: 'note', text: 'Whichever you choose, retainers are essential afterwards. Teeth naturally tend to drift back.' },
    ],
  },
  {
    slug: 'caring-for-dental-implants',
    title: 'Caring for your dental implants',
    excerpt: 'Implants cannot decay, but the gum and bone around them still need daily care. Here is how to protect your investment.',
    readingMinutes: 4,
    category: 'Implants',
    image: '/images/education/implant-care.webp',
    imageAlt: 'An implant-supported denture model',
    updated: '2026-07-15',
    body: [
      { type: 'p', text: 'A dental implant is made of titanium and topped with a ceramic crown, so it cannot get a cavity. But the gum and bone around it can become inflamed — a condition called peri-implantitis — if plaque is left to build up.' },
      { type: 'h2', text: 'Daily care' },
      { type: 'list', items: ['Brush twice a day with a soft brush, paying attention to where the crown meets the gum.', 'Clean around the implant daily with an interdental brush or water flosser.', 'Use a non-abrasive toothpaste if your dentist recommends it.'] },
      { type: 'h2', text: 'Habits that help' },
      { type: 'list', items: ['Avoid tobacco in any form — it is one of the biggest risks to implant health.', 'If you grind your teeth at night, ask about a protective night guard.', 'Keep diabetes and other health conditions well controlled.'] },
      { type: 'h2', text: 'Professional check-ups' },
      { type: 'p', text: 'Visit every six months so we can check the gum around the implant, the bite and the crown, and clean areas that are hard to reach at home.' },
      { type: 'note', text: 'Contact us if you notice bleeding, swelling, a bad taste or looseness around an implant. Early treatment is much simpler.' },
    ],
  },
]
