import Image from 'next/image'
import Link from 'next/link'
import type { Article } from '@/payload-types'

function getImage(article: Article) {
  const image = article.featuredImage
  return typeof image === 'object' && image?.url
    ? { url: image.url, alt: image.alt || article.title }
    : null
}

export function ArticleCard({ article }: { article: Article }) {
  const image = getImage(article)
  const published = article.publishedAt || article.createdAt
  const date = published
    ? new Intl.DateTimeFormat('en-IN', { dateStyle: 'medium' }).format(new Date(published))
    : 'Article'
  const category = article.category.replaceAll('-', ' ')
  const primaryTag = article.tags?.[0]?.tag

  return (
    <article className="group flex flex-col overflow-hidden rounded-[2rem] border border-[#26351f]/10 bg-white shadow-[0_16px_55px_rgba(41,53,36,.07)] transition hover:-translate-y-1">
      <Link href={`/sea-buckthorn/articles/${article.slug}`} className="flex flex-1 flex-col">
        <div className="relative aspect-[16/10] overflow-hidden bg-[#eff0e7]">
          <Image
            src={image?.url || '/images/sea-buckthorn-berries-cluster.jpg'}
            alt={image?.alt || 'Fresh sea buckthorn berries and silvery-green leaves'}
            fill
            unoptimized={Boolean(image && image.url.endsWith('.svg'))}
            sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
        <div className="flex flex-1 flex-col p-7">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="rounded-full bg-[#eff0e7] px-3 py-1.5 font-semibold capitalize text-[#44513e]">
                {category}
              </span>
              {primaryTag && (
                <span className="rounded-full border border-[#26351f]/10 px-2.5 py-1 text-[11px] font-medium text-[#687063]">
                  #{primaryTag}
                </span>
              )}
            </div>
            <time dateTime={published} className="text-[#687063]">{date}</time>
          </div>
          <h3 className="mt-5 font-heading text-2xl font-semibold leading-tight text-[#26351f]">
            {article.title}
          </h3>
          <p className="mt-3 line-clamp-3 text-sm leading-6 text-[#687063]">{article.description}</p>
          <span className="mt-auto inline-flex w-fit items-center gap-1.5 pt-6 text-sm font-semibold text-[#d5681c] transition group-hover:text-[#26351f]">
            Read More <span aria-hidden="true">→</span>
          </span>
        </div>
      </Link>
    </article>
  )
}
