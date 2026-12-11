'use client'

import { useActionState, useId, useMemo, useRef, useState } from 'react'
import { submitEnquiry, type EnquiryState } from '@/app/(frontend)/actions'

export type EnquiryProductOption = {
  name: string
  slug: string
  category?: string
}

const initialState: EnquiryState = { ok: false, message: '' }

const enquiryTypes = [
  ['general', 'General Enquiry & Feedback'],
  ['product', 'Product Enquiry & Support'],
  ['business', 'B2B / Business Partnership'],
  ['student', 'Student Opportunity'],
  ['health-awareness', 'Health Awareness Collaboration'],
] as const

type EnquiryTypeValue = (typeof enquiryTypes)[number][0]

const collaborationTypes = [
  'College Awareness Programme',
  'Student Awareness Programme',
  'Community Awareness Programme',
  'Wellness Education Session',
  'Corporate Awareness Programme',
]

const indianMobileRegex = /^[6-9]\d{9}$/
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function FieldError({ error, id }: { error?: string; id: string }) {
  return error ? (
    <span id={id} role="alert" className="mt-1.5 block text-xs font-medium text-red-700">
      {error}
    </span>
  ) : null
}

function FieldLabel({ children, required = false }: { children: string; required?: boolean }) {
  return (
    <span className="mb-2 block text-sm font-semibold text-[#34412f]">
      {children} {required && <span className="text-[#d5671b]" aria-hidden="true">*</span>}
    </span>
  )
}

function ProductSearchCombobox({
  products,
  initialProduct,
  error,
  onClearError,
}: {
  products: EnquiryProductOption[]
  initialProduct?: string
  error?: string
  onClearError: () => void
}) {
  const matchedInitial = products.find((item) => item.name === initialProduct)?.name || ''
  const [query, setQuery] = useState(matchedInitial)
  const [selectedName, setSelectedName] = useState(matchedInitial)
  const [open, setOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)
  const listboxId = useId()
  const inputId = useId()
  const containerRef = useRef<HTMLDivElement>(null)

  const filtered = useMemo(() => {
    const trimmed = query.trim().toLowerCase()
    if (!trimmed) return products
    return products.filter(
      (product) =>
        product.name.toLowerCase().includes(trimmed) ||
        (product.category && product.category.toLowerCase().includes(trimmed)),
    )
  }, [products, query])

  const selectProduct = (name: string) => {
    setSelectedName(name)
    setQuery(name)
    setOpen(false)
    onClearError()
  }

  return (
    <div
      ref={containerRef}
      className="relative sm:col-span-2"
      onBlur={(event) => {
        if (!containerRef.current?.contains(event.relatedTarget as Node | null)) {
          setOpen(false)
        }
      }}
    >
      <label htmlFor={inputId}>
        <FieldLabel required>Product Name</FieldLabel>
      </label>
      <input type="hidden" name="productName" value={selectedName} />
      <div className="relative">
        <input
          id={inputId}
          type="text"
          role="combobox"
          aria-expanded={open}
          aria-controls={listboxId}
          aria-autocomplete="list"
          aria-activedescendant={open && filtered[activeIndex] ? `${listboxId}-${activeIndex}` : undefined}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? 'productName-error' : undefined}
          value={query}
          autoComplete="off"
          placeholder={
            products.length
              ? 'Type to search published products...'
              : 'No published products available yet'
          }
          onFocus={() => {
            setOpen(true)
            setActiveIndex(0)
          }}
          onChange={(event) => {
            const nextValue = event.target.value
            setQuery(nextValue)
            const exact = products.find(
              (product) => product.name.toLowerCase() === nextValue.trim().toLowerCase(),
            )
            setSelectedName(exact ? exact.name : '')
            setOpen(true)
            setActiveIndex(0)
            onClearError()
          }}
          onKeyDown={(event) => {
            if (!open && (event.key === 'ArrowDown' || event.key === 'ArrowUp')) {
              setOpen(true)
              return
            }
            if (!open) return
            if (event.key === 'ArrowDown') {
              event.preventDefault()
              setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0))
            } else if (event.key === 'ArrowUp') {
              event.preventDefault()
              setActiveIndex((prev) =>
                filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0,
              )
            } else if (event.key === 'Enter' && filtered[activeIndex]) {
              event.preventDefault()
              selectProduct(filtered[activeIndex].name)
            } else if (event.key === 'Escape') {
              setOpen(false)
            }
          }}
          className="form-field pr-20"
        />
        {query && (
          <button
            type="button"
            onClick={() => {
              setQuery('')
              setSelectedName('')
              setOpen(true)
              onClearError()
            }}
            aria-label="Clear selected product"
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full px-2.5 py-1 text-xs font-semibold text-[#687063] hover:bg-[#eff0e7] hover:text-[#26351f]"
          >
            Clear
          </button>
        )}
      </div>

      {open && (
        <ul
          id={listboxId}
          role="listbox"
          aria-label="Published products"
          className="absolute z-30 mt-2 max-h-60 w-full overflow-auto rounded-2xl border border-[#26351f]/15 bg-white p-1.5 shadow-xl"
        >
          {filtered.length ? (
            filtered.map((product, index) => {
              const isSelected = selectedName === product.name
              const isHighlighted = index === activeIndex
              return (
                <li
                  key={product.slug}
                  id={`${listboxId}-${index}`}
                  role="option"
                  aria-selected={isSelected}
                  onMouseDown={(event) => {
                    event.preventDefault()
                    selectProduct(product.name)
                  }}
                  onMouseEnter={() => setActiveIndex(index)}
                  className={`flex cursor-pointer items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-sm transition ${
                    isHighlighted ? 'bg-[#eff0e7] text-[#26351f]' : 'text-[#34412f]'
                  }`}
                >
                  <span className="font-medium">{product.name}</span>
                  {product.category && (
                    <span className="rounded-full bg-[#fffdf8] px-2.5 py-0.5 text-[11px] font-medium text-[#687063] ring-1 ring-[#26351f]/10">
                      {product.category}
                    </span>
                  )}
                </li>
              )
            })
          ) : (
            <li className="px-3.5 py-3 text-xs text-[#687063]">
              No matching published products found. Try another search term.
            </li>
          )}
        </ul>
      )}

      {selectedName && (
        <p className="mt-1.5 text-xs font-medium text-[#46613c]">
          Selected product: {selectedName}
        </p>
      )}
      <FieldError error={error} id="productName-error" />
    </div>
  )
}

function EnquiryFieldsForm({
  enquiryType,
  products,
  initialProduct,
  onReset,
}: {
  enquiryType: EnquiryTypeValue
  products: EnquiryProductOption[]
  initialProduct?: string
  onReset: () => void
}) {
  const [state, action, pending] = useActionState(submitEnquiry, initialState)
  const [clientErrors, setClientErrors] = useState<Record<string, string>>({})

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
    const name = String(data.get('name') ?? '').trim()
    const phone = String(data.get('phone') ?? '').trim()
    const email = String(data.get('email') ?? '').trim()
    const productName = String(data.get('productName') ?? '').trim()
    const message = String(data.get('message') ?? '').trim()
    const consent = data.get('consent') === 'on'

    if (name.length < 2) errors.name = 'Please enter your full name.'
    if (!phone) {
      errors.phone = 'Mobile number is required.'
    } else if (!indianMobileRegex.test(phone)) {
      errors.phone = 'Enter a valid 10-digit Indian mobile number.'
    }
    if (email && !emailRegex.test(email)) {
      errors.email = 'Enter a valid email address or leave this field blank.'
    }
    if (enquiryType === 'product') {
      if (!productName || !products.some((product) => product.name === productName)) {
        errors.productName = 'Please search and select a product from the published catalogue.'
      }
    }
    if (message.length < 10) {
      errors.message = 'Please enter at least 10 characters in your message.'
    }
    if (!consent) {
      errors.consent = 'Please confirm consent before submitting.'
    }

    return errors
  }

  if (state.ok) {
    return (
      <div
        role="status"
        className="mt-7 rounded-3xl border border-[#46613c]/25 bg-[#edf2e7] p-6 text-[#26351f] md:p-8"
      >
        <p className="text-xs font-bold uppercase tracking-[.2em] text-[#46613c]">
          Submission confirmed
        </p>
        <h3 className="mt-2 font-heading text-2xl font-semibold">Thank you for reaching out</h3>
        <p className="mt-3 text-sm leading-7 text-[#44513e]">{state.message}</p>
        <button
          type="button"
          onClick={onReset}
          className="mt-6 rounded-full bg-[#26351f] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#344a2b]"
        >
          Send another enquiry
        </button>
      </div>
    )
  }

  return (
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
      className="mt-7 grid gap-5 sm:grid-cols-2"
    >
      <input type="hidden" name="type" value={enquiryType} />
      <div className="hidden" aria-hidden="true">
        <label>
          Company website
          <input name="companyWebsite" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <label>
        <FieldLabel required>Full Name</FieldLabel>
        <input
          name="name"
          required
          maxLength={120}
          autoComplete="name"
          className="form-field"
          aria-invalid={Boolean(mergedErrors.name)}
          aria-describedby={mergedErrors.name ? 'name-error' : undefined}
          onChange={() => clearError('name')}
        />
        <FieldError error={mergedErrors.name} id="name-error" />
      </label>

      <label>
        <FieldLabel required>Mobile Number</FieldLabel>
        <span
          className={`flex min-w-0 items-center overflow-hidden rounded-[.9rem] border bg-[#fffdf8] transition ${
            mergedErrors.phone
              ? 'border-red-600'
              : 'border-[#26351f]/[.14] focus-within:border-[#e87722] focus-within:shadow-[0_0_0_3px_rgb(232_119_34/.12)]'
          }`}
        >
          <span
            aria-label="Country code +91"
            className="inline-flex min-h-[3.25rem] shrink-0 items-center border-r border-[#26351f]/[.14] px-4 text-sm font-semibold text-[#34412f]"
          >
            +91
          </span>
          <input
            name="phone"
            type="tel"
            inputMode="numeric"
            autoComplete="tel-national"
            required
            maxLength={10}
            pattern="[6-9][0-9]{9}"
            placeholder="Enter your mobile number"
            aria-label="10-digit Indian mobile number"
            aria-invalid={Boolean(mergedErrors.phone)}
            aria-describedby={mergedErrors.phone ? 'phone-error' : undefined}
            className="min-w-0 flex-1 bg-transparent px-4 py-[.85rem] text-[#26351f] outline-none placeholder:text-[#858c7d]"
            onChange={() => clearError('phone')}
          />
        </span>
        <FieldError error={mergedErrors.phone} id="phone-error" />
      </label>

      <label className="sm:col-span-2">
        <FieldLabel>Email Address (Optional)</FieldLabel>
        <input
          name="email"
          type="email"
          autoComplete="email"
          maxLength={200}
          placeholder="name@example.com"
          className="form-field"
          aria-invalid={Boolean(mergedErrors.email)}
          aria-describedby={mergedErrors.email ? 'email-error' : undefined}
          onChange={() => clearError('email')}
        />
        <FieldError error={mergedErrors.email} id="email-error" />
      </label>

      {enquiryType === 'product' && (
        <ProductSearchCombobox
          products={products}
          initialProduct={initialProduct}
          error={mergedErrors.productName}
          onClearError={() => clearError('productName')}
        />
      )}

      {enquiryType === 'business' && (
        <>
          <label>
            <FieldLabel>Business / Organization Name</FieldLabel>
            <input name="organization" maxLength={160} autoComplete="organization" className="form-field" />
          </label>
          <label>
            <FieldLabel>City / District</FieldLabel>
            <input name="city" maxLength={100} className="form-field" />
          </label>
        </>
      )}

      {enquiryType === 'student' && (
        <>
          <label>
            <FieldLabel>College / Institution Name</FieldLabel>
            <input name="collegeName" maxLength={160} className="form-field" />
          </label>
          <label>
            <FieldLabel>City / District</FieldLabel>
            <input name="city" maxLength={100} className="form-field" />
          </label>
        </>
      )}

      {enquiryType === 'health-awareness' && (
        <>
          <label>
            <FieldLabel>Organization Name</FieldLabel>
            <input name="organization" maxLength={160} autoComplete="organization" className="form-field" />
          </label>
          <label>
            <FieldLabel>Collaboration Type</FieldLabel>
            <select name="interest" className="form-field">
              <option value="">Select collaboration type (optional)</option>
              {collaborationTypes.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>
        </>
      )}

      <label className="sm:col-span-2">
        <FieldLabel required>
          {enquiryType === 'general'
            ? 'Questions, Feedback or Suggestions'
            : enquiryType === 'product'
              ? 'Product Question or Support Details'
              : 'Message'}
        </FieldLabel>
        <textarea
          name="message"
          required
          minLength={10}
          maxLength={5000}
          rows={5}
          placeholder={
            enquiryType === 'general'
              ? 'Share your question, feedback, product concern or suggestion...'
              : enquiryType === 'product'
                ? 'Ask about product details, share a concern or request assistance...'
                : 'Tell us how we can help...'
          }
          className="form-field resize-y"
          aria-invalid={Boolean(mergedErrors.message)}
          aria-describedby={mergedErrors.message ? 'message-error' : undefined}
          onChange={() => clearError('message')}
        />
        <FieldError error={mergedErrors.message} id="message-error" />
      </label>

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
            I consent to being contacted about this enquiry. Please do not include sensitive medical records.
          </span>
          <FieldError error={mergedErrors.consent} id="consent-error" />
        </span>
      </label>

      <div className="sm:col-span-2">
        <button
          type="submit"
          disabled={pending}
          className="rounded-full bg-[#e87722] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#d96717] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#26351f] disabled:cursor-wait disabled:opacity-60"
        >
          {pending ? 'Submitting…' : 'Submit Enquiry'}
        </button>
        {(Object.keys(clientErrors).length > 0 || (state.message && !state.ok)) && (
          <p role="alert" className="mt-4 text-sm font-medium text-red-700">
            {Object.keys(clientErrors).length > 0
              ? 'Please review the highlighted fields before submitting.'
              : state.message}
          </p>
        )}
      </div>
    </form>
  )
}

export function DynamicEnquiryForm({
  products,
  initialCategory = '',
  initialProduct,
}: {
  products: EnquiryProductOption[]
  initialCategory?: string
  initialProduct?: string
}) {
  const defaultType: EnquiryTypeValue = enquiryTypes.some(([val]) => val === initialCategory)
    ? (initialCategory as EnquiryTypeValue)
    : 'general'

  const [enquiryType, setEnquiryType] = useState<EnquiryTypeValue>(defaultType)
  const [resetCount, setResetCount] = useState(0)

  return (
    <div className="rounded-[2rem] border border-[#26351f]/10 bg-white p-6 shadow-[0_24px_70px_rgba(41,53,36,.10)] md:p-10">
      <h2 className="font-heading text-3xl font-semibold tracking-[-.04em] text-[#26351f]">
        Send an Enquiry
      </h2>
      <p className="mt-2 text-sm leading-6 text-[#687063]">
        Select an enquiry type and share your message below.
      </p>

      <label className="mt-6 block max-w-xl">
        <FieldLabel required>Enquiry Type</FieldLabel>
        <select
          value={enquiryType}
          onChange={(event) => {
            setEnquiryType(event.target.value as EnquiryTypeValue)
            setResetCount((count) => count + 1)
          }}
          className="form-field"
        >
          {enquiryTypes.map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </label>

      <EnquiryFieldsForm
        key={`${enquiryType}-${resetCount}`}
        enquiryType={enquiryType}
        products={products}
        initialProduct={initialProduct}
        onReset={() => {
          setEnquiryType('general')
          setResetCount((count) => count + 1)
        }}
      />
    </div>
  )
}
