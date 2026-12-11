import Image from 'next/image'
import Link from 'next/link'
import { HomeAnimatedHero } from '@/components/HomeAnimatedHero'
import { getBusinessConfig } from '@/lib/business-config'

const pathways = [
  ['Products', 'Browse our category-wise catalogue built on verified product details.', '/products'],
  ['Sea Buckthorn', 'Explore the plant, nutrition facts, oils and peer-reviewed references.', '/sea-buckthorn'],
  ['B2B Partnerships', 'Start a conversation for retail stores, wellness centres and institutions.', '/b2b'],
  ['Student Opportunity', 'Explore communication and entrepreneurship learning pathways.', '/student-opportunity'],
] as const

export default async function HomePage() {
  const business = await getBusinessConfig()
  return (
    <>
      <section className="relative isolate min-h-[680px] overflow-hidden bg-[#17271b] px-5 text-white lg:px-10">
        <HomeAnimatedHero backgroundSrc={business.pageBackgrounds.home} />
        <div className="absolute inset-0 bg-gradient-to-r from-[#142217]/94 via-[#17271b]/74 to-[#17271b]/18" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#142217]/70 to-transparent" />
        <div className="relative mx-auto flex min-h-[680px] max-w-[1440px] flex-col justify-center py-20">
          <div className="max-w-3xl">
            <p className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#efaa5c]/30 bg-[#17271b]/65 px-4 py-1.5 text-xs font-semibold uppercase tracking-[.26em] text-[#efaa5c] backdrop-blur-sm">
              <span className="size-1.5 rounded-full bg-[#f39a45]" aria-hidden="true" />
              Sea Buckthorn Awareness · Tamil Nadu
            </p>
            <h1 className="text-balance font-heading text-5xl font-semibold leading-[1.0] tracking-[-.06em] sm:text-7xl lg:text-[84px]">
              Discover wellness.
              <span className="block text-[#f39a45]">Build opportunities.</span>
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-[#d5dfd0]">
              Explore verified Wellwith products, learn about the remarkable sea buckthorn plant
              and connect with an independent distributor serving Tamil Nadu.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                href="/products"
                className="rounded-full bg-[#e87722] px-7 py-4 text-sm font-semibold text-white shadow-[0_12px_30px_rgba(232,119,34,0.3)] transition hover:-translate-y-0.5 hover:bg-[#f28b35] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Explore Products →
              </Link>
              <Link
                href="/sea-buckthorn"
                className="rounded-full border border-white/30 bg-[#17271b]/55 px-7 py-4 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Sea Buckthorn Hub
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 py-20 lg:px-10 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.25em] text-[#d5681c]">Explore Wellwith TN</p>
            <h2 className="mt-4 font-heading text-4xl font-semibold tracking-[-.05em] text-[#26351f] md:text-5xl">
              Awareness before assumptions.
            </h2>
            <p className="mt-5 max-w-md text-base leading-7 text-[#687063]">
              Clear product information, grounded botanical science and transparent pathways for customers, businesses and students.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {pathways.map(([title, copy, href], index) => (
              <Link
                key={title}
                href={href}
                className={`group rounded-[2rem] p-7 transition hover:-translate-y-1 ${
                  index === 0
                    ? 'bg-[#e87722] text-white'
                    : 'border border-[#26351f]/10 bg-white text-[#26351f]'
                }`}
              >
                <span className="text-xs font-bold opacity-60">0{index + 1}</span>
                <h3 className="mt-10 font-heading text-2xl font-semibold tracking-[-.03em]">{title}</h3>
                <p className={`mt-3 text-sm leading-6 ${index === 0 ? 'text-white/90' : 'text-[#687063]'}`}>
                  {copy}
                </p>
                <span className="mt-6 block text-sm font-semibold">Explore →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#eff0e7] px-5 py-20 lg:px-10">
        <div className="mx-auto grid max-w-[1440px] items-center gap-12 lg:grid-cols-2">
          <div className="relative aspect-[4/3] w-full max-w-xl overflow-hidden rounded-[2.5rem] bg-[#273821] shadow-2xl">
            <Image
              src="/images/sea-buckthorn-berries-cluster.jpg"
              alt="Fresh clusters of ripe orange sea buckthorn berries and silvery-green leaves"
              fill
              sizes="(min-width: 1024px) 42vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#17271b]/55 via-transparent to-transparent" />
            <p className="absolute bottom-6 left-6 rounded-full bg-[#17271b]/80 px-4 py-2 text-xs font-medium text-[#fffdf8] backdrop-blur-sm">
              Hippophae rhamnoides · Berries, leaves &amp; oils
            </p>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-[.25em] text-[#d5681c]">Sea buckthorn</p>
            <h2 className="mt-4 font-heading text-4xl font-semibold tracking-[-.05em] text-[#26351f] md:text-5xl">
              One remarkable plant. Many layers to explore.
            </h2>
            <p className="mt-5 max-w-xl text-base leading-8 text-[#687063]">
              Learn about sea buckthorn’s nutritional composition, vitamins, antioxidants, seed vs. pulp oils, traditional uses and peer-reviewed scientific research.
            </p>
            <Link
              href="/sea-buckthorn"
              className="mt-7 inline-flex rounded-full bg-[#26351f] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#344a2b]"
            >
              Visit Knowledge Hub →
            </Link>
          </div>
        </div>
      </section>

      <section className="px-5 py-20 lg:px-10">
        <div className="mx-auto max-w-[1440px] rounded-[2.75rem] bg-[#e87722] px-7 py-14 text-white md:px-16 md:py-16">
          <div className="grid items-center gap-8 lg:grid-cols-[1fr_auto]">
            <div>
              <p className="text-xs font-bold uppercase tracking-[.25em] text-white/80">Let’s connect</p>
              <h2 className="mt-3 max-w-3xl font-heading text-3xl font-semibold tracking-[-.04em] md:text-5xl">
                Have a product, business or awareness enquiry?
              </h2>
            </div>
            <Link
              href="/contact"
              className="w-fit rounded-full bg-white px-7 py-4 text-sm font-semibold text-[#b75012] transition hover:bg-[#fff4e8]"
            >
              Contact Us →
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
