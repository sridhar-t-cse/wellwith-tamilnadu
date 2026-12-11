'use client'

import { useActionState, useMemo, useState } from 'react'
import { submitEnquiry, type EnquiryState } from '@/app/(frontend)/actions'

type Field = {
  name: string
  label: string
  type?: 'text' | 'email' | 'tel' | 'textarea'
  required?: boolean
  defaultValue?: string
}

const initialState: EnquiryState = { ok: false, message: '' }
const indianMobileRegex = /^(?:\+91)?[6-9]\d{9}$/
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function EnquiryForm({
  type,
  title,
  intro,
  fields,
  buttonLabel = 'Submit enquiry',
}: {
  type: string
  title: string
  intro: string
  fields: Field[]
  buttonLabel?: string
}) {
  const [state, action, pending] = useActionState(submitEnquiry, initialState)
  const [clientErrors, setClientErrors] = useState<Record<string, string>>({})
  const [resetCount, setResetCount] = useState(0)

  const mergedErrors = useMemo(
    () => ({ ...(state.errors || {}), ...clientErrors }),
    [state.errors, clientErrors],
  )

  const clearError = (field: string) => {
    setClientErrors((prev) => {
      if (!prev[field]) return prev
      const next = { ...prev }
      delete next[field]
      return next
    })
  }

  const validateClient = (form: HTMLFormElement) => {
    const data = new FormData(form)
    const errors: Record<string, string> = {}

    for (const field of fields) {
      const value = String(data.get(field.name) ?? '').trim()
      if (field.name === 'phone') {
        const normalized = value.replace(/[\s()-]/g, '')
        if (!normalized) errors.phone = 'Mobile number is required.'
        else if (!indianMobileRegex.test(normalized)) {
          errors.phone = 'Enter a valid 10-digit Indian mobile number, optionally starting with +91.'
        }
      } else if (field.name === 'email') {
        if (field.required && !value) errors.email = 'Email address is required.'
        else if (value && !emailRegex.test(value)) errors.email = 'Enter a valid email address.'
      } else if (field.name === 'message') {
        if (value.length < 10) errors.message = 'Please enter at least 10 characters in your message.'
      } else if (field.required && value.length < 2) {
        errors[field.name] = `Please enter ${field.label.toLowerCase()}.`
      }
    }

    if (data.get('consent') !== 'on') {
      errors.consent = 'Consent is required before submitting.'
    }

    return errors
  }

  if (state.ok) {
    return (
      <div
        role="status"
        className="rounded-[2rem] border border-[#46613c]/25 bg-[#edf2e7] p-6 text-[#26351f] md:p-10"
      >
        <p className="text-xs font-bold uppercase tracking-[.2em] text-[#46613c]">
          Submission confirmed
        </p>
        <h2 className="mt-2 font-heading text-2xl font-semibold">Thank you for your enquiry</h2>
        <p className="mt-3 text-sm leading-7 text-[#44513e]">{state.message}</p>
        <button
          type="button"
          onClick={() => setResetCount((c) => c + 1)}
          className="mt-6 rounded-full bg-[#26351f] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#344a2b]"
        >
          Send another enquiry
        </button>
      </div>
    )
  }

  return (
    <div
      key={resetCount}
      className="rounded-[2rem] border border-[#2d3b28]/10 bg-white p-6 shadow-[0_24px_70px_rgba(41,53,36,.10)] md:p-10"
    >
      <h2 className="font-heading text-3xl font-semibold tracking-[-.04em] text-[#26351f]">
        {title}
      </h2>
      <p className="mt-3 text-sm leading-6 text-[#687063]">{intro}</p>
      <form
        action={action}
        noValidate
        onSubmit={(event) => {
          const errors = validateClient(event.currentTarget)
          if (Object.keys(errors).length > 0) {
            event.preventDefault()
            setClientErrors(errors)
          } else {
            setClientErrors({})
          }
        }}
        className="mt-8 grid gap-5 sm:grid-cols-2"
      >
        <input type="hidden" name="type" value={type} />
        <div className="hidden" aria-hidden="true">
          <label>
            Company website
            <input name="companyWebsite" tabIndex={-1} autoComplete="off" />
          </label>
        </div>
        {fields.map((field) => (
          <label
            key={field.name}
            className={field.type === 'textarea' ? 'sm:col-span-2' : undefined}
          >
            <span className="mb-2 block text-sm font-semibold text-[#34412f]">
              {field.label} {field.required && <span className="text-[#d5671b]">*</span>}
            </span>
            {field.type === 'textarea' ? (
              <textarea
                name={field.name}
                defaultValue={field.defaultValue}
                required={field.required}
                rows={5}
                className="form-field resize-y"
                aria-invalid={Boolean(mergedErrors[field.name])}
                aria-describedby={mergedErrors[field.name] ? `${field.name}-error` : undefined}
                onChange={() => clearError(field.name)}
              />
            ) : (
              <input
                name={field.name}
                type={field.type ?? 'text'}
                defaultValue={field.defaultValue}
                required={field.required}
                className="form-field"
                aria-invalid={Boolean(mergedErrors[field.name])}
                aria-describedby={mergedErrors[field.name] ? `${field.name}-error` : undefined}
                onChange={() => clearError(field.name)}
              />
            )}
            {mergedErrors[field.name] && (
              <span id={`${field.name}-error`} role="alert" className="mt-1.5 block text-xs font-medium text-red-700">
                {mergedErrors[field.name]}
              </span>
            )}
          </label>
        ))}
        <label className="flex items-start gap-3 sm:col-span-2">
          <input
            name="consent"
            type="checkbox"
            required
            className="mt-1 size-4 accent-[#e87722]"
            onChange={() => clearError('consent')}
          />
          <span>
            <span className="text-xs leading-5 text-[#687063]">
              I consent to being contacted about this enquiry. I understand that my details will be used only to respond to this request.
            </span>
            {mergedErrors.consent && (
              <span role="alert" className="mt-1 block text-xs font-medium text-red-700">
                {mergedErrors.consent}
              </span>
            )}
          </span>
        </label>
        <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
          <button
            type="submit"
            disabled={pending}
            className="rounded-full bg-[#e87722] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#d96717] disabled:cursor-wait disabled:opacity-60"
          >
            {pending ? 'Submitting…' : buttonLabel}
          </button>
          {(Object.keys(clientErrors).length > 0 || (state.message && !state.ok)) && (
            <p role="alert" className="text-sm font-medium text-red-700">
              {Object.keys(clientErrors).length > 0
                ? 'Please review the highlighted fields.'
                : state.message}
            </p>
          )}
        </div>
      </form>
    </div>
  )
}
