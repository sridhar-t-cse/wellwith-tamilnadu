import Image from 'next/image'
import { ArticleCard } from '@/components/ArticleCard'
import { PageHero } from '@/components/PageHero'
import { getPublishedArticles } from '@/lib/articles'
import { getBusinessConfig } from '@/lib/business-config'

const sections = [
  {
    number: '01',
    title: 'Nutritional Composition',
    evidence: 'Established fact',
    image: '/images/sb-nutrition-cross-section.svg',
    alt: 'Botanical cross-section illustration of a sea buckthorn berry showing outer skin, orange pulp and dark seed',
    copy: 'Sea buckthorn (Hippophae rhamnoides) berries naturally contain organic acids (such as malic and quinic acid), sugars, amino acids, dietary fibre and minerals including potassium, calcium, magnesium and iron. Exact nutrient levels vary with plant variety, growing climate, altitude, harvest timing and processing method.',
    source: {
      label: 'PMC9763470 · Comprehensive Phytochemistry Review',
      href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9763470/',
    },
  },
  {
    number: '02',
    title: 'Vitamins and Fat-Soluble Nutrients',
    evidence: 'Established fact',
    image: '/images/sea-buckthorn-berries-cluster.jpg',
    alt: 'Fresh orange sea buckthorn berry clusters growing along thorny branches with silvery-green leaves',
    copy: 'Whole berries and berry juice carry water-soluble vitamin C (ascorbic acid), while the lipid-rich pulp and seeds contain fat-soluble tocopherols and tocotrienols (vitamin E), vitamin K and provitamin-A carotenoids. Nutrient retention depends heavily on product form and storage.',
    source: {
      label: 'PMC9366820 · Phytochemistry Progress Review',
      href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9366820/',
    },
  },
  {
    number: '03',
    title: 'Antioxidant Plant Compounds',
    evidence: 'Composition research',
    image: '/images/sb-antioxidant-leaves.svg',
    alt: 'Botanical illustration of narrow silvery-olive sea buckthorn leaves and young twigs',
    copy: 'Both the fruit and leaves of sea buckthorn contain naturally occurring phytochemicals including carotenoids (such as beta-carotene, zeaxanthin and lycopene), flavonoids (quercetin and isorhamnetin derivatives) and phenolic acids. Laboratory antioxidant measurements indicate chemical composition, not guaranteed effects inside the human body.',
    source: {
      label: 'PMC9763470 · Polyphenols & Carotenoids',
      href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9763470/',
    },
  },
  {
    number: '04',
    title: 'Seed Oil vs. Pulp Oil',
    evidence: 'Established fact',
    image: '/images/sea-buckthorn-oil-pulp.jpg',
    alt: 'Golden sea buckthorn oil in a clear glass dropper bottle beside fresh orange pulp and berry twigs',
    copy: 'Sea buckthorn yields two distinct oils with different fatty-acid profiles. Seed oil is rich in polyunsaturated essential fatty acids (linoleic acid omega-6 and alpha-linolenic acid omega-3) alongside tocopherols. Fruit pulp oil is characterized by monounsaturated palmitoleic acid (omega-7) and deep-orange carotenoids.',
    source: {
      label: 'PMC9366820 · Seed vs. Pulp Lipid Profiles',
      href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9366820/',
    },
  },
  {
    number: '05',
    title: 'Traditional Uses and Food Applications',
    evidence: 'Traditional context',
    image: '/images/sb-food-tea.svg',
    alt: 'Botanical illustration of golden sea buckthorn leaf tea, dried leaves and orange berry puree',
    copy: 'Across parts of Europe, Central Asia and the Himalayas, sea buckthorn berries are processed into juices, purees, jams and beverages, while the leaves are prepared as herbal infusions and oils are used in food and topical care. Traditional culinary or herbal use does not, on its own, prove clinical medical benefit.',
    source: {
      label: 'Kew Science · Hippophae rhamnoides Distribution',
      href: 'https://powo.science.kew.org/results?q=Hippophae%20rhamnoides',
    },
  },
  {
    number: '06',
    title: 'Current Scientific Research',
    evidence: 'Emerging research',
    image: '/images/sb-research-botanical.svg',
    alt: 'Botanical study flat-lay of pressed sea buckthorn specimen, dark seeds and magnifying glass',
    copy: 'Preclinical cell and animal studies, along with early human studies, continue to explore how sea buckthorn extracts and oils interact with metabolic, digestive and skin-barrier markers. Research remains ongoing and does not establish that sea buckthorn cures, treats or prevents any disease.',
    source: {
      label: 'PubMed · Peer-Reviewed Human & Review Studies',
      href: 'https://pubmed.ncbi.nlm.nih.gov/?term=sea+buckthorn+review+human',
    },
  },
] as const

const references = [
  {
    id: '1',
    label:
      'Phytochemistry, health benefits, and food applications of sea buckthorn (Hippophae rhamnoides L.): A comprehensive review — PubMed Central (PMC9763470)',
    href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9763470/',
  },
  {
    id: '2',
    label:
      'Phytochemistry and pharmacology of sea buckthorn (Elaeagnus rhamnoides; syn. Hippophae rhamnoides): progress from 2010 to 2021 — PubMed Central (PMC9366820)',
    href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9366820/',
  },
  {
    id: '3',
    label:
      'Royal Botanic Gardens, Kew — Plants of the World Online: Hippophae rhamnoides',
    href: 'https://powo.science.kew.org/results?q=Hippophae%20rhamnoides',
  },
  {
    id: '4',
    label: 'PubMed — Search index for sea buckthorn human studies and reviews',
    href: 'https://pubmed.ncbi.nlm.nih.gov/?term=sea+buckthorn+review+human',
  },
]

export default async function SeaBuckthornPage() {
  const [articles, business] = await Promise.all([getPublishedArticles(), getBusinessConfig()])

  return (
    <>
      <PageHero
        eyebrow="Sea buckthorn knowledge hub"
        title="A remarkable plant, explored with care."
        description="Explore the botany, nutrients, oils, traditional food uses and scientific research behind Hippophae rhamnoides—with clear sources and no unsupported health claims."
        imageSrc={business.pageBackgrounds.seaBuckthorn}
        imageAlt="Wild sea buckthorn shrub with orange berry clusters and silvery-green leaves"
      />

      <section className="mx-auto max-w-[1440px] px-5 py-16 lg:px-10 lg:py-24">
        <div className="mb-12 max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[.25em] text-[#d5681c]">
            Science &amp; botanical guide
          </p>
          <h2 className="mt-4 font-heading text-3xl font-semibold tracking-[-.04em] text-[#26351f] md:text-5xl">
            Six key perspectives on sea buckthorn.
          </h2>
          <p className="mt-4 text-base leading-7 text-[#687063]">
            Nutritional content depends on plant variety, growing conditions, harvest and processing. Below, established facts are distinguished clearly from traditional context and emerging research.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {sections.map((section) => (
            <article
              key={section.number}
              className="flex flex-col overflow-hidden rounded-[2rem] border border-[#26351f]/10 bg-white shadow-[0_14px_45px_rgba(41,53,36,.06)]"
            >
              <div className="relative aspect-[16/11] overflow-hidden bg-[#eff0e7]">
                <Image
                  src={section.image}
                  alt={section.alt}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  className="object-cover"
                />
                <span className="absolute left-4 top-4 rounded-full bg-[#17271b]/85 px-3 py-1 text-[11px] font-semibold text-[#efaa5c] backdrop-blur-sm">
                  {section.evidence}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-7">
                <span className="text-xs font-bold text-[#e87722]">{section.number}</span>
                <h3 className="mt-2 font-heading text-xl font-semibold text-[#26351f]">
                  {section.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-7 text-[#687063]">{section.copy}</p>
                <a
                  href={section.source.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex w-fit text-xs font-semibold text-[#d5681c] underline decoration-[#e87722]/40 underline-offset-4 hover:text-[#26351f]"
                >
                  {section.source.label} ↗
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-14 rounded-3xl border border-[#26351f]/10 bg-[#eff0e7] p-6 text-sm leading-7 text-[#596454] md:p-8">
          <strong className="font-semibold text-[#26351f]">Responsible evidence note:</strong>{' '}
          This guide is for general botanical and nutritional education only. It is not medical advice, and sea buckthorn products are not presented as cures, treatments or preventatives for any disease. Consult a qualified healthcare professional for personal health questions.
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 pb-20 lg:px-10">
        <h2 className="font-heading text-2xl font-semibold text-[#26351f] md:text-3xl">
          Scientific &amp; Botanical References
        </h2>
        <ol className="mt-5 grid gap-3 text-sm leading-6 text-[#596454] md:grid-cols-2">
          {references.map((ref) => (
            <li key={ref.id} className="flex gap-3 rounded-2xl border border-[#26351f]/10 bg-white p-4">
              <span className="font-semibold text-[#d5681c]">[{ref.id}]</span>
              <a
                href={ref.href}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-[#e87722]/40 underline-offset-4 hover:text-[#d5681c]"
              >
                {ref.label} ↗
              </a>
            </li>
          ))}
        </ol>
      </section>

      {articles.length > 0 && (
        <section id="articles" className="scroll-mt-24 bg-[#26351f] px-5 py-20 text-white lg:px-10">
          <div className="mx-auto max-w-[1440px]">
            <p className="text-xs font-bold uppercase tracking-[.25em] text-[#efaa5c]">
              Knowledge Hub Articles
            </p>
            <h2 className="mt-3 font-heading text-3xl font-semibold md:text-4xl">
              Articles &amp; Field Notes
            </h2>
            <div className="mt-9 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {articles.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
