import { unstable_cache } from 'next/cache'
import type { Product, ProductCategory } from '@/payload-types'

// Local sample categories for preview fallback only
const beverages: ProductCategory = {
  id: 1,
  name: 'Beverages',
  slug: 'beverages',
  createdAt: '2026-01-01T00:00:00.000Z',
  updatedAt: '2026-01-01T00:00:00.000Z',
}

const oils: ProductCategory = {
  id: 2,
  name: 'Oils',
  slug: 'oils',
  createdAt: '2026-01-01T00:00:00.000Z',
  updatedAt: '2026-01-01T00:00:00.000Z',
}

const personalCare: ProductCategory = {
  id: 3,
  name: 'Personal Care',
  slug: 'personal-care',
  createdAt: '2026-01-01T00:00:00.000Z',
  updatedAt: '2026-01-01T00:00:00.000Z',
}

const sampleProducts: Product[] = [
  {
    id: 1,
    name: 'Sea Buckthorn Beverage',
    slug: 'sea-buckthorn-beverage',
    category: beverages,
    description:
      'Sample catalogue entry for the Sea Buckthorn Beverage. Official product information will be added after verification.',
    howToUse: null,
    benefits: null,
    price: null,
    image: null,
    featured: true,
    _status: 'published',
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-01-01T00:00:00.000Z',
  },
  {
    id: 2,
    name: 'Sea Buckthorn Oil',
    slug: 'sea-buckthorn-oil',
    category: oils,
    description:
      'Sample catalogue entry for Sea Buckthorn Oil. Official product information will be added after verification.',
    howToUse: null,
    benefits: null,
    price: null,
    image: null,
    featured: true,
    _status: 'published',
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-01-01T00:00:00.000Z',
  },
  {
    id: 3,
    name: 'Personal Care Product',
    slug: 'personal-care-product',
    category: personalCare,
    description:
      'Sample catalogue entry for a Wellwith personal care product. Official product information will be added after verification.',
    howToUse: null,
    benefits: null,
    price: null,
    image: null,
    featured: false,
    _status: 'published',
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-01-01T00:00:00.000Z',
  },
]

const getCmsPublishedProducts = unstable_cache(
  async () => {
    const { getPayloadClient } = await import('@/lib/payload')
    const payload = await getPayloadClient()

    const result = await payload.find({
      collection: 'products',
      overrideAccess: false,
      depth: 1,
      limit: 500,
      sort: '_order',
      where: {
        _status: { equals: 'published' },
      },
    })

    return result.docs
  },
  ['published-products-v3'],
  { tags: ['products'] },
)

const getCmsPublishedCategories = unstable_cache(
  async () => {
    const { getPayloadClient } = await import('@/lib/payload')
    const payload = await getPayloadClient()

    const result = await payload.find({
      collection: 'product-categories',
      overrideAccess: false,
      depth: 0,
      limit: 100,
      sort: '_order',
    })

    return result.docs
  },
  ['published-categories-v1'],
  { tags: ['products'] },
)

const getCmsPublishedProduct = (slug: string) =>
  unstable_cache(
    async () => {
      const { getPayloadClient } = await import('@/lib/payload')
      const payload = await getPayloadClient()

      const result = await payload.find({
        collection: 'products',
        overrideAccess: false,
        depth: 1,
        limit: 1,
        where: {
          and: [
            { slug: { equals: slug } },
            { _status: { equals: 'published' } },
          ],
        },
      })

      if (result.docs[0]) return result.docs[0]

      if (/^\d+$/.test(slug)) {
        const byId = await payload.find({
          collection: 'products',
          overrideAccess: false,
          depth: 1,
          limit: 1,
          where: {
            and: [
              { id: { equals: Number(slug) } },
              { _status: { equals: 'published' } },
            ],
          },
        })
        return byId.docs[0] ?? null
      }

      return null
    },
    ['published-product', slug],
    { tags: ['products', `product-${slug}`] },
  )()

export async function getPublishedProducts(): Promise<Product[]> {
  if (process.env.LOCAL_PREVIEW === 'true') {
    return sampleProducts
  }

  return getCmsPublishedProducts()
}

export async function getPublishedCategories(): Promise<ProductCategory[]> {
  if (process.env.LOCAL_PREVIEW === 'true') {
    return [beverages, oils, personalCare]
  }

  return getCmsPublishedCategories()
}

export async function getPublishedProduct(
  slug: string,
): Promise<Product | null> {
  if (process.env.LOCAL_PREVIEW === 'true') {
    return sampleProducts.find((product) => product.slug === slug) ?? null
  }

  return getCmsPublishedProduct(slug)
}
