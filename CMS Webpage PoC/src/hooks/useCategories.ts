import { useEffect, useState } from 'react'
import { directus } from '../lib/directus'
import { readItems } from '@directus/sdk'
import type { Category } from '../lib/types'

export function useCategories() {
  const [data, setData] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    directus
      .request(
        readItems('categories', {
          filter: { status: { _eq: 'published' } },
          fields: ['*', 'image.*'],
          sort: ['sort'],
        })
      )
      .then(setData)
      .catch(setError)
      .finally(() => setLoading(false))
  }, [])

  return { data, loading, error }
}
