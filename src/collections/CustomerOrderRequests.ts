import type { CollectionConfig, FieldAccess } from 'payload'
import { isAdmin } from '@/access/isAdmin'

const adminFieldAccess: FieldAccess = ({ req }) => req.user?.collection === 'admins'

function createReference() {
  const date = new Date()
  const stamp = `${date.getFullYear()}${String(date.getMonth() + 1).padStart(2, '0')}${String(date.getDate()).padStart(2, '0')}`
  const random = Math.random().toString(36).slice(2, 8).toUpperCase()
  return `WWTN-${stamp}-${random}`
}

export const CustomerOrderRequests: CollectionConfig = {
  slug: 'customer-order-requests',
  admin: {
    group: 'Customer Order Requests',
    useAsTitle: 'reference',
    defaultColumns: ['reference', 'name', 'phone', 'status', 'createdAt'],
  },
  access: {
    create: () => true,
    delete: isAdmin,
    read: isAdmin,
    update: isAdmin,
  },
  hooks: {
    beforeChange: [
      ({ data, operation }) => {
        if (operation === 'create') {
          data.reference = createReference()
          data.status = 'new'
        }
        return data
      },
    ],
  },
  fields: [
    { name: 'name', type: 'text', required: true, maxLength: 120 },
    { name: 'email', type: 'email', required: true },
    { name: 'phone', type: 'text', required: true, maxLength: 30 },
    { name: 'city', type: 'text', required: true, maxLength: 100 },
    { name: 'district', type: 'text', required: true, maxLength: 100 },
    {
      name: 'preferredContactMethod',
      type: 'select',
      required: true,
      options: [
        { label: 'Phone', value: 'phone' },
        { label: 'WhatsApp', value: 'whatsapp' },
        { label: 'Email', value: 'email' },
      ],
    },
    {
      name: 'products',
      type: 'array',
      required: true,
      minRows: 1,
      fields: [
        { name: 'productName', type: 'text', required: true, maxLength: 160 },
        { name: 'quantity', type: 'number', required: true, min: 1, max: 999 },
      ],
    },
    { name: 'additionalRequirements', type: 'textarea', maxLength: 5000 },
    {
      name: 'reference',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      defaultValue: createReference,
    },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'new',
      access: { create: adminFieldAccess, update: adminFieldAccess },
      options: [
        { label: 'New Request', value: 'new' },
        { label: 'Under Review', value: 'under-review' },
        { label: 'Awaiting Customer Confirmation', value: 'awaiting-confirmation' },
        { label: 'Processing Through Official Channel', value: 'processing' },
        { label: 'Confirmed', value: 'confirmed' },
        { label: 'Completed', value: 'completed' },
        { label: 'Cancelled', value: 'cancelled' },
      ],
    },
    {
      name: 'officialOrderReference',
      type: 'text',
      maxLength: 160,
      access: {
        create: adminFieldAccess,
        read: adminFieldAccess,
        update: adminFieldAccess,
      },
      admin: { description: 'Non-sensitive reference returned by the official channel, if appropriate.' },
    },
    {
      name: 'officialOrderProcessedAt',
      type: 'date',
      access: {
        create: adminFieldAccess,
        read: adminFieldAccess,
        update: adminFieldAccess,
      },
    },
    { name: 'consent', type: 'checkbox', required: true },
    {
      name: 'internalNotes',
      type: 'textarea',
      access: {
        create: adminFieldAccess,
        read: adminFieldAccess,
        update: adminFieldAccess,
      },
    },
  ],
  timestamps: true,
  versions: false,
}
