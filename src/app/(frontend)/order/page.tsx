import { PageHero } from '@/components/PageHero'
import { OrderRequestForm } from '@/components/OrderRequestForm'
import { getPublishedProducts } from '@/lib/catalogue'
import { getBusinessConfig } from '@/lib/business-config'

export default async function OrderPage({
  searchParams,
}: {
  searchParams: Promise<{ product?: string }>
}) {
  const [params, products, business] = await Promise.all([
    searchParams,
    getPublishedProducts(),
    getBusinessConfig(),
  ])
  const options = products.map((product) => ({
    name: product.name,
    slug: product.slug || String(product.id),
  }))
  const matchedProduct = options.find((item) => item.name === params.product)?.name

  return (
    <>
      <PageHero
        eyebrow="Assisted ordering"
        title="Request product ordering assistance."
        description="Choose products and submit a request. We review availability and pricing and contact you before any official processing."
        imageSrc={business.pageBackgrounds.products}
        imageAlt="Wellwith Tamil Nadu product ordering backdrop"
      />
      <section className="mx-auto max-w-[960px] px-5 py-20 lg:px-10">
        <div className="mb-8 rounded-3xl border border-[#e87722]/20 bg-[#fff4e8] p-5 text-sm leading-6 text-[#75502f]">
          This is not an online store or confirmed purchase. Payment, order confirmation, invoices and delivery are handled only through authorized Wellwith channels.
        </div>
        <OrderRequestForm products={options} initialProduct={matchedProduct} />
      </section>
    </>
  )
}
