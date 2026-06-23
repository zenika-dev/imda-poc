import { useEffect, useState } from 'react'
import { directus } from '../lib/directus'
import { readItems } from '@directus/sdk'
import type { Product } from '../lib/types'

interface UseProductsOptions {
  featured?: boolean
  categorySlug?: string
}

export function useProducts({ featured, categorySlug }: UseProductsOptions = {}) {
  const [data, setData] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const filter: Record<string, any> = { status: { _eq: 'published' } }
    if (featured !== undefined) filter.featured = { _eq: featured }
    if (categorySlug) filter['category.slug'] = { _eq: categorySlug }

    directus
      .request(
        readItems('products', {
          filter,
          // gallery is an alias field — exclude from fields list to avoid SQL error
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          fields: ['*', { image: ['*'] as any }, { category: ['*'] as any }] as any,
          sort: ['sort'],
        })
      )
      .then((res) => setData(res as unknown as Product[]))
      .catch(setError)
      .finally(() => setLoading(false))
  }, [featured, categorySlug])

  return { data, loading, error }
}
