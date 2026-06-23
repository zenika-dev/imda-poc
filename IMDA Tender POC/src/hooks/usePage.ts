import { useEffect, useState } from 'react'
import { readItems } from '@directus/sdk'
import { directus } from '../lib/directus'
import { blockCollections } from '../blocks/manifest'
import type { Page } from '../lib/types'

/** Deep-read every block collection's fields under the M2A `item`. */
const itemFields = Object.fromEntries(blockCollections.map((c) => [c, ['*']]))

export function usePage(slug: string) {
  const [page, setPage] = useState<Page | null>(null)
  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)

  useEffect(() => {
    let cancelled = false
    directus
      .request(
        readItems('pages', {
          filter: { slug: { _eq: slug }, status: { _eq: 'published' } },
          fields: ['*', { blocks: ['id', 'collection', 'sort', { item: itemFields }] }],
          deep: { blocks: { _sort: ['sort'] } },
          limit: 1,
        })
      )
      .then((rows) => {
        if (cancelled) return
        const found = (rows as Page[])[0] ?? null
        setPage(found)
        setNotFound(!found)
      })
      .catch(() => {
        if (!cancelled) setNotFound(true)
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [slug])

  return { page, loading, notFound }
}
