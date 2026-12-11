import type { CollectionConfig } from 'payload'
import { revalidatePath, revalidateTag } from 'next/cache'
import { isAdmin } from '@/access/isAdmin'

export const ProductCategories: CollectionConfig = {
  slug: 'product-categories',
  admin: {
    group: 'Catalogue',
    useAsTitle: 'name',
  },
  access: {
    create: isAdmin,
    delete: isAdmin,
    read: () => true,
    update: isAdmin,
  },
  orderable: true,
  hooks: {
    afterChange: [
      ({ doc }) => {
        revalidateTag('products', { expire: 0 })
        revalidatePath('/products')
        revalidatePath('/about')
        revalidatePath('/contact')
        return doc
      },
    ],
    afterDelete: [
      ({ doc }) => {
        revalidateTag('products', { expire: 0 })
        revalidatePath('/products')
        revalidatePath('/about')
        revalidatePath('/contact')
        return doc
      },
    ],
  },
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'slug', type: 'slug', useAsSlug: 'name' },
  ],
}
