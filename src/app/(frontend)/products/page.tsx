import { PageHero } from '@/components/PageHero'
import { ProductCatalogue, type ProductCardData } from '@/components/ProductCatalogue'
import { getPublishedCategories, getPublishedProducts } from '@/lib/catalogue'
import { getBusinessConfig } from '@/lib/business-config'

export const revalidate = 60

export default async function ProductsPage() {
  const [products, categories, business] = await Promise.all([
    getPublishedProducts(),
    getPublishedCategories(),
    getBusinessConfig(),
  ])

  const categoryNameById = new Map(categories.map((cat) => [cat.id, cat.name]))

  const cards: ProductCardData[] = products.map((product) => ({
    id: String(product.id),
    name: product.name,
    slug: product.slug || String(product.id),
    category:
      typeof product.category === 'object' && product.category
        ? product.category.name
        : categoryNameById.get(Number(product.category)) || 'Uncategorized',
    description: product.description,
    ingredients: product.ingredients,
    howToUse: product.howToUse,
    benefits: product.benefits,
    price: product.price,
    priceVerified: product.priceVerified,
    officialProductUrl: product.officialProductUrl,
    packSize: product.packSize,
    approvedInformation: product.approvedInformation,
    availability: product.availability,
    featured: product.featured,
    image:
      typeof product.image === 'object' && product.image?.url
        ? {
            url: product.image.url,
            alt: product.image.alt,
            width: product.image.width ?? 1200,
            height: product.image.height ?? 900,
          }
        : null,
  }))

  return (
    <>
      <PageHero
        eyebrow="Product catalogue"
        title="Discover Wellwith products."
        description="Browse products organized by category using verified product details."
        imageSrc={business.pageBackgrounds.products}
        imageAlt="Wellwith Tamil Nadu product catalogue botanical backdrop"
      />
      <section className="mx-auto max-w-[1440px] px-5 py-14 lg:px-10 lg:py-20">
        <div className="mb-8 flex justify-end">
          <a
            href={business.customerReferralUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#e87722] px-5 text-sm font-semibold text-white shadow-[0_6px_20px_rgba(232,119,34,.18)] transition-colors hover:bg-[#d5681c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#26351f]"
          >
            Register as a Customer <span className="ml-1.5" aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-[#26351f]/10 bg-[#eff0e7] p-6">
          <div>
            <h2 className="font-heading text-lg font-semibold text-[#26351f]">
              Official Product Catalogue
            </h2>
            <p className="mt-1 text-sm text-[#596454]">
              {business.cataloguePdfUrl
                ? 'Download the official product catalogue PDF for complete product reference.'
                : 'The official product catalogue PDF has not been uploaded yet. Please check back soon or contact us for product details.'}
            </p>
          </div>
          {business.cataloguePdfUrl && (
            <a
              href={business.cataloguePdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              download
              className="inline-flex min-h-12 items-center gap-2.5 rounded-full bg-[#26351f] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#344a2b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e87722]"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 shrink-0 fill-none stroke-current stroke-2">
                <path d="M12 3v12m0 0 4-4m-4 4-4-4M5 17v3h14v-3" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Download Product Catalogue
            </a>
          )}
        </div>

        <ProductCatalogue
          products={cards}
          orderedCategories={categories.map((cat) => cat.name)}
        />
      </section>
    </>
  )
}
