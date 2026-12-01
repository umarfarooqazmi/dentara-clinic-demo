/* =====================================================================
 *  INSURANCE & PAYMENTS
 *  ⚠ DEMO: partner names are rendered as plain text wordmarks only.
 *  Confirm actual empanelment with each insurer/TPA before listing them.
 * ===================================================================== */

import type { InsurancePartner } from '../config/types'

export const insurancePartners: InsurancePartner[] = [
  { name: 'Sample Health Insurance Co.', type: 'Insurer' },
  { name: 'Demo General Insurance', type: 'Insurer' },
  { name: 'Example Assure', type: 'Insurer' },
  { name: 'Placeholder Health', type: 'Insurer' },
  { name: 'Sample TPA Services', type: 'TPA' },
  { name: 'Demo Health TPA', type: 'TPA' },
  { name: 'Example Medi-Assist', type: 'TPA' },
  { name: 'Corporate Wellness Plan (sample)', type: 'TPA' },
]

export const insuranceNote =
  'Partner names shown here are placeholders for the demo. Most standard health policies in India cover dental treatment only when it results from an accident or requires hospitalisation; some OPD and corporate plans cover routine dental care. Coverage is decided by your insurer.'

export const cashlessSteps = [
  { title: 'Share your policy details', description: 'Send a photo of your insurance card and policy number on WhatsApp before your visit.' },
  { title: 'We check eligibility', description: 'Our front desk checks with your insurer or TPA whether your treatment is covered.' },
  { title: 'Pre-authorisation', description: 'For cashless cases we submit the treatment plan and X-rays for approval.' },
  { title: 'Treatment', description: 'Once approved, treatment goes ahead. You pay only non-covered amounts.' },
]

export const reimbursementSteps = [
  { title: 'Pay at the clinic', description: 'Pay for your treatment by UPI, card or cash.' },
  { title: 'Collect documents', description: 'We provide itemised bills, prescriptions and X-ray reports.' },
  { title: 'Submit your claim', description: 'Submit the claim to your insurer or TPA within their deadline.' },
]

export const documentsChecklist = [
  'Insurance card / e-card and policy number',
  'Photo ID (Aadhaar, PAN or passport)',
  'Doctor’s prescription and treatment plan',
  'Itemised bill and payment receipt',
  'X-ray reports / images',
  'Completed claim form from your insurer',
  'Cancelled cheque (for reimbursement)',
]

export const paymentMethods = ['UPI', 'Credit & debit cards', 'Net banking', 'Cash']

export const emiNote =
  'No-cost or low-cost EMI may be available on selected credit cards and through partner finance providers for treatments above ₹15,000, subject to their approval. Ask our front desk for current options.'
