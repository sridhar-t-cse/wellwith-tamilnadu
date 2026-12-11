import type { Access, CollectionConfig } from 'payload'
import { revalidatePath, revalidateTag } from 'next/cache'
import { isAdmin } from '@/access/isAdmin'
import { isSafeExternalHttpsUrl } from '@/lib/external-url'

const publishedOrAdmin: Access = ({ req }) => {
  if (req.user?.collection === 'admins') return true
  return { _status: { equals: 'published' } }
}

export const Products: CollectionConfig = {
  slug: 'products',
  admin: {
    group: 'Catalogue',
    useAsTitle: 'name',
    defaultColumns: ['name', 'category', '_status', 'updatedAt'],
  },
  access: {
    create: isAdmin,
    delete: isAdmin,
    read: publishedOrAdmin,
    update: isAdmin,
  },
  hooks: {
    afterChange: [
      ({ doc, previousDoc }) => {
        revalidateTag('products', { expire: 0 })
        if (previousDoc?.slug) revalidateTag(`product-${previousDoc.slug}`, { expire: 0 })
        if (doc.slug) revalidateTag(`product-${doc.slug}`, { expire: 0 })
        revalidatePath('/products')
        revalidatePath('/products/[slug]', 'page')
        revalidatePath('/contact')
        revalidatePath('/order')
        revalidatePath('/about')
        return doc
      },
    ],
    afterDelete: [
      ({ doc }) => {
        revalidateTag('products', { expire: 0 })
        if (doc.slug) revalidateTag(`product-${doc.slug}`, { expire: 0 })
        revalidatePath('/products')
        revalidatePath('/products/[slug]', 'page')
        revalidatePath('/contact')
        revalidatePath('/order')
        revalidatePath('/about')
        return doc
      },
    ],
  },
  orderable: true,
  versions: { drafts: true },
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'slug', type: 'slug', useAsSlug: 'name' },
    {
      name: 'category',
      type: 'relationship',
      relationTo: 'product-categories',
      required: true,
      admin: { position: 'sidebar' },
    },
    { name: 'image', type: 'upload', relationTo: 'media' },
    {
      name: 'description',
      label: 'Product Description',
      type: 'textarea',
      admin: {
        description: 'Describe the product using company-approved information.',
      },
    },
    {
      name: 'howToUse',
      label: 'How to Use',
      type: 'textarea',
      admin: {
        description: 'Enter verified usage instructions from company-authorized product documentation.',
      },
    },
    {
      name: 'benefits',
      label: 'Benefits',
      type: 'textarea',
      admin: {
        description: 'Enter verified product benefits only. Do not add unsupported medical or cure claims.',
      },
    },
    {
      name: 'price',
      label: 'Pricing',
      type: 'text',
      admin: { description: 'Only enter company-authorized pricing.' },
    },
    {
      name: 'priceVerified',
      label: 'Price verified and company-authorized',
      type: 'checkbox',
      defaultValue: false,
      admin: {
        description:
          'Only enable this after verifying the price against current company-authorized information.',
      },
    },
    {
      name: 'officialProductUrl',
      label: 'Official Product Details URL',
      type: 'text',
      validate: (value: unknown) =>
        !value ||
        isSafeExternalHttpsUrl(value) ||
        'Enter a public external HTTPS URL without embedded credentials.',
      admin: {
        description:
          'Enter this product’s actual Wellwith product page. Leave blank until its official URL is confirmed.',
      },
    },
    { name: 'featured', type: 'checkbox', defaultValue: false, admin: { position: 'sidebar' } },
    {
      name: 'ingredients',
      label: 'Ingredients / What it contains',
      type: 'textarea',
      admin: {
        description: 'Enter ingredients only from the product packaging or approved documentation.',
      },
    },
    { name: 'packSize', label: 'Pack Size', type: 'text' },
    {
      name: 'approvedInformation',
      label: 'Approved Information',
      type: 'textarea',
    },
    { name: 'availability', label: 'Availability', type: 'text' },
    { name: 'officialOrderUrl', type: 'text', admin: { hidden: true } },
  ],
}
