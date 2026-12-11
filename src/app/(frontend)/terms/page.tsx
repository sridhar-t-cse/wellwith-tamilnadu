import { PageHero } from '@/components/PageHero'
import { getBusinessConfig } from '@/lib/business-config'

export default async function TermsPage() {
  const business = await getBusinessConfig()
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms & conditions"
        description="Important context for using this independent information and enquiry website."
        imageSrc={business.pageBackgrounds.about}
        imageAlt="Wellwith Tamil Nadu terms and conditions header"
      />
      <article className="mx-auto max-w-3xl px-5 py-16 text-[#596454]">
        <h2 className="font-heading text-2xl font-semibold text-[#26351f]">Information only</h2>
        <p className="mt-4 leading-7">
          Website content is provided for general product awareness and education. It is not medical advice, a guarantee of product availability, pricing, income, partnership rights or distributor eligibility.
        </p>
        <h2 className="mt-10 font-heading text-2xl font-semibold text-[#26351f]">Official transactions</h2>
        <p className="mt-4 leading-7">
          Orders, invoices, payments and distributor operations are completed only through official authorized channels.
        </p>
      </article>
    </>
  )
}
