import { DIRECTUS_URL } from './directus'
import type { DirectusFile } from './types'

/**
 * Returns the full URL for a Directus file asset, with optional transformation params.
 * Accepts either a file ID string or a DirectusFile object.
 */
export function assetUrl(
  file: string | DirectusFile | undefined | null,
  params?: { width?: number; height?: number; fit?: 'cover' | 'contain' | 'inside' | 'outside'; quality?: number }
): string {
  if (!file) return ''
  const id = typeof file === 'string' ? file : file.id
  if (!id) return ''
  const url = new URL(`/assets/${id}`, DIRECTUS_URL)
  if (params?.width) url.searchParams.set('width', String(params.width))
  if (params?.height) url.searchParams.set('height', String(params.height))
  if (params?.fit) url.searchParams.set('fit', params.fit)
  if (params?.quality) url.searchParams.set('quality', String(params.quality))
  return url.toString()
}
