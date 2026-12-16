
import path from 'path'
import { buildConfig } from 'payload'
import type { Config, Plugin } from 'payload'
import { postgresAdapter } from '@payloadcms/db-postgres'
import { s3Storage } from '@payloadcms/storage-s3'
import { mcpPlugin } from '@payloadcms/plugin-mcp'
import { en as adminLanguage } from '@payloadcms/translations/languages/en'
import { fileURLToPath } from 'url'

import { Admins } from './collections/Admins'
import { Media } from './collections/Media'
import { Folders } from './collections/Folders'
import { Tags } from './collections/Tags'
import { Enquiries } from './collections/Enquiries'
import { Articles } from './collections/Articles'
import { CustomerOrderRequests } from './collections/CustomerOrderRequests'
import { ProductCategories } from './collections/ProductCategories'
import { Products } from './collections/Products'
import { Faqs } from './collections/Faqs'
import { SiteSettings } from './globals/SiteSettings'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

const supabasePublicURL =
  'https://yfgaaqqvxyzxoxqcjjne.supabase.co/storage/v1/object/public/wellwith-media'

const supabaseStorage = s3Storage({
  enabled: true,
  disableLocalStorage: true,
  collections: {
    media: {
      generateFileURL: ({ filename, prefix }) => {
        const fileKey = [prefix, filename]
          .filter(Boolean)
          .join('/')
          .split('/')
          .map(encodeURIComponent)
          .join('/')

        return `${supabasePublicURL}/${fileKey}`
      },
    },
  },
  bucket: process.env.S3_BUCKET || '',
  config: {
    endpoint: process.env.S3_ENDPOINT,
    region: process.env.S3_REGION,
    forcePathStyle: true,
    credentials: {
      accessKeyId: process.env.S3_ACCESS_KEY_ID || '',
      secretAccessKey: process.env.S3_SECRET_ACCESS_KEY || '',
    },
  },
})

const supabaseStoragePlugin: Plugin = (config: Config) =>
  (
    supabaseStorage as unknown as {
      init: (incomingConfig: Config) => Config
    }
  ).init(config)

export default buildConfig({
  secret: process.env.PAYLOAD_SECRET || '',

  // Supabase PostgreSQL database
  db: postgresAdapter({
    pool: {
      connectionString: process.env.SUPABASE_DATABASE_URL,
      connectionTimeoutMillis: 10000,
      max: 5,
    },
    idType: 'serial',
    allowIDOnCreate: true,
    push: true,
    disableCreateDatabase: true,
  }),

  admin: {
    user: Admins.slug,
    constrainWidth: true,
    dashboard: {
      widgets: [],
      defaultLayout: [
        { widgetSlug: 'activity', width: 'full' },
        { widgetSlug: 'collections', width: 'full' },
      ],
    },
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },

  i18n: {
    fallbackLanguage: 'en',
    supportedLanguages: { en: adminLanguage },
  },

  collections: [
    Admins,
    Media,
    Folders,
    Tags,
    ProductCategories,
    Products,
    Faqs,
    Enquiries,
    CustomerOrderRequests,
    Articles,
  ],

  globals: [SiteSettings],

  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },

  localization: {
    locales: [{ code: 'en', label: 'English' }],
    fallback: true,
    defaultLocale: 'en',
  },

  plugins: [mcpPlugin({}), supabaseStoragePlugin],
})
