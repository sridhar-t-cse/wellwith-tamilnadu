import { DynamicEnquiryForm } from '@/components/DynamicEnquiryForm'
import { PageHero } from '@/components/PageHero'
import { SocialLinks } from '@/components/SocialLinks'
import { getPublishedProducts } from '@/lib/catalogue'
import { getBusinessConfig } from '@/lib/business-config'

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ product?: string; type?: string }>
}) {
  const [params, business, products] = await Promise.all([
    searchParams,
    getBusinessConfig(),
    getPublishedProducts(),
  ])

  const hasAnySocialOrContact = Boolean(
    business.contact.instagramUrl ||
      business.contact.youtubeUrl ||
      business.contact.facebookUrl ||
      business.contact.email ||
      business.contact.whatsappUrl ||
      business.contact.phone,
  )

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Get in touch with Wellwith Tamil Nadu."
        description="Questions, feedback, product enquiries, business partnerships or health awareness collaborations—send us a message below."
        imageSrc={business.pageBackgrounds.contact}
        imageAlt="Sea buckthorn branch with orange berries and silvery-green leaves"
      />
      <section className="mx-auto max-w-[1080px] px-5 py-14 lg:px-10 lg:py-20">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-6 rounded-[2rem] border border-[#26351f]/10 bg-[#eff0e7] p-6 md:p-8">
          <div>
            <h2 className="font-heading text-xl font-semibold text-[#26351f]">
              Connect via Social &amp; Direct Channels
            </h2>
            <p className="mt-1.5 text-sm text-[#596454]">
              {hasAnySocialOrContact
                ? 'Reach out directly via any configured channel below.'
                : 'Social media and direct contact links can be added in Payload Admin under Website Settings → Site Settings.'}
            </p>
            {business.contact.phone && (
              <p className="mt-3 text-sm font-medium text-[#26351f]">
                Phone:{' '}
                <a
                  href={`tel:${business.contact.phone}`}
                  className="text-[#d5681c] underline decoration-[#e87722]/40 underline-offset-4"
                >
                  {business.contact.phone}
                </a>
              </p>
            )}
          </div>
          <SocialLinks
            instagramUrl={business.contact.instagramUrl}
            youtubeUrl={business.contact.youtubeUrl}
            facebookUrl={business.contact.facebookUrl}
            email={business.contact.email}
            whatsappUrl={business.contact.whatsappUrl}
            className="text-[#26351f]"
          />
        </div>

        <DynamicEnquiryForm
          products={products.map(({ name, slug, category }) => ({
            name,
            slug: slug || name,
            category: typeof category === 'object' && category ? category.name : undefined,
          }))}
          initialCategory={params.type}
          initialProduct={params.product}
        />

        <p className="mt-6 text-xs leading-5 text-[#687063]">
          Enquiry details are used only to respond to your request. Please do not submit medical records or sensitive personal health information.
        </p>
      </section>
    </>
  )
}
