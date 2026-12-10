import { useEffect, useRef, useState, type FormEvent } from 'react'
import {
  budgetOptions,
  emptyInquiry,
  INQUIRY_IS_SIMULATED,
  serviceOptions,
  submitInquiry,
  validateInquiry,
  type InquiryErrors,
  type InquiryField,
  type InquiryValues,
} from '../../services/inquiry'
import { Icon } from '../ui/Icon'
import { Button, Star, TextLink } from '../ui/primitives'
import { cx } from '../../lib/cx'
import { SelectField } from './SelectField'
import { TextField } from './TextField'
import styles from './InquiryForm.module.css'

type Status = 'idle' | 'submitting' | 'success'

export interface InquiryPreset {
  service: string
  /** Changes on every request so the same service can be preset twice. */
  key: number
}

interface InquiryFormProps {
  /** Service pre-selected from an "Enquire about this" card, if any. */
  preset?: InquiryPreset | null
}

const FIELD_ORDER: InquiryField[] = ['name', 'email', 'details']

export function InquiryForm({ preset }: InquiryFormProps) {
  const [values, setValues] = useState<InquiryValues>(emptyInquiry)
  const [errors, setErrors] = useState<InquiryErrors>({})
  const [attempted, setAttempted] = useState(false)
  const [status, setStatus] = useState<Status>('idle')
  const fieldRefs = useRef<Partial<Record<InquiryField, HTMLInputElement | HTMLTextAreaElement | null>>>({})
  const successRef = useRef<HTMLHeadingElement>(null)

  // Pre-fill the service when a visitor enquires from a service card.
  // Adjust state while rendering when a new preset arrives (no effect needed).
  const [appliedPresetKey, setAppliedPresetKey] = useState<number | null>(null)
  if (preset && preset.key !== appliedPresetKey) {
    setAppliedPresetKey(preset.key)
    setValues((v) => ({ ...v, service: preset.service }))
  }

  useEffect(() => {
    if (status === 'success') successRef.current?.focus()
  }, [status])

  const update = (field: InquiryField, value: string) => {
    const next = { ...values, [field]: value }
    setValues(next)
    // After the first attempt, re-validate live so errors clear as they are fixed.
    if (attempted) setErrors(validateInquiry(next))
  }

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (status === 'submitting') return
    const found = validateInquiry(values)
    setAttempted(true)
    setErrors(found)
    const firstInvalid = FIELD_ORDER.find((f) => found[f])
    if (firstInvalid) {
      fieldRefs.current[firstInvalid]?.focus()
      return
    }
    setStatus('submitting')
    try {
      await submitInquiry(values)
      setStatus('success')
    } catch {
      setStatus('idle')
    }
  }

  const reset = () => {
    setValues(emptyInquiry)
    setErrors({})
    setAttempted(false)
    setStatus('idle')
    requestAnimationFrame(() => fieldRefs.current.name?.focus())
  }

  const errorCount = Object.keys(errors).length

  if (status === 'success') {
    return (
      <div id="inquiry" className={cx(styles.form, styles.success)} role="status" aria-live="polite">
        <Star size={32} />
        <h3 ref={successRef} tabIndex={-1} className={styles.successTitle}>
          Thank you — your inquiry is ready.
        </h3>
        <p className={styles.successText}>
          {INQUIRY_IS_SIMULATED
            ? 'This is a prototype simulation: nothing was sent or stored. To start a real conversation, message Mariam on LinkedIn or Behance.'
            : 'Thanks for reaching out — Mariam will reply soon.'}
        </p>
        <TextLink onClick={reset} icon="arrow-up">
          Send another inquiry
        </TextLink>
      </div>
    )
  }

  return (
    <form id="inquiry" className={styles.form} noValidate onSubmit={onSubmit} aria-label="Project inquiry">
      <div className={styles.row}>
        <TextField
          ref={(el) => {
            fieldRefs.current.name = el
          }}
          label="Name"
          requirement="Required"
          name="name"
          autoComplete="name"
          placeholder="Your name"
          value={values.name}
          error={errors.name}
          onChange={(e) => update('name', e.target.value)}
          aria-required="true"
        />
        <TextField
          ref={(el) => {
            fieldRefs.current.email = el
          }}
          label="Email"
          requirement="Required"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="name@brand.com"
          value={values.email}
          error={errors.email}
          onChange={(e) => update('email', e.target.value)}
          aria-required="true"
        />
      </div>
      <div className={styles.row}>
        <SelectField
          label="Service"
          requirement="Optional"
          name="service"
          placeholder="Select a service"
          options={serviceOptions}
          value={values.service}
          onChange={(v) => update('service', v)}
        />
        <SelectField
          label="Estimated budget"
          requirement="Optional"
          name="budget"
          placeholder="Select a range"
          options={budgetOptions}
          value={values.budget}
          onChange={(v) => update('budget', v)}
        />
      </div>
      <TextField
        ref={(el) => {
          fieldRefs.current.details = el
        }}
        multiline
        label="Project details"
        requirement="Required"
        name="details"
        placeholder="Tell me about your brand, goals and timeline."
        value={values.details}
        error={errors.details}
        onChange={(e) => update('details', e.target.value)}
        aria-required="true"
      />

      {attempted && errorCount > 0 ? (
        <div className={styles.summary} role="alert">
          <Icon name="alert" size={18} className={styles.summaryIcon} />
          <p>
            Please complete the {errorCount === 1 ? 'highlighted field' : `${errorCount} highlighted fields`} to
            continue.
          </p>
        </div>
      ) : null}

      <div className={styles.footer}>
        <Button type="submit" disabled={status === 'submitting'} aria-busy={status === 'submitting'}>
          {status === 'submitting' ? 'Sending…' : 'Send inquiry'}
        </Button>
        <p className={cx('t-meta', styles.disclaimer)}>Prototype only — nothing is sent or stored.</p>
      </div>
    </form>
  )
}
