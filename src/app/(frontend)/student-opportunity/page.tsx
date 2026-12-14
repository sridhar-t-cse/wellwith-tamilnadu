import { EnquiryForm } from '@/components/EnquiryForm'
import { PageHero } from '@/components/PageHero'
import { getBusinessConfig } from '@/lib/business-config'

const skills = [
  'Product communication',
  'Digital outreach',
  'Customer conversations',
  'Business development',
]

export default async function StudentOpportunityPage() {
  const business = await getBusinessConfig()
  return (
    <>
      <PageHero
        eyebrow="Student opportunity"
        title="Explore Entrepreneurship with Wellwith"
        description="A practical learning path for students interested in product awareness, communication, digital outreach and business fundamentals."
        cta={{ label: 'Express your interest', href: '#interest' }}
        imageSrc={business.pageBackgrounds.studentOpportunity}
        imageAlt="College students collaborating around a laptop in a library"
      />
      <section className="mx-auto max-w-[1440px] px-5 py-16 lg:px-10 lg:py-24">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((skill, index) => (
            <div key={skill} className="rounded-3xl border border-[#26351f]/10 bg-white p-6">
              <span className="text-xs font-bold text-[#e87722]">0{index + 1}</span>
              <h2 className="mt-5 font-heading text-xl font-semibold text-[#26351f]">{skill}</h2>
            </div>
          ))}
        </div>
        <div className="mt-10 rounded-3xl bg-[#eff0e7] p-6 text-sm leading-7 text-[#596454]">
          This is not a guarantee of income or a “zero investment” claim. Eligibility, product requirements and any applicable terms are explained transparently during an official discussion before any commitment.
        </div>
        <div id="interest" className="mt-14 scroll-mt-28">
          <EnquiryForm
            type="student"
            title="Student Opportunity Enquiry"
            intro="Share your details to learn more about getting started."
            buttonLabel="Submit student enquiry"
            fields={[
              { name: 'name', label: 'Full Name', required: true },
              { name: 'phone', label: 'Mobile Number', type: 'tel', required: true },
              { name: 'email', label: 'Email (Optional)', type: 'email', required: false },
              { name: 'collegeName', label: 'College / Institution Name', required: false },
              { name: 'city', label: 'City / District', required: false },
              { name: 'message', label: 'Message', type: 'textarea', required: true },
            ]}
          />
        </div>
      </section>
    </>
  )
}
