import type { GlobalConfig } from 'payload'
import { revalidatePath, revalidateTag } from 'next/cache'
import { isAdmin } from '@/access/isAdmin'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  admin: { group: 'Website Settings' },
  access: {
    read: () => true,
    update: isAdmin,
  },
  hooks: {
    afterChange: [
      ({ doc }) => {
        revalidateTag('site-settings', { expire: 0 })
        revalidatePath('/', 'layout')
        return doc
      },
    ],
  },
  fields: [
    {
      name: 'logo',
      label: 'Website Logo (Optional)',
      type: 'upload',
      relationTo: 'media',
      filterOptions: {
        mimeType: { contains: 'image/' },
      },
      admin: {
        description:
          'Optional custom logo image. When empty, the original Wellwith Tamil Nadu sea buckthorn logo is shown.',
      },
    },
    {
      name: 'businessLinks',
      type: 'group',
      fields: [
        {
          name: 'customerReferralUrl',
          type: 'text',
          required: true,
          defaultValue: 'https://wellwithbusiness.com/customer/register/WE6957920',
        },
        {
          name: 'personalWellwithUrl',
          label: 'Personal Website URL (Visit My Website)',
          type: 'text',
          required: true,
          defaultValue: 'https://ayuzera.com/SridharWellWith',
        },
        { name: 'customerReferralCode', type: 'text', defaultValue: 'WE6957920' },
      ],
    },
    {
      name: 'contact',
      type: 'group',
      fields: [
        { name: 'phone', type: 'text' },
        { name: 'email', type: 'email' },
        {
          name: 'whatsappUrl',
          label: 'WhatsApp URL or Contact Link',
          type: 'text',
          admin: {
            description: 'Enter a full WhatsApp link (e.g. https://wa.me/919876543210) or phone number.',
          },
        },
        { name: 'instagramUrl', label: 'Instagram URL', type: 'text' },
        { name: 'youtubeUrl', label: 'YouTube URL', type: 'text' },
        { name: 'facebookUrl', label: 'Facebook URL', type: 'text' },
        { name: 'linkedinUrl', type: 'text', admin: { hidden: true } },
        { name: 'officialOrderUrl', type: 'text', admin: { hidden: true } },
      ],
    },
    {
      name: 'productCataloguePdf',
      label: 'Product Catalogue PDF',
      type: 'upload',
      relationTo: 'media',
      filterOptions: {
        mimeType: { equals: 'application/pdf' },
      },
      admin: {
        description:
          'Upload an approved product catalogue PDF. Visitors will see the download button once uploaded.',
      },
    },
    {
      name: 'pageBackgrounds',
      label: 'Page Background Images (Optional)',
      type: 'group',
      admin: {
        description:
          'Optional overrides for each page hero background. Default unique images are used when left blank.',
      },
      fields: [
        {
          name: 'home',
          label: 'Home Page Background',
          type: 'upload',
          relationTo: 'media',
          filterOptions: { mimeType: { contains: 'image/' } },
        },
        {
          name: 'about',
          label: 'About Page Background',
          type: 'upload',
          relationTo: 'media',
          filterOptions: { mimeType: { contains: 'image/' } },
        },
        {
          name: 'products',
          label: 'Products Page Background',
          type: 'upload',
          relationTo: 'media',
          filterOptions: { mimeType: { contains: 'image/' } },
        },
        {
          name: 'seaBuckthorn',
          label: 'Sea Buckthorn Page Background',
          type: 'upload',
          relationTo: 'media',
          filterOptions: { mimeType: { contains: 'image/' } },
        },
        {
          name: 'b2b',
          label: 'B2B Page Background',
          type: 'upload',
          relationTo: 'media',
          filterOptions: { mimeType: { contains: 'image/' } },
        },
        {
          name: 'studentOpportunity',
          label: 'Student Opportunity Page Background',
          type: 'upload',
          relationTo: 'media',
          filterOptions: { mimeType: { contains: 'image/' } },
        },
        {
          name: 'contact',
          label: 'Contact Page Background',
          type: 'upload',
          relationTo: 'media',
          filterOptions: { mimeType: { contains: 'image/' } },
        },
      ],
    },
    {
      name: 'disclosure',
      type: 'textarea',
      defaultValue:
        'This website is operated by an independent Wellwith distributor in Tamil Nadu and is not the official corporate website.',
    },
  ],
}
