import Image from 'next/image'
import { ArticleCard } from '@/components/ArticleCard'
import { PageHero } from '@/components/PageHero'
import { getPublishedArticles } from '@/lib/articles'
import { getBusinessConfig } from '@/lib/business-config'

const sections = [
  {
    number: '01',
    title: 'Nutritional Composition',
    evidence: 'Composition varies',
    image: '/images/sb-card-nutrition.jpg',
    alt: 'Orange sea buckthorn berries growing among narrow green leaves',
    imageCredit: {
      label: 'Photo by Flocci Nivis · CC BY 4.0',
      href: 'https://commons.wikimedia.org/wiki/File:20250412_Hippophae_rhamnoides_01.jpg',
    },
    copy: 'Sea buckthorn berries contain sugars, dietary fibre, organic acids such as malic and quinic acid, amino acids and minerals. Reported amounts vary with species or cultivar, growing conditions, ripeness, storage and processing; values from one sample should not be treated as a fixed composition for every berry or product.',
    sources: [
      {
        label: 'Wang et al. · Frontiers in Nutrition (2022)',
        href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9763470/',
      },
    ],
  },
  {
    number: '02',
    title: 'Vitamins and Fat-Soluble Nutrients',
    evidence: 'Reported nutrients',
    image: '/images/sb-card-vitamins.jpg',
    alt: 'Sea buckthorn fruit clusters on a mature shrub',
    imageCredit: {
      label: 'Photo by Rosser1954 · CC BY-SA 4.0',
      href: 'https://commons.wikimedia.org/wiki/File:Sea_Buckthorn_in_fruit,_Ardeer,_North_Ayrshire.jpg',
    },
    copy: 'Sea buckthorn fruit is reported to contain vitamin C, vitamin E, vitamin K and carotenoids, including provitamin-A carotenoids. Tocopherols are forms of vitamin E reported in sea buckthorn oils. The linked reviews do not substantiate the page’s previous tocotrienol claim, so it has been removed. Measured nutrient levels depend on the plant material and processing.',
    sources: [
      {
        label: 'Żuchowski · Phytochemistry Reviews (2023)',
        href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9366820/',
      },
    ],
  },
  {
    number: '03',
    title: 'Antioxidant Plant Compounds',
    evidence: 'Composition research',
    image: '/images/sb-card-antioxidants.jpg',
    alt: 'A sea buckthorn shrub with narrow, silvery-green leaves',
    imageCredit: {
      label: 'Photo by Meneerke bloem · CC BY-SA 4.0',
      href: 'https://commons.wikimedia.org/wiki/File:Hippophae_rhamnoides01.jpg',
    },
    copy: 'Sea buckthorn fruit and leaves contain carotenoids, flavonoids (including quercetin and isorhamnetin derivatives) and other phenolic compounds. Antioxidant results from chemical or laboratory assays describe activity under those test conditions; they do not demonstrate a health effect in people.',
    sources: [
      {
        label: 'Żuchowski · Phytochemistry Reviews (2023)',
        href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9366820/',
      },
    ],
  },
  {
    number: '04',
    title: 'Seed Oil vs. Pulp Oil',
    evidence: 'Typical fatty-acid pattern',
    image: '/images/sb-card-seeds.jpg',
    alt: 'A sea buckthorn seed photographed in close-up',
    imageCredit: {
      label: 'Photo by Alexander Klepnev · CC BY 4.0',
      href: 'https://commons.wikimedia.org/wiki/File:%D0%A1%D0%B5%D0%BC%D1%8F_%D0%BE%D0%B1%D0%BB%D0%B5%D0%BF%D0%B8%D1%85%D0%B8.jpg',
    },
    copy: 'The seed and fleshy pulp oils have different typical fatty-acid profiles. Seed oil is generally richer in linoleic acid (omega-6) and alpha-linolenic acid (omega-3); pulp oil is usually richer in palmitoleic acid (omega-7). Profiles overlap and vary by cultivar and extraction. Here, omega-3 refers to alpha-linolenic acid, not EPA or DHA; omega-7 is not an essential fatty acid.',
    sources: [
      {
        label: 'Melnikova et al. · International Journal of Molecular Sciences (2025)',
        href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12607801/',
      },
      {
        label: 'Wang et al. · Frontiers in Nutrition (2022)',
        href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9763470/',
      },
    ],
  },
  {
    number: '05',
    title: 'Traditional Uses and Food Applications',
    evidence: 'Food & traditional use',
    image: '/images/sb-card-traditional.jpg',
    alt: 'A sea buckthorn fruiting branch in its natural habitat',
    imageCredit: {
      label: 'Photo by Abubiju · Public domain',
      href: 'https://commons.wikimedia.org/wiki/File:Sanddorn_Zweig.jpg',
    },
    copy: 'Sea buckthorn berries are used in foods such as juices, purées, jams, syrups and other beverages; leaves are also used for infusions. Reviews document traditional use in parts of Asia, including China, Tibet, Mongolia and Central Asia. Culinary use and traditional practice are not proof of clinical benefit.',
    sources: [
      {
        label: 'Wang et al. · food applications review (2022)',
        href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9763470/',
      },
      {
        label: 'Żuchowski · Phytochemistry Reviews (2023)',
        href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9366820/',
      },
    ],
  },
  {
    number: '06',
    title: 'Current Scientific Research',
    evidence: 'Preclinical & human studies',
    image: '/images/sb-card-research.jpg',
    alt: 'A wild sea buckthorn shrub growing beside Lake Issyk-Kul',
    imageCredit: {
      label: 'Photo by Vmenkov · CC BY-SA 4.0',
      href: 'https://commons.wikimedia.org/wiki/File:E8306-Kosh-Kol-sea-buckthorn.jpg',
    },
    copy: 'Cell and animal experiments are preclinical and cannot establish effects in people. Human research is product- and outcome-specific: a 2026 single-centre randomized trial enrolled 90 adults for 28 days to study one fruit extract and bowel-function outcomes. One trial does not establish a general effect for other sea buckthorn products; independent replication and longer follow-up are needed.',
    sources: [
      {
        label: 'Żuchowski · research review through 2021',
        href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9366820/',
      },
      {
        label: 'Morone et al. · Nutrients (2026), PMID 41829976',
        href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12987243/',
      },
    ],
  },
] as const

const references = [
  {
    id: '1',
    label: 'Wang Z, et al. Phytochemistry, health benefits, and food applications of sea buckthorn (Hippophae rhamnoides L.): A comprehensive review. Frontiers in Nutrition. 2022;9:1036295. doi:10.3389/fnut.2022.1036295. PMCID: PMC9763470.',
    href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9763470/',
  },
  {
    id: '2',
    label: 'Żuchowski J. Phytochemistry and pharmacology of sea buckthorn (Elaeagnus rhamnoides; syn. Hippophae rhamnoides): progress from 2010 to 2021. Phytochemistry Reviews. 2023;22(1):3–33. doi:10.1007/s11101-022-09832-1. PMCID: PMC9366820.',
    href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9366820/',
  },
  {
    id: '3',
    label: 'Melnikova NV, et al. Gene Expression and Fatty Acid Composition in Sea Buckthorn Seeds and Pulp During Fruit Development of Different Varieties. International Journal of Molecular Sciences. 2025;26(21):10396. doi:10.3390/ijms262110396. PMID: 41226436; PMCID: PMC12607801.',
    href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12607801/',
  },
  {
    id: '4',
    label:
      'GBIF Secretariat. GBIF Backbone Taxonomy: Hippophae rhamnoides L. (accepted species record, species key 3039285).',
    href: 'https://api.gbif.org/v1/species/3039285',
  },
  {
    id: '5',
    label: 'Morone MV, et al. Hippophae rhamnoides L. Fruit Extract Relieves Chronic Idiopathic Constipation and Improves Bowel Function: A Monocentric, Randomized, Double-Blind, Placebo-Controlled, Clinical Trial. Nutrients. 2026;18(5):806. doi:10.3390/nu18050806. PMID: 41829976; PMCID: PMC12987243.',
    href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12987243/',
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
        imageAlt="Sea buckthorn twig with narrow silvery-green leaves"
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
              <figure className="overflow-hidden bg-[#eff0e7]">
                <div className="relative aspect-[16/11]">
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
                <figcaption className="px-5 py-2 text-[10px] leading-4 text-[#687063]">
                  <a
                    href={section.imageCredit.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-[#e87722]/40 underline-offset-2 hover:text-[#d5681c]"
                  >
                    {section.imageCredit.label}
                  </a>
                </figcaption>
              </figure>
              <div className="flex flex-1 flex-col p-7">
                <span className="text-xs font-bold text-[#e87722]">{section.number}</span>
                <h3 className="mt-2 font-heading text-xl font-semibold text-[#26351f]">
                  {section.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-7 text-[#687063]">{section.copy}</p>
                <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2">
                  {section.sources.map((source) => (
                    <a
                      key={source.href}
                      href={source.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-fit text-xs font-semibold text-[#d5681c] underline decoration-[#e87722]/40 underline-offset-4 hover:text-[#26351f]"
                    >
                      {source.label} ↗
                    </a>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-14 rounded-3xl border border-[#26351f]/10 bg-[#eff0e7] p-6 text-sm leading-7 text-[#596454] md:p-8">
          <strong className="font-semibold text-[#26351f]">Responsible evidence note:</strong>{' '}
          This guide is for general botanical and nutritional education only. It is not medical advice, and the research described here does not establish sea buckthorn as a cure, treatment or preventive for any disease. Consult a qualified healthcare professional for personal health questions.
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
