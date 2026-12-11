import type { Access, CollectionConfig } from 'payload'
import { isAdmin } from '@/access/isAdmin'

const publishedOrAdmin: Access = ({ req }) => {
  if (req.user?.collection === 'admins') return true
  return { _status: { equals: 'published' } }
}

export const Faqs: CollectionConfig = {
  slug: 'faqs',
  admin: { group: 'Website Settings', useAsTitle: 'question' },
  access: {
    create: isAdmin,
    delete: isAdmin,
    read: publishedOrAdmin,
    update: isAdmin,
  },
  orderable: true,
  versions: { drafts: true },
  fields: [
    {
      name: 'page',
      type: 'select',
      required: true,
      options: ['general', 'products', 'sea-buckthorn', 'business', 'student'],
      admin: { position: 'sidebar' },
    },
    { name: 'question', type: 'text', required: true },
    { name: 'answer', type: 'textarea', required: true },
  ],
}
