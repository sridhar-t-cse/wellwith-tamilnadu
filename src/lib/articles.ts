import { unstable_cache } from 'next/cache'
import type { Article } from '@/payload-types'

const getCmsPublishedArticles = unstable_cache(
  async () => {
    const { getPayloadClient } = await import('@/lib/payload')
    const payload = await getPayloadClient()
    const result = await payload.find({
      collection: 'articles',
      overrideAccess: false,
      depth: 1,
      limit: 100,
      sort: '-publishedAt',
      where: { _status: { equals: 'published' } },
    })
    return result.docs
  },
  ['published-articles-v1'],
  { tags: ['articles'] },
)

const getCmsPublishedArticle = (slug: string) =>
  unstable_cache(
    async () => {
      const { getPayloadClient } = await import('@/lib/payload')
      const payload = await getPayloadClient()
      const result = await payload.find({
        collection: 'articles',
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
      return result.docs[0] ?? null
    },
    ['published-article', slug],
    { tags: ['articles', `article-${slug}`] },
  )()

export async function getPublishedArticles(): Promise<Article[]> {
  if (process.env.LOCAL_PREVIEW === 'true') return []
  return getCmsPublishedArticles()
}

export async function getPublishedArticle(slug: string): Promise<Article | null> {
  if (process.env.LOCAL_PREVIEW === 'true') return null
  return getCmsPublishedArticle(slug)
}
