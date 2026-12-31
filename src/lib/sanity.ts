import { createClient } from '@sanity/client'
import { createImageUrlBuilder } from '@sanity/image-url'
import type { SanityImage } from '@/types'

export const config = {
  dataset: import.meta.env.VITE_SANITY_DATASET || 'production',
  projectId: import.meta.env.VITE_SANITY_PROJECT_ID || '52bkdx7j',
  apiVersion: '2024-01-01',
  useCdn: import.meta.env.PROD,
}

export const sanityClient = createClient(config)

const builder = createImageUrlBuilder(config)

export const urlFor = (source: SanityImage) => builder.image(source)
