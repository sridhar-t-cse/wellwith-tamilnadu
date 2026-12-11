'use server'

import { getPayloadClient } from '@/lib/payload'
import { getPublishedProducts } from '@/lib/catalogue'

export type EnquiryState = {
  ok: boolean
  message: string
  errors?: Record<string, string>
}

export type OrderRequestState = {
  ok: boolean
  message: string
  reference?: string
  errors?: Record<string, string>
}

const allowedTypes = new Set([
  'general',
  'product',
  'business',
  'student',
  'health-awareness',
  'feedback',
  'other',
])

function clean(value: FormDataEntryValue | null, max = 240) {
  return typeof value === 'string' ? value.trim().replace(/\s+/g, ' ').slice(0, max) : ''
}

function cleanMultiline(value: FormDataEntryValue | null, max = 5000) {
  return typeof value === 'string'
    ? value
        .replace(/\r\n/g, '\n')
        .split('\n')
        .map((line) => line.trim().replace(/\s+/g, ' '))
        .join('\n')
        .trim()
        .slice(0, max)
    : ''
}

export async function submitEnquiry(
  _previousState: EnquiryState,
  formData: FormData,
): Promise<EnquiryState> {
  if (clean(formData.get('companyWebsite'))) {
    return { ok: true, message: 'Thank you. Your enquiry has been received.' }
  }

  const type = clean(formData.get('type'), 40)
  const name = clean(formData.get('name'), 120)
  const email = clean(formData.get('email'), 200).toLowerCase()
  const phone = clean(formData.get('phone'), 30)
  const normalizedPhone = phone
  const productName = clean(formData.get('productName'), 160)
  const rawMessage = cleanMultiline(formData.get('message'), 5000)
  const consent = formData.get('consent') === 'on'
  const errors: Record<string, string> = {}

  if (!allowedTypes.has(type)) errors.type = 'Choose a valid enquiry type.'
  if (name.length < 2) errors.name = 'Please enter your full name.'
  if (!/^[6-9]\d{9}$/.test(normalizedPhone)) {
    errors.phone = 'Enter a valid 10-digit Indian mobile number.'
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Enter a valid email address or leave this field blank.'
  }
  if (rawMessage.length < 10) {
    errors.message = 'Please enter at least 10 characters in your message.'
  }
  if (!consent) errors.consent = 'Consent is required before submitting.'

  if (type === 'product') {
    if (!productName) {
      errors.productName = 'Select a product from the published catalogue.'
    } else {
      const products = await getPublishedProducts()
      if (!products.some((product) => product.name === productName)) {
        errors.productName = 'Select a product from the published catalogue.'
      }
    }
  }

  if (Object.keys(errors).length) {
    return { ok: false, message: 'Please review the highlighted fields.', errors }
  }

  const data = {
    type: type as
      | 'general'
      | 'product'
      | 'business'
      | 'student'
      | 'feedback'
      | 'health-awareness'
      | 'other',
    name,
    email: email || undefined,
    message: rawMessage,
    consent,
    phone: `+91${normalizedPhone}`,
    organization: clean(formData.get('organization')) || undefined,
    businessCategory: clean(formData.get('businessCategory')) || undefined,
    collegeName: clean(formData.get('collegeName')) || undefined,
    professionalRole: clean(formData.get('professionalRole')) || undefined,
    city: clean(formData.get('city')) || undefined,
    district: clean(formData.get('district')) || undefined,
    productName: productName || undefined,
    interest: clean(formData.get('interest')) || undefined,
    enquiryCategory: clean(formData.get('enquiryCategory')) || undefined,
    quantity: clean(formData.get('quantity')) || undefined,
  }

  if (process.env.LOCAL_PREVIEW === 'true') {
    return {
      ok: true,
      message: 'Preview only: your enquiry has been validated but was not saved.',
    }
  }

  try {
    const payload = await getPayloadClient()
    await payload.create({
      collection: 'enquiries',
      data,
      draft: false,
      overrideAccess: false,
    })

    return {
      ok: true,
      message:
        'Thank you. Your enquiry has been received and we will respond via your mobile number or email.',
    }
  } catch {
    return {
      ok: false,
      message: 'We could not submit your enquiry. Please try again in a moment.',
    }
  }
}

export async function submitOrderRequest(
  _previousState: OrderRequestState,
  formData: FormData,
): Promise<OrderRequestState> {
  if (clean(formData.get('companyWebsite'))) {
    return {
      ok: true,
      message:
        'Your order request has been received. This is not a confirmed purchase.',
      reference: 'SUBMISSION RECEIVED',
    }
  }

  const name = clean(formData.get('name'), 120)
  const email = clean(formData.get('email'), 200).toLowerCase()
  const phone = clean(formData.get('phone'), 30)
  const city = clean(formData.get('city'), 100)
  const district = clean(formData.get('district'), 100)
  const preferredContactMethod = clean(formData.get('preferredContactMethod'), 20)
  const additionalRequirements = cleanMultiline(formData.get('additionalRequirements'), 5000)
  const consent = formData.get('consent') === 'on'
  const products = formData
    .getAll('productName')
    .map((value, index) => ({
      productName: clean(String(value), 160),
      quantity: Number(formData.getAll('quantity')[index]),
    }))
    .filter((item) => item.productName && Number.isFinite(item.quantity) && item.quantity >= 1)

  const errors: Record<string, string> = {}
  if (name.length < 2) errors.name = 'Please enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = 'Enter a valid email address.'
  if (phone.length < 7) errors.phone = 'Enter a valid phone number.'
  if (!city) errors.city = 'Please enter your city.'
  if (!district) errors.district = 'Please enter your district.'
  if (!['phone', 'whatsapp', 'email'].includes(preferredContactMethod)) {
    errors.preferredContactMethod = 'Choose a preferred contact method.'
  }
  if (!products.length) errors.products = 'Add at least one product and quantity.'
  if (!consent) errors.consent = 'Consent is required before submitting.'

  if (Object.keys(errors).length) {
    return { ok: false, message: 'Please review the highlighted fields.', errors }
  }

  if (process.env.LOCAL_PREVIEW === 'true') {
    const reference = `WWTN-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-PREVIEW`
    return {
      ok: true,
      reference,
      message:
        'Preview only: your order request was validated but was not saved. This is not a confirmed purchase.',
    }
  }

  try {
    const payload = await getPayloadClient()
    const created = await payload.create({
      collection: 'customer-order-requests',
      data: {
        name,
        email,
        phone,
        city,
        district,
        reference: `WWTN-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${Math.random().toString(36).slice(2, 8).toUpperCase()}`,
        preferredContactMethod: preferredContactMethod as 'phone' | 'whatsapp' | 'email',
        products,
        additionalRequirements,
        consent,
        status: 'new',
      },
      draft: false,
      overrideAccess: false,
    })

    return {
      ok: true,
      reference: String(created.reference),
      message:
        'Your order request has been received. This is not a confirmed purchase. We will review product availability, applicable pricing and ordering requirements and contact you before processing the order through authorized Wellwith channels.',
    }
  } catch {
    return {
      ok: false,
      message: 'We could not submit your order request. Please try again in a moment.',
    }
  }
}
