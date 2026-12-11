import type { CollectionConfig, FieldAccess } from 'payload'
import { isAdmin } from '@/access/isAdmin'

const adminFieldAccess: FieldAccess = ({ req }) => req.user?.collection === 'admins'

export const Enquiries: CollectionConfig = {
  slug: 'enquiries',
  admin: {
    group: 'Enquiries',
    useAsTitle: 'name',
    defaultColumns: ['name', 'type', 'phone', 'email', 'status', 'createdAt'],
  },
  access: {
    create: () => true,
    delete: isAdmin,
    read: isAdmin,
    update: isAdmin,
  },
  fields: [
    {
      name: 'type',
      type: 'select',
      required: true,
      index: true,
      options: [
        { label: 'General Enquiry & Feedback', value: 'general' },
        { label: 'Product Enquiry & Support', value: 'product' },
        { label: 'B2B / Business Partnership', value: 'business' },
        { label: 'Student Opportunity', value: 'student' },
        { label: 'Health Awareness Collaboration', value: 'health-awareness' },
        { label: 'Feedback (Legacy)', value: 'feedback' },
        { label: 'Other (Legacy)', value: 'other' },
      ],
    },
    { name: 'name', type: 'text', required: true, maxLength: 120 },
    { name: 'email', type: 'email', index: true },
    { name: 'phone', type: 'text', required: true, maxLength: 30 },
    { name: 'organization', type: 'text', maxLength: 160 },
    { name: 'businessCategory', type: 'text', maxLength: 100 },
    { name: 'collegeName', type: 'text', maxLength: 160 },
    { name: 'professionalRole', type: 'text', maxLength: 120 },
    { name: 'city', type: 'text', maxLength: 100 },
    { name: 'district', type: 'text', maxLength: 100 },
    { name: 'productName', type: 'text', maxLength: 160 },
    { name: 'interest', type: 'text', maxLength: 240 },
    { name: 'enquiryCategory', type: 'text', maxLength: 120 },
    { name: 'quantity', type: 'text', maxLength: 120 },
    { name: 'message', type: 'textarea', required: true, maxLength: 5000 },
    {
      name: 'consent',
      type: 'checkbox',
      required: true,
      validate: (value: boolean | null | undefined) =>
        value === true || 'Consent is required.',
    },
    {
      name: 'status',
      type: 'select',
      defaultValue: 'new',
      access: { create: adminFieldAccess, update: adminFieldAccess },
      admin: { position: 'sidebar' },
      options: [
        { label: 'New', value: 'new' },
        { label: 'In progress', value: 'in-progress' },
        { label: 'Responded', value: 'responded' },
        { label: 'Closed', value: 'closed' },
      ],
    },
    {
      name: 'internalNotes',
      type: 'textarea',
      access: {
        create: adminFieldAccess,
        read: adminFieldAccess,
        update: adminFieldAccess,
      },
      admin: { description: 'Private notes visible only to website administrators.' },
    },
  ],
  timestamps: true,
  versions: false,
}
