import { unstable_cache } from 'next/cache'
import type { Media } from '@/payload-types'
import { getPayloadClient } from '@/lib/payload'

export type MediaAsset = {
  url: string
  alt: string
}

export type BusinessConfig = {
  customerReferralUrl: string
  personalWellwithUrl: string
  customerReferralCode: string
  logo?: MediaAsset
  disclosure: string
  contact: {
    phone?: string
    email?: string
    whatsappUrl?: string
    instagramUrl?: string
    facebookUrl?: string
    youtubeUrl?: string
  }
  cataloguePdfUrl?: string
  pageBackgrounds: {
    home: string
    about: string
    products: string
    seaBuckthorn: string
    b2b: string
    studentOpportunity: string
    contact: string
  }
}

const defaultBackgrounds = {
  home: '/images/sea-buckthorn-hero.jpg',
  about: '/images/sea-buckthorn-oil-pulp.jpg',
  products: '/images/bg-products-botanical.svg',
  seaBuckthorn: '/images/sea-buckthorn-shrub.jpg',
  b2b: '/images/bg-b2b-partnership.svg',
  studentOpportunity: '/images/bg-student-learning.svg',
  contact: '/images/bg-contact-welcome.svg',
} as const

const defaultDisclosure =
  'This website is operated by an independent Wellwith distributor in Tamil Nadu and is not the official corporate website.'

const defaults: BusinessConfig = {
  customerReferralUrl: 'https://wellwithbusiness.com/customer/register/WE6957920',
  personalWellwithUrl: 'https://ayuzera.com/SridharWellWith',
  customerReferralCode: 'WE6957920',
  disclosure: defaultDisclosure,
  contact: {},
  pageBackgrounds: { ...defaultBackgrounds },
}

function getMediaUrl(value: number | string | Media | null | undefined): MediaAsset | undefined {
  if (typeof value !== 'object' || value === null || !value.url) return undefined
  return { url: value.url, alt: value.alt || 'Wellwith Tamil Nadu' }
}

const getCmsBusinessConfig = unstable_cache(
  async (): Promise<BusinessConfig> => {
    try {
      const payload = await getPayloadClient()
      const settings = await payload.findGlobal({ slug: 'site-settings', depth: 1 })
      const cataloguePdf =
        typeof settings.productCataloguePdf === 'object' ? settings.productCataloguePdf : null
      const logo = getMediaUrl(settings.logo)
      const bg = settings.pageBackgrounds

      return {
        customerReferralUrl:
          settings.businessLinks?.customerReferralUrl || defaults.customerReferralUrl,
        personalWellwithUrl:
          settings.businessLinks?.personalWellwithUrl || defaults.personalWellwithUrl,
        customerReferralCode:
          settings.businessLinks?.customerReferralCode || defaults.customerReferralCode,
        logo,
        disclosure: settings.disclosure?.trim() || defaultDisclosure,
        contact: {
          phone: settings.contact?.phone || undefined,
          email: settings.contact?.email || undefined,
          whatsappUrl: settings.contact?.whatsappUrl || undefined,
          instagramUrl: settings.contact?.instagramUrl || undefined,
          facebookUrl: settings.contact?.facebookUrl || undefined,
          youtubeUrl: settings.contact?.youtubeUrl || undefined,
        },
        cataloguePdfUrl:
          cataloguePdf?.mimeType === 'application/pdf' ? cataloguePdf.url || undefined : undefined,
        pageBackgrounds: {
          home: getMediaUrl(bg?.home)?.url || defaultBackgrounds.home,
          about: getMediaUrl(bg?.about)?.url || defaultBackgrounds.about,
          products: getMediaUrl(bg?.products)?.url || defaultBackgrounds.products,
          seaBuckthorn: getMediaUrl(bg?.seaBuckthorn)?.url || defaultBackgrounds.seaBuckthorn,
          b2b: getMediaUrl(bg?.b2b)?.url || defaultBackgrounds.b2b,
          studentOpportunity:
            getMediaUrl(bg?.studentOpportunity)?.url || defaultBackgrounds.studentOpportunity,
          contact: getMediaUrl(bg?.contact)?.url || defaultBackgrounds.contact,
        },
      }
    } catch {
      return defaults
    }
  },
  ['site-settings-v2'],
  { tags: ['site-settings'] },
)

export async function getBusinessConfig(): Promise<BusinessConfig> {
  if (process.env.LOCAL_PREVIEW === 'true') return defaults
  return getCmsBusinessConfig()
}
