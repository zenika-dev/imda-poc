import { useEffect, useState } from 'react'
import { directus } from '../lib/directus'
import { readItems } from '@directus/sdk'
import type { Feature } from '../lib/types'

export function useFeatures() {
  const [data, setData] = useState<Feature[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    directus
      .request(readItems('features', { sort: ['sort'] }))
      .then(setData)
      .catch(setError)
      .finally(() => setLoading(false))
  }, [])

  return { data, loading, error }
}
