/**
 * Project inquiry — validation + submission.
 *
 * IMPORTANT: there is no backend for this site. The design labels the form
 * "Prototype only — nothing is sent or stored.", so `submitInquiry` is a
 * SIMULATED transport: it waits briefly and resolves without sending or
 * persisting anything. To make it real, replace `simulatedTransport` with a
 * call to an actual endpoint (e.g. a serverless function or form service) and
 * flip `INQUIRY_IS_SIMULATED` to false so the UI copy can change accordingly.
 */
import { services } from '../data/services'

export const INQUIRY_IS_SIMULATED = true

export interface InquiryValues {
  name: string
  email: string
  service: string
  budget: string
  details: string
}

export type InquiryField = keyof InquiryValues
export type InquiryErrors = Partial<Record<InquiryField, string>>

export const emptyInquiry: InquiryValues = {
  name: '',
  email: '',
  service: '',
  budget: '',
  details: '',
}

export interface SelectOption {
  value: string
  label: string
}

export const serviceOptions: SelectOption[] = [
  ...services.map((s) => ({ value: s.id, label: s.title })),
  { value: 'not-sure', label: 'Not sure yet' },
]

export const budgetOptions: SelectOption[] = [
  { value: 'under-250', label: 'Under $250' },
  { value: '250-500', label: '$250 – $500' },
  { value: '500-1000', label: '$500 – $1,000' },
  { value: '1000-plus', label: '$1,000+' },
  { value: 'not-sure', label: 'Not sure yet' },
]

export const errorMessages: Record<'name' | 'email' | 'details', string> = {
  name: 'Please enter your name.',
  email: 'Enter an email like name@brand.com.',
  details: 'Tell me a little about the project.',
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function validateInquiry(values: InquiryValues): InquiryErrors {
  const errors: InquiryErrors = {}
  if (!values.name.trim()) errors.name = errorMessages.name
  if (!EMAIL_RE.test(values.email.trim())) errors.email = errorMessages.email
  if (!values.details.trim()) errors.details = errorMessages.details
  return errors
}

export interface InquiryResult {
  ok: true
  simulated: boolean
}

function simulatedTransport(_values: InquiryValues): Promise<InquiryResult> {
  return new Promise((resolve) => {
    window.setTimeout(() => resolve({ ok: true, simulated: true }), 900)
  })
}

export async function submitInquiry(values: InquiryValues): Promise<InquiryResult> {
  return simulatedTransport(values)
}
