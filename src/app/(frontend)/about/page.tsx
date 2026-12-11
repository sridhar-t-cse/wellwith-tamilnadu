import Image from 'next/image'
import Link from 'next/link'
import { PageHero } from '@/components/PageHero'
import { getBusinessConfig } from '@/lib/business-config'
import { getPublishedCategories } from '@/lib/catalogue'

export default async function AboutPage() {
  const [categories, business] = await Promise.all([
    getPublishedCategories(),
    getBusinessConfig(),
  ])

  return (
    <>
      <PageHero
        eyebrow="About Wellwith Tamil Nadu"
        title="Wellwith awareness, local support, independent."
        description="Learn about Wellwith’s sea buckthorn and wellness focus and how an independent distributor in Tamil Nadu supports customer enquiries."
        imageSrc={business.pageBackgrounds.about}
        imageAlt="Natural wellness consultation visual with sea buckthorn oil and olive leaves"
      />

      <section className="mx-auto max-w-[1440px] px-5 py-16 lg:px-10 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_.95fr]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.25em] text-[#d5681c]">About Wellwith</p>
            <h2 className="mt-4 font-heading text-3xl font-semibold tracking-[-.04em] text-[#26351f] md:text-5xl">
              Wellness awareness, product education and connected opportunities.
            </h2>
            <div className="mt-6 space-y-4 text-base leading-8 text-[#687063]">
              <p>
                Wellwith is the brand associated with the wellness products and customer-purchasing channels referenced on this website. Its ecosystem brings together product discovery, sea buckthorn awareness, customer education and entrepreneurship opportunities.
              </p>
              <p>
                Product listings on this site focus on verified information across published categories so visitors can explore products clearly before reaching out or continuing on the official Wellwith portal.
              </p>
            </div>
            {categories.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-2">
                {categories.map((category) => (
                  <span key={category.id} className="rounded-full bg-[#eff0e7] px-4 py-2 text-sm font-medium text-[#44513e]">
                    {category.name}
                  </span>
                ))}
              </div>
            )}
            <div className="mt-8">
              <Link
                href="/products"
                className="inline-flex rounded-full bg-[#26351f] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#344a2b]"
              >
                Explore Products →
              </Link>
            </div>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden rounded-[2.5rem] bg-[#26351f] shadow-xl">
            <Image
              src="/images/sea-buckthorn-berries-cluster.jpg"
              alt="Fresh orange sea buckthorn berries and green leaves"
              fill
              sizes="(min-width: 1024px) 44vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#17271b]/75 via-transparent to-transparent" />
            <p className="absolute bottom-6 left-6 right-6 font-heading text-xl font-semibold text-white">
              Product knowledge, shared with clarity and care.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#eff0e7] px-5 py-16 lg:px-10 lg:py-24">
        <div className="mx-auto grid max-w-[1440px] gap-12 lg:grid-cols-[.75fr_1.25fr]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.25em] text-[#d5681c]">Local distributor</p>
            <h2 className="mt-4 font-heading text-3xl font-semibold tracking-[-.04em] text-[#26351f] md:text-5xl">
              Your local point of contact in Tamil Nadu.
            </h2>
          </div>
          <article className="rounded-[2rem] border border-[#26351f]/10 bg-white p-7 shadow-[0_18px_50px_rgba(38,53,31,0.06)] md:p-10">
            <div className="flex flex-wrap items-center gap-4">
              <div
                aria-hidden="true"
                className="grid size-14 shrink-0 place-items-center rounded-2xl bg-[#26351f] font-heading text-xl font-semibold text-[#efaa5c]"
              >
                S
              </div>
              <div>
                <h3 className="font-heading text-3xl font-semibold text-[#26351f]">Sridhar</h3>
                <p className="mt-1 text-xs font-bold uppercase tracking-[.18em] text-[#d5681c]">
                  Independent Wellwith Distributor – Tamil Nadu
                </p>
              </div>
            </div>
            <div className="mt-6 space-y-4 text-sm leading-7 text-[#687063]">
              <p>
                As an independent distributor serving Tamil Nadu, I introduce Wellwith products to interested customers, help people understand available product details and respond to product enquiries.
              </p>
              <p>
                I also support interested customers through authorized purchasing channels, build B2B connections with interested retailers and organizations and share student entrepreneurship opportunities.
              </p>
              <p className="rounded-2xl bg-[#fffdf8] p-4 text-xs leading-6 text-[#596454] ring-1 ring-[#26351f]/10">
                {business.disclosure} Official registration, payment, invoices, order confirmation and delivery remain with authorized Wellwith channels.
              </p>
            </div>
            <div className="mt-7">
              <Link
                href="/contact"
                className="inline-flex rounded-full bg-[#e87722] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#d5681c]"
              >
                Contact Sridhar →
              </Link>
            </div>
          </article>
        </div>
      </section>
    </>
  )
}
