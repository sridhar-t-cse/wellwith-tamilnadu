'use client'

import { useMemo, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { isSafeExternalHttpsUrl } from '@/lib/external-url'

export type ProductCardData = {
  id: string
  name: string
  slug: string
  category: string
  description?: string | null
  ingredients?: string | null
  howToUse?: string | null
  benefits?: string | null
  price?: string | null
  priceVerified?: boolean | null
  officialProductUrl?: string | null
  packSize?: string | null
  approvedInformation?: string | null
  availability?: string | null
  image?: {
    url: string
    alt: string
    width: number
    height: number
  } | null
  featured?: boolean | null
}

const PRODUCTS_PER_PAGE = 8

export function ProductCatalogue({
  products,
  orderedCategories = [],
}: {
  products: ProductCardData[]
  orderedCategories?: string[]
}) {
  const [activeCategory, setActiveCategory] = useState('All')
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const gridTopRef = useRef<HTMLDivElement>(null)

  const categoryTabs = useMemo(() => {
    const counts = new Map<string, number>()
    for (const product of products) {
      counts.set(product.category, (counts.get(product.category) || 0) + 1)
    }

    const ordered = orderedCategories.filter((cat) => counts.has(cat))
    const remaining = Array.from(counts.keys()).filter((cat) => !ordered.includes(cat))
    const allCategories = [...ordered, ...remaining]

    return [
      { name: 'All', label: 'All Categories', count: products.length },
      ...allCategories.map((name) => ({
        name,
        label: name,
        count: counts.get(name) || 0,
      })),
    ]
  }, [products, orderedCategories])

  const filtered = useMemo(() => {
    const byCategory =
      activeCategory === 'All'
        ? products
        : products.filter((item) => item.category === activeCategory)

    const query = search.trim().toLowerCase()
    if (!query) return byCategory

    return byCategory.filter(
      (item) =>
        item.name.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.description?.toLowerCase().includes(query),
    )
  }, [products, activeCategory, search])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PRODUCTS_PER_PAGE))
  const safePage = Math.min(page, totalPages)
  const startIndex = (safePage - 1) * PRODUCTS_PER_PAGE
  const visible = filtered.slice(startIndex, startIndex + PRODUCTS_PER_PAGE)

  const changePage = (nextPage: number) => {
    const clamped = Math.max(1, Math.min(totalPages, nextPage))
    setPage(clamped)
    gridTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div ref={gridTopRef} className="scroll-mt-24">
      <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Product categories">
          {categoryTabs.map((tab) => {
            const isActive = activeCategory === tab.name
            return (
              <button
                key={tab.name}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setActiveCategory(tab.name)
                  setPage(1)
                }}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e87722] ${
                  isActive
                    ? 'bg-[#26351f] text-white shadow-sm'
                    : 'border border-[#26351f]/12 bg-white text-[#52604b] hover:border-[#e87722]'
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                    isActive ? 'bg-white/15 text-[#efaa5c]' : 'bg-[#eff0e7] text-[#44513e]'
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            )
          })}
        </div>

        <div className="relative w-full lg:max-w-xs">
          <label htmlFor="product-catalogue-search" className="sr-only">
            Search products
          </label>
          <input
            id="product-catalogue-search"
            type="search"
            value={search}
            onChange={(event) => {
              setSearch(event.target.value)
              setPage(1)
            }}
            placeholder="Search products..."
            className="form-field pr-10 text-sm"
          />
        </div>
      </div>

      {filtered.length > 0 && (
        <div className="mb-6 flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-[#687063]">
          <p>
            Showing {startIndex + 1}–{Math.min(startIndex + PRODUCTS_PER_PAGE, filtered.length)} of{' '}
            {filtered.length} {filtered.length === 1 ? 'product' : 'products'}
            {activeCategory !== 'All' ? ` in ${activeCategory}` : ''}
          </p>
          {totalPages > 1 && (
            <p>
              Page {safePage} of {totalPages}
            </p>
          )}
        </div>
      )}

      {visible.length ? (
        <>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {visible.map((product) => (
              <article
                key={product.id}
                className="flex min-h-48 flex-col overflow-hidden rounded-[1.75rem] border border-[#2d3b28]/10 bg-white shadow-[0_14px_40px_rgba(41,53,36,.06)]"
              >
                <div className="relative flex aspect-square items-center justify-center overflow-hidden border-b border-[#2d3b28]/8 bg-white">
                  {product.image ? (
                    <Link
                      href={`/products/${product.slug}`}
                      className="flex h-full w-full items-center justify-center p-1"
                      aria-label={`View ${product.name} product information`}
                    >
                      <Image
                        src={product.image.url}
                        alt={product.image.alt}
                        width={product.image.width}
                        height={product.image.height}
                        sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                        className="h-full w-full object-contain object-center"
                      />
                    </Link>
                  ) : (
                    <span className="text-xs font-medium text-[#7b8376]">Product image pending</span>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-[11px] font-semibold uppercase tracking-[.16em] text-[#d5681c]">
                    {product.category}
                  </p>
                  <h2 className="font-heading text-lg font-semibold leading-snug tracking-[-.02em] text-[#26351f]">
                    <Link href={`/products/${product.slug}`} className="hover:text-[#d5681c]">
                      {product.name}
                    </Link>
                  </h2>
                  {product.description?.trim() && (
                    <p className="mt-2.5 line-clamp-2 text-sm leading-6 text-[#687063]">
                      {product.description}
                    </p>
                  )}
                  <p className="mt-3 text-sm font-semibold text-[#44513e]">
                    {product.priceVerified && product.price?.trim()
                      ? product.price
                      : 'Contact for current pricing'}
                  </p>
                  <div className="mt-auto flex flex-col gap-2 pt-5">
                    {isSafeExternalHttpsUrl(product.officialProductUrl) ? (
                      <a
                        href={product.officialProductUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 w-full items-center justify-center rounded-full bg-[#26351f] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#344a2b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e87722]"
                      >
                        View Official Product Details
                        <span className="ml-1.5" aria-hidden="true">↗</span>
                      </a>
                    ) : (
                      <p className="text-center text-xs text-[#687063]">
                        Official product page not provided yet.
                      </p>
                    )}
                    <Link
                      href={`/contact?type=product&product=${encodeURIComponent(product.name)}`}
                      className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#e87722] px-4 text-sm font-semibold text-white shadow-[0_6px_18px_rgba(232,119,34,.2)] transition-colors hover:bg-[#d5681c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#26351f]"
                    >
                      Enquire Product
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {totalPages > 1 && (
            <nav
              aria-label="Product catalogue pagination"
              className="mt-12 flex flex-wrap items-center justify-center gap-2"
            >
              <button
                type="button"
                onClick={() => changePage(safePage - 1)}
                disabled={safePage === 1}
                className="rounded-full border border-[#26351f]/15 bg-white px-4 py-2 text-sm font-semibold text-[#26351f] transition hover:border-[#e87722] disabled:cursor-not-allowed disabled:opacity-40"
              >
                Previous
              </button>

              {Array.from({ length: totalPages }, (_, index) => index + 1).map((pageNumber) => {
                const isCurrent = pageNumber === safePage
                return (
                  <button
                    key={pageNumber}
                    type="button"
                    onClick={() => changePage(pageNumber)}
                    aria-current={isCurrent ? 'page' : undefined}
                    className={`grid size-10 place-items-center rounded-full text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e87722] ${
                      isCurrent
                        ? 'bg-[#e87722] text-white shadow-sm'
                        : 'border border-[#26351f]/15 bg-white text-[#26351f] hover:border-[#e87722]'
                    }`}
                  >
                    {pageNumber}
                  </button>
                )
              })}

              <button
                type="button"
                onClick={() => changePage(safePage + 1)}
                disabled={safePage === totalPages}
                className="rounded-full border border-[#26351f]/15 bg-white px-4 py-2 text-sm font-semibold text-[#26351f] transition hover:border-[#e87722] disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next
              </button>
            </nav>
          )}
        </>
      ) : (
        <div className="rounded-3xl border border-dashed border-[#26351f]/20 bg-white p-12 text-center">
          <h2 className="font-heading text-2xl font-semibold text-[#26351f]">
            {products.length ? 'No matching products found.' : 'Official catalogue content is being prepared.'}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-[#687063]">
            {products.length
              ? 'Try clearing your search term or switching to another category.'
              : 'Products will appear here after verified information has been added and published by the administrator.'}
          </p>
        </div>
      )}
    </div>
  )
}
