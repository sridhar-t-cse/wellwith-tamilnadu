import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArticleCard } from '@/components/ArticleCard'
import { getPublishedArticle, getPublishedArticles } from '@/lib/articles'
import type { Article, Media } from '@/payload-types'

export async function generateStaticParams() {
  const articles = await getPublishedArticles()
  return articles.map((article) => ({ slug: article.slug }))
}

function getMedia(value: number | string | Media | null | undefined) {
  if (typeof value !== 'object' || value === null || !value.url) return null
  return {
    id: value.id,
    url: value.url,
    alt: value.alt,
    mimeType: value.mimeType,
  }
}

function isExternalHttpUrl(value: string) {
  try {
    const url = new URL(value)
    return url.protocol === 'https:' || url.protocol === 'http:'
  } catch {
    return false
  }
}

function formatDate(value: string | null | undefined) {
  return value
    ? new Intl.DateTimeFormat('en-IN', { dateStyle: 'long' }).format(new Date(value))
    : 'Publication date not provided'
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const [article, articles] = await Promise.all([
    getPublishedArticle(slug),
    getPublishedArticles(),
  ])
  if (!article) notFound()

  const featuredImage = getMedia(article.featuredImage)
  const gallery = (article.gallery || []).flatMap((item) => {
    const image = getMedia(item.image)
    return image ? [{ image, caption: item.caption }] : []
  })
  const sameCategory = articles.filter(
    (item) => item.slug !== article.slug && item.category === article.category,
  )
  const otherArticles = articles.filter(
    (item) => item.slug !== article.slug && item.category !== article.category,
  )
  const related = [...sameCategory, ...otherArticles].slice(0, 3)
  const references = (article.references || []).filter((reference) => isExternalHttpUrl(reference.url))
  const paragraphs = article.content.split(/\n{2,}/).map((text) => text.trim()).filter(Boolean)

  return (
    <article>
      <header className="relative isolate overflow-hidden bg-[#1e2c1a] px-5 py-16 text-white lg:px-10 lg:py-24">
        <Image
          src="/images/sea-buckthorn-shrub.jpg"
          alt="Sea buckthorn shrub foliage background"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#17271b]/95 via-[#1e2c1a]/88 to-[#1e2c1a]/70" />
        <div className="relative mx-auto max-w-[1000px]">
          <Link href="/sea-buckthorn" className="text-sm font-semibold text-[#efaa5c] hover:text-white">← Sea buckthorn knowledge hub</Link>
          <div className="mt-8 flex flex-wrap items-center gap-3 text-xs">
            <span className="rounded-full bg-white/10 px-3 py-1.5 capitalize">{article.category.replaceAll('-', ' ')}</span>
            <time dateTime={article.publishedAt || article.createdAt}>{formatDate(article.publishedAt || article.createdAt)}</time>
          </div>
          <h1 className="mt-5 font-heading text-4xl font-semibold leading-tight tracking-[-.05em] md:text-6xl">{article.title}</h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-[#d3dccd]">{article.description}</p>
        </div>
      </header>

      <div className="mx-auto max-w-[1100px] px-5 py-12 lg:px-10">
        <div className="relative aspect-[16/8] overflow-hidden rounded-[2rem] bg-[#eff0e7]">
          <Image
            src={featuredImage?.url || '/images/sea-buckthorn-berries-cluster.jpg'}
            alt={featuredImage?.alt || 'Fresh sea buckthorn berries and silvery-green leaves'}
            fill
            priority
            unoptimized={Boolean(featuredImage && featuredImage.mimeType === 'image/svg+xml')}
            sizes="(min-width: 1100px) 1020px, 100vw"
            className="object-cover"
          />
        </div>
        <div className="mx-auto mt-12 max-w-[760px]">
          <div className="space-y-6 text-base leading-8 text-[#485243]">
            {paragraphs.map((paragraph, index) => <p key={`${index}-${paragraph.slice(0, 24)}`}>{paragraph}</p>)}
          </div>
          {gallery.length > 0 && (
            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              {gallery.map(({ image, caption }, index) => (
                <figure key={image.id} className="overflow-hidden rounded-2xl bg-[#eff0e7]">
                  <div className="relative aspect-[4/3]">
                    <Image src={image.url || ''} alt={image.alt || caption || article.title} fill
                      unoptimized={image.mimeType === 'image/svg+xml'} sizes="(min-width: 640px) 50vw, 100vw" className="object-cover" />
                  </div>
                  {caption && <figcaption className="px-4 py-3 text-xs leading-5 text-[#687063]">{caption}</figcaption>}
                </figure>
              ))}
            </div>
          )}
          {references.length > 0 && (
            <section className="mt-12 border-t border-[#26351f]/10 pt-8">
              <h2 className="font-heading text-2xl font-semibold text-[#26351f]">References</h2>
              <ul className="mt-4 grid gap-3 text-sm leading-6">
                {references.map((reference) => (
                  <li key={`${reference.label}-${reference.url}`}>
                    <a href={reference.url} target="_blank" rel="noopener noreferrer" className="text-[#b75012] underline decoration-[#e87722]/40 underline-offset-4">
                      {reference.label} ↗
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}
          {article.tags && article.tags.length > 0 && (
            <div className="mt-8 flex flex-wrap gap-2">
              {article.tags.map((tag, index) => <span key={tag.id || `${tag.tag}-${index}`} className="rounded-full bg-[#eff0e7] px-3 py-1.5 text-xs text-[#52604b]">{tag.tag}</span>)}
            </div>
          )}
        </div>
      </div>

      {related.length > 0 && (
        <section className="bg-[#eff0e7] px-5 py-16 lg:px-10">
          <div className="mx-auto max-w-[1440px]">
            <h2 className="font-heading text-3xl font-semibold text-[#26351f]">Related articles</h2>
            <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {related.map((item) => <ArticleCard key={item.id} article={item} />)}
            </div>
          </div>
        </section>
      )}
    </article>
  )
}
