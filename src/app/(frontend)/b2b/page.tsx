import { EnquiryForm } from '@/components/EnquiryForm'
import { PageHero } from '@/components/PageHero'
import { getBusinessConfig } from '@/lib/business-config'

const fields = [
  { name: 'organization', label: 'Business / Organization Name', required: true },
  { name: 'name', label: 'Full Name', required: true },
  { name: 'phone', label: 'Mobile Number', type: 'tel' as const, required: true },
  { name: 'email', label: 'Email (Optional)', type: 'email' as const, required: false },
  { name: 'city', label: 'City / District', required: true },
  { name: 'businessCategory', label: 'Business Type (e.g. Retail, Wellness, Institution)', required: false },
  { name: 'message', label: 'Message', type: 'textarea' as const, required: true },
]

export default async function BusinessPage() {
  const business = await getBusinessConfig()
  return (
    <>
      <PageHero
        eyebrow="Business partnerships"
        title="Partner with Wellwith Tamil Nadu."
        description="For retail stores, wellness centres, gyms and institutional buyers exploring the Wellwith product portfolio."
        cta={{ label: 'Start a B2B enquiry', href: '#enquiry' }}
        imageSrc={business.pageBackgrounds.b2b}
        imageAlt="Natural wellness retail shelving with sea buckthorn branches and amber apothecary jars"
      />
      <section className="mx-auto max-w-[1440px] px-5 py-16 lg:px-10 lg:py-24">
        <div className="grid gap-5 md:grid-cols-4">
          {['Retail shops', 'Organic stores', 'Wellness centres', 'Gyms & institutions'].map((item) => (
            <div
              key={item}
              className="rounded-3xl border border-[#26351f]/10 bg-white p-6 font-heading text-lg font-semibold text-[#26351f]"
            >
              {item}
            </div>
          ))}
        </div>
        <div className="mt-10 rounded-3xl bg-[#eff0e7] p-6 text-sm leading-6 text-[#596454]">
          Partnership models, pricing, supply arrangements and authorization are always subject to official Wellwith company approval. Submitting an enquiry starts a discussion and does not guarantee partnership activation.
        </div>
        <div id="enquiry" className="mt-14 scroll-mt-28">
          <EnquiryForm
            type="business"
            title="B2B / Business Partnership Enquiry"
            intro="Share your business details and what you would like to discuss."
            fields={fields}
            buttonLabel="Submit B2B enquiry"
          />
        </div>
      </section>
    </>
  )
}
