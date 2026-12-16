
import { withPayload } from '@payloadcms/next/withPayload'
import type { NextConfig } from 'next'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(__filename)

const makePublicPreviewURL = (() => {
  const publicURL = process.env.FIGMA_PUBLIC_URL
  if (!publicURL) return undefined

  try {
    return new URL(publicURL)
  } catch {
    return undefined
  }
})()

const nextConfig: NextConfig = {
  webpack: (webpackConfig) => {
    webpackConfig.resolve.extensionAlias = {
      '.cjs': ['.cts', '.cjs'],
      '.js': ['.ts', '.tsx', '.js', '.jsx'],
      '.mjs': ['.mts', '.mjs'],
    }

    return webpackConfig
  },

  turbopack: {
    root: path.resolve(dirname),
  },

  images: {
    unoptimized: true,
  },

  typescript: {
    ignoreBuildErrors: true,
  },

  allowedDevOrigins: makePublicPreviewURL
    ? [makePublicPreviewURL.hostname]
    : [],

  enablePrerenderSourceMaps: false,

  experimental: {
    cpus: 2,
    serverActions: {
      allowedOrigins: makePublicPreviewURL
        ? [makePublicPreviewURL.host]
        : [],
    },
  },

  env: {
    NEXT_PUBLIC_SITE_URL:
      process.env.NEXT_PUBLIC_SITE_URL ||
      process.env.FIGMA_PUBLIC_URL ||
      'http://localhost:3000',

    FIGMA_CONTENT_API_CONTENT_SYSTEM_ID:
      process.env.FIGMA_CONTENT_API_CONTENT_SYSTEM_ID,

    FIGMA_CONTENT_API_URL: process.env.FIGMA_CONTENT_API_URL,

    FIGMA_OAUTH_CLIENT_ID: process.env.FIGMA_OAUTH_CLIENT_ID,
  },
}

export default withPayload(nextConfig, {
  devBundleServerPackages: false,
})
