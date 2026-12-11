import { PageHero } from '@/components/PageHero'
import { getBusinessConfig } from '@/lib/business-config'

export default async function PrivacyPage() {
  const business = await getBusinessConfig()
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy policy"
        description="How enquiry information is handled on this independent website."
        imageSrc={business.pageBackgrounds.contact}
        imageAlt="Wellwith Tamil Nadu privacy policy header"
      />
      <article className="mx-auto max-w-3xl px-5 py-16 text-[#596454]">
        <h2 className="font-heading text-2xl font-semibold text-[#26351f]">Enquiry information</h2>
        <p className="mt-4 leading-7">
          Information submitted through this website is stored securely for the purpose of responding to enquiries, managing follow-up and maintaining necessary business records. It is not intended for medical records or unnecessary sensitive information.
        </p>
        <h2 className="mt-10 font-heading text-2xl font-semibold text-[#26351f]">Your choices</h2>
        <p className="mt-4 leading-7">
          You may request correction or deletion of your enquiry data through the verified contact details published on this website.
        </p>
      </article>
    </>
  )
}
