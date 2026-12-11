import type { CollectionConfig } from 'payload'
import { revalidatePath, revalidateTag } from 'next/cache'
import { createFolderField, createTagField } from 'payload'
import { isAdmin } from '@/access/isAdmin'

export const Media: CollectionConfig = {
  slug: 'media',
  admin: {
    group: 'Media',
    useAsTitle: 'alt',
  },
  access: {
    create: isAdmin,
    delete: isAdmin,
    read: () => true,
    update: isAdmin,
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      required: true,
    },
    createFolderField({ relationTo: 'folders' }),
    createTagField({ relationTo: 'tags' }),
  ],
  hooks: {
    afterChange: [
      ({ doc }) => {
        revalidateTag('products', { expire: 0 })
        revalidateTag('articles', { expire: 0 })
        revalidateTag('site-settings', { expire: 0 })
        revalidatePath('/', 'layout')
        return doc
      },
    ],
    afterDelete: [
      ({ doc }) => {
        revalidateTag('products', { expire: 0 })
        revalidateTag('articles', { expire: 0 })
        revalidateTag('site-settings', { expire: 0 })
        revalidatePath('/', 'layout')
        return doc
      },
    ],
  },
  upload: {
    mimeTypes: ['image/*', 'application/pdf'],
    modifyResponseHeaders: ({ headers }) => {
      headers.set('Cache-Control', 'public, max-age=3600, s-maxage=3600')
      return headers
    },
  },
}
