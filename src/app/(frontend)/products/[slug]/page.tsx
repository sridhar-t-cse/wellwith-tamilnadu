import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { getPublishedProduct, getPublishedProducts } from '@/lib/catalogue'
import { isSafeExternalHttpsUrl } from '@/lib/external-url'

export async function generateStaticParams() {
  const products = await getPublishedProducts()
  return products
    .filter((product): product is typeof product & { slug: string } => Boolean(product.slug))
    .map((product) => ({ slug: product.slug }))
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const product = await getPublishedProduct(slug)
  if (!product) notFound()

  const category =
    typeof product.category === 'object' && product.category
      ? product.category.name
      : 'Wellwith product'
  const detailSections = [
    { label: 'Ingredients / What it contains', value: product.ingredients },
    { label: 'How to Use', value: product.howToUse },
    { label: 'Benefits', value: product.benefits },
    { label: 'Pack Size', value: product.packSize },
    { label: 'Approved Information', value: product.approvedInformation },
    { label: 'Availability', value: product.availability },
  ]

  return (
    <article className="mx-auto max-w-3xl px-5 py-16 lg:py-24">
      <Link href="/products" className="text-sm font-semibold text-[#d5681c] hover:text-[#26351f]">
        ← Back to products
      </Link>
      <div className="mt-8 rounded-[2rem] border border-[#26351f]/10 bg-white p-7 shadow-[0_14px_40px_rgba(41,53,36,.06)] sm:p-10">
        {typeof product.image === 'object' && product.image?.url && (
          <div className="relative mb-7 aspect-[4/3] overflow-hidden rounded-2xl bg-[#f6f6ef]">
            <Image
              src={product.image.url}
              alt={product.image.alt}
              fill
              priority
              sizes="(min-width: 768px) 672px, 100vw"
              className="object-contain p-5"
            />
          </div>
        )}
        <p className="text-xs font-bold uppercase tracking-[.2em] text-[#d5681c]">{category}</p>
        <h1 className="font-heading text-3xl font-semibold tracking-[-.04em] text-[#26351f] sm:text-4xl">
          {product.name}
        </h1>
        {product.description?.trim() && (
          <p className="mt-4 whitespace-pre-line text-sm leading-7 text-[#596454]">
            {product.description}
          </p>
        )}
        <p className="mt-4 text-base font-semibold text-[#44513e]">
          {product.priceVerified && product.price?.trim()
            ? product.price
            : 'Contact for current pricing'}
        </p>
        <div className="mt-8">
          {isSafeExternalHttpsUrl(product.officialProductUrl) ? (
            <a
              href={product.officialProductUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#26351f] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#344a2b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e87722]"
            >
              View Official Product Details <span className="ml-1.5" aria-hidden="true">↗</span>
            </a>
          ) : (
            <p className="text-sm text-[#687063]">Official product page not provided yet.</p>
          )}
        </div>
        <Link
          href={`/contact?type=product&product=${encodeURIComponent(product.name)}`}
          className="mt-3 inline-flex min-h-11 items-center justify-center rounded-full bg-[#e87722] px-5 text-sm font-semibold text-white shadow-[0_6px_18px_rgba(232,119,34,.2)] transition-colors hover:bg-[#d5681c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#26351f]"
        >
          Enquire Product
        </Link>
      </div>
      {detailSections.some(({ value }) => value?.trim()) && (
        <section className="mt-6 grid gap-4">
          {detailSections.map(({ label, value }) =>
            value?.trim() ? (
              <details
                key={label}
                className="group rounded-3xl border border-[#26351f]/10 bg-white"
              >
                <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 rounded-3xl px-6 py-4 font-heading text-lg font-semibold text-[#26351f] transition-colors hover:bg-[#f6f6ef] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e87722] sm:px-8 [&::-webkit-details-marker]:hidden">
                  <span>{label}</span>
                  <span
                    aria-hidden="true"
                    className="grid size-8 shrink-0 place-items-center rounded-full bg-[#eff0e7] text-lg leading-none text-[#26351f] transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <div className="px-6 pb-6 sm:px-8">
                  <p className="break-words whitespace-pre-line text-sm leading-7 text-[#596454]">
                    {value}
                  </p>
                </div>
              </details>
            ) : null,
          )}
        </section>
      )}
    </article>
  )
}
