import Link from 'next/link'
import { BrandMark } from './BrandMark'
import { getBusinessConfig } from '@/lib/business-config'
import { SocialLinks } from './SocialLinks'

const quickLinks = [
  ['Home', '/'],
  ['About', '/about'],
  ['Sea Buckthorn', '/sea-buckthorn'],
  ['Products', '/products'],
  ['B2B', '/b2b'],
  ['Student Opportunity', '/student-opportunity'],
  ['Contact', '/contact'],
  ['Order Request', '/order'],
] as const

export async function SiteFooter() {
  const business = await getBusinessConfig()
  return (
    <footer className="bg-[#1d2b1a] text-[#dfe5d8]">
      <div className="mx-auto grid max-w-[1440px] gap-10 px-5 py-14 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr] lg:px-10">
        <div>
          <div className="inline-block rounded-2xl bg-[#fffdf8] px-4 py-2.5">
            <BrandMark logo={business.logo} />
          </div>
          <p className="mt-5 max-w-md text-sm leading-7 text-[#aebba7]">
            Independent Wellwith product awareness, sea buckthorn education and customer enquiry support across Tamil Nadu.
          </p>
          <SocialLinks
            instagramUrl={business.contact.instagramUrl}
            youtubeUrl={business.contact.youtubeUrl}
            facebookUrl={business.contact.facebookUrl}
            email={business.contact.email}
            whatsappUrl={business.contact.whatsappUrl}
            className="mt-5 text-[#dfe5d8]"
          />
        </div>

        <div>
          <h2 className="font-heading text-xs font-semibold uppercase tracking-[.2em] text-[#efaa5c]">
            Quick Links
          </h2>
          <nav aria-label="Footer navigation" className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm text-[#aebba7]">
            {quickLinks.map(([label, href]) => (
              <Link key={href} href={href} className="transition hover:text-white">
                {label}
              </Link>
            ))}
          </nav>
        </div>

        <div>
          <h2 className="font-heading text-xs font-semibold uppercase tracking-[.2em] text-[#efaa5c]">
            Connect
          </h2>
          <div className="mt-4 grid gap-2.5 text-sm text-[#aebba7]">
            <a
              href={business.personalWellwithUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-white transition hover:text-[#efaa5c]"
            >
              Visit My Website ↗
            </a>
            {business.contact.phone && (
              <a href={`tel:${business.contact.phone}`} className="transition hover:text-white">
                Phone: {business.contact.phone}
              </a>
            )}
            {business.contact.email && (
              <a href={`mailto:${business.contact.email}`} className="transition hover:text-white">
                {business.contact.email}
              </a>
            )}
            <div className="mt-2 flex gap-4 text-xs text-[#93a18c]">
              <Link href="/privacy" className="hover:text-white">Privacy policy</Link>
              <Link href="/terms" className="hover:text-white">Terms &amp; conditions</Link>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 px-5 py-5 text-center text-xs leading-6 text-[#93a18c]">
        {business.disclosure} © {new Date().getFullYear()} Wellwith Tamil Nadu.
      </div>
    </footer>
  )
}
