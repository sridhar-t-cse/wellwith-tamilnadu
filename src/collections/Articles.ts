import type { Access, CollectionConfig } from 'payload'
import { revalidatePath, revalidateTag } from 'next/cache'
import { isAdmin } from '@/access/isAdmin'

const publishedOrAdmin: Access = ({ req }) => {
  if (req.user?.collection === 'admins') return true
  return { _status: { equals: 'published' } }
}

export const Articles: CollectionConfig = {
  slug: 'articles',
  admin: {
    group: 'Articles',
    useAsTitle: 'title',
    defaultColumns: ['title', 'category', 'publishedAt', '_status', 'updatedAt'],
  },
  access: {
    create: isAdmin,
    delete: isAdmin,
    read: publishedOrAdmin,
    update: isAdmin,
  },
  orderable: true,
  versions: { drafts: true },
  hooks: {
    afterChange: [
      ({ doc, previousDoc }) => {
        revalidateTag('articles', { expire: 0 })
        if (previousDoc?.slug) revalidateTag(`article-${previousDoc.slug}`, { expire: 0 })
        if (doc.slug) revalidateTag(`article-${doc.slug}`, { expire: 0 })
        revalidatePath('/sea-buckthorn')
        revalidatePath('/sea-buckthorn/articles/[slug]', 'page')
        return doc
      },
    ],
    afterDelete: [
      ({ doc }) => {
        revalidateTag('articles', { expire: 0 })
        if (doc.slug) revalidateTag(`article-${doc.slug}`, { expire: 0 })
        revalidatePath('/sea-buckthorn')
        revalidatePath('/sea-buckthorn/articles/[slug]', 'page')
        return doc
      },
    ],
  },
  fields: [
    { name: 'title', type: 'text', required: true, maxLength: 180 },
    { name: 'slug', type: 'slug', useAsSlug: 'title', required: true, index: true },
    { name: 'description', type: 'textarea', required: true, maxLength: 500 },
    { name: 'featuredImage', type: 'upload', relationTo: 'media' },
    {
      name: 'gallery',
      type: 'array',
      fields: [
        { name: 'image', type: 'upload', relationTo: 'media', required: true },
        { name: 'caption', type: 'text', maxLength: 180 },
      ],
    },
    {
      name: 'category',
      type: 'select',
      required: true,
      options: [
        { label: 'Botany', value: 'botany' },
        { label: 'Nutrition', value: 'nutrition' },
        { label: 'Research literacy', value: 'research' },
        { label: 'Traditional context', value: 'traditional-context' },
        { label: 'Product education', value: 'product-education' },
      ],
    },
    {
      name: 'tags',
      type: 'array',
      fields: [{ name: 'tag', type: 'text', required: true, maxLength: 48 }],
    },
    {
      name: 'publishedAt',
      type: 'date',
      admin: { position: 'sidebar', date: { pickerAppearance: 'dayAndTime' } },
    },
    { name: 'content', type: 'textarea', required: true, maxLength: 30000 },
    {
      name: 'references',
      type: 'array',
      fields: [
        { name: 'label', type: 'text', required: true, maxLength: 180 },
        { name: 'url', type: 'text', required: true, maxLength: 1000 },
      ],
    },
  ],
}
