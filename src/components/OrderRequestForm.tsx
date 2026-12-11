'use client'

import { useActionState, useState } from 'react'
import { submitOrderRequest, type OrderRequestState } from '@/app/(frontend)/actions'

export type OrderOption = {
  name: string
  slug: string
}

const initialState: OrderRequestState = { ok: false, message: '' }

export function OrderRequestForm({
  products,
  initialProduct,
}: {
  products: OrderOption[]
  initialProduct?: string
}) {
  const [state, action, pending] = useActionState(submitOrderRequest, initialState)
  const [rows, setRows] = useState([
    { productName: initialProduct || products[0]?.name || '', quantity: 1 },
  ])

  return (
    <div className="rounded-[2rem] border border-[#26351f]/10 bg-white p-6 shadow-[0_24px_70px_rgba(41,53,36,.10)] md:p-10">
      <h2 className="font-heading text-3xl font-semibold tracking-[-.04em] text-[#26351f]">
        Request an order
      </h2>
      <p className="mt-3 text-sm leading-6 text-[#687063]">
        Submit products for review. No payment is collected and no purchase is confirmed.
      </p>
      <form action={action} className="mt-8 grid gap-5 sm:grid-cols-2">
        <input type="hidden" name="companyWebsite" value="" />
        <div className="hidden" aria-hidden="true">
          <label>Company website<input name="companyWebsite" tabIndex={-1} autoComplete="off" /></label>
        </div>
        {[
          ['name', 'Customer name', 'text'],
          ['email', 'Email address', 'email'],
          ['phone', 'Phone number', 'tel'],
          ['city', 'City', 'text'],
          ['district', 'District', 'text'],
        ].map(([name, label, type]) => (
          <label key={name}>
            <span className="mb-2 block text-sm font-semibold text-[#34412f]">{label} *</span>
            <input name={name} type={type} required className="form-field" />
          </label>
        ))}
        <label>
          <span className="mb-2 block text-sm font-semibold text-[#34412f]">Preferred contact method *</span>
          <select name="preferredContactMethod" required className="form-field">
            <option value="">Select</option>
            <option value="phone">Phone</option>
            <option value="whatsapp">WhatsApp</option>
            <option value="email">Email</option>
          </select>
        </label>

        <fieldset className="sm:col-span-2">
          <legend className="mb-3 text-sm font-semibold text-[#34412f]">Products requested *</legend>
          <div className="grid gap-3">
            {rows.map((row, index) => (
              <div key={index} className="grid gap-3 sm:grid-cols-[1fr_120px_auto]">
                <select
                  name="productName"
                  required
                  value={row.productName}
                  onChange={(event) => setRows((current) => current.map((item, itemIndex) =>
                    itemIndex === index ? { ...item, productName: event.target.value } : item))}
                  className="form-field"
                >
                  <option value="">Select a product</option>
                  {products.map((product) => (
                    <option key={product.slug} value={product.name}>{product.name}</option>
                  ))}
                  {!products.length && <option value={row.productName}>{row.productName}</option>}
                </select>
                <input
                  name="quantity"
                  type="number"
                  min="1"
                  max="999"
                  required
                  value={row.quantity}
                  onChange={(event) => setRows((current) => current.map((item, itemIndex) =>
                    itemIndex === index ? { ...item, quantity: Number(event.target.value) || 1 } : item))}
                  className="form-field"
                  aria-label="Quantity"
                />
                {rows.length > 1 && (
                  <button type="button" onClick={() => setRows((current) => current.filter((_, itemIndex) => itemIndex !== index))}
                    className="rounded-full border border-[#26351f]/15 px-4 text-sm font-semibold text-[#687063]">Remove</button>
                )}
              </div>
            ))}
          </div>
          <button type="button" onClick={() => setRows((current) => [...current, { productName: '', quantity: 1 }])}
            className="mt-3 rounded-full border border-[#26351f]/15 px-4 py-2 text-sm font-semibold text-[#26351f]">
            + Add another product
          </button>
        </fieldset>

        <label className="sm:col-span-2">
          <span className="mb-2 block text-sm font-semibold text-[#34412f]">Additional requirements</span>
          <textarea name="additionalRequirements" rows={5} className="form-field resize-y" />
        </label>
        <label className="flex items-start gap-3 sm:col-span-2">
          <input name="consent" type="checkbox" required className="mt-1 size-4 accent-[#e87722]" />
          <span className="text-xs leading-5 text-[#687063]">
            I consent to being contacted about this order request. I understand that this is not a confirmed purchase.
          </span>
        </label>
        {state.errors?.products && <p className="text-sm text-red-700 sm:col-span-2">{state.errors.products}</p>}
        {state.errors?.consent && <p className="text-sm text-red-700 sm:col-span-2">{state.errors.consent}</p>}
        <div className="sm:col-span-2">
          <button type="submit" disabled={pending}
            className="rounded-full bg-[#e87722] px-6 py-3.5 text-sm font-semibold text-white disabled:cursor-wait disabled:opacity-60">
            {pending ? 'Submitting…' : 'Submit order request'}
          </button>
          {state.message && (
            <div role="status" className={`mt-5 rounded-2xl p-4 text-sm leading-6 ${state.ok ? 'bg-[#edf2e7] text-[#46613c]' : 'bg-red-50 text-red-700'}`}>
              {state.reference && <strong className="block">Request reference: {state.reference}</strong>}
              {state.message}
            </div>
          )}
        </div>
      </form>
    </div>
  )
}
