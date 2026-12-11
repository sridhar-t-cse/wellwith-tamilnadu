import Link from 'next/link'
import { BrandMark } from './BrandMark'
import { getBusinessConfig } from '@/lib/business-config'

const links = [
  ['Home', '/'],
  ['About', '/about'],
  ['Products', '/products'],
  ['Sea Buckthorn', '/sea-buckthorn'],
  ['B2B', '/b2b'],
  ['Student Opportunity', '/student-opportunity'],
  ['Contact', '/contact'],
] as const

export async function SiteHeader() {
  const business = await getBusinessConfig()
  return (
    <header className="sticky top-0 z-50 border-b border-[#31432b]/10 bg-[#fffdf8]/95 backdrop-blur-xl">
      <div className="mx-auto grid min-h-20 max-w-[1440px] grid-cols-[1fr_auto] items-center gap-4 px-5 lg:px-10 xl:grid-cols-[auto_1fr_auto]">
        <BrandMark logo={business.logo} />
        <nav aria-label="Main navigation" className="hidden items-center justify-center gap-1 xl:flex">
          {links.map(([label, href]) => (
            <Link
              key={href}
              href={href}
              className="whitespace-nowrap rounded-full px-3 py-2 text-[13px] font-medium text-[#44513e] transition-colors hover:bg-[#eef0e7] hover:text-[#26351f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e87722] 2xl:px-3.5"
            >
              {label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center justify-end gap-2 xl:flex">
          <a
            href={business.customerReferralUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-10 items-center justify-center whitespace-nowrap rounded-full bg-[#e87722] px-4 text-[13px] font-semibold text-white shadow-[0_6px_20px_rgba(232,119,34,.22)] transition-colors hover:bg-[#d5681c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#26351f]"
          >
            Register as a Customer
            <span className="ml-1.5" aria-hidden="true">↗</span>
          </a>
          <a
            href={business.personalWellwithUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-10 items-center justify-center whitespace-nowrap rounded-full border border-[#26351f]/15 px-3 text-[12px] font-semibold text-[#26351f] transition-colors hover:bg-[#eef0e7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e87722]"
          >
            Visit My Website
            <span className="ml-1" aria-hidden="true">↗</span>
          </a>
        </div>
        <details className="group relative justify-self-end xl:hidden">
          <summary
            aria-label="Open navigation menu"
            className="flex size-11 cursor-pointer list-none flex-col items-center justify-center gap-1.5 rounded-full border border-[#31432b]/15 text-[#26351f] transition-colors hover:bg-[#eef0e7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e87722] marker:content-none"
          >
            <span className="h-0.5 w-5 rounded-full bg-current transition-transform group-open:translate-y-2 group-open:rotate-45" aria-hidden="true" />
            <span className="h-0.5 w-5 rounded-full bg-current transition-opacity group-open:opacity-0" aria-hidden="true" />
            <span className="h-0.5 w-5 rounded-full bg-current transition-transform group-open:-translate-y-2 group-open:-rotate-45" aria-hidden="true" />
          </summary>
          <nav
            aria-label="Mobile navigation"
            className="absolute right-0 top-14 z-50 w-[min(22rem,calc(100vw-2.5rem))] rounded-3xl border border-[#31432b]/10 bg-[#fffdf8] p-3 shadow-2xl"
          >
            {links.map(([label, href]) => (
              <Link
                key={href}
                href={href}
                className="block rounded-2xl px-4 py-3 text-sm font-medium text-[#34412f] transition-colors hover:bg-[#f1f1e8] focus-visible:outline-2 focus-visible:outline-[#e87722]"
              >
                {label}
              </Link>
            ))}
            <a
              href={business.customerReferralUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 flex min-h-11 items-center justify-center rounded-full bg-[#e87722] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#d5681c]"
            >
              Register as a Customer <span className="ml-1.5" aria-hidden="true">↗</span>
            </a>
            <a
              href={business.personalWellwithUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 flex min-h-11 items-center justify-center rounded-full border border-[#26351f]/15 px-4 text-sm font-semibold text-[#26351f] transition-colors hover:bg-[#eef0e7]"
            >
              Visit My Website <span className="ml-1.5" aria-hidden="true">↗</span>
            </a>
          </nav>
        </details>
      </div>
    </header>
  )
}
