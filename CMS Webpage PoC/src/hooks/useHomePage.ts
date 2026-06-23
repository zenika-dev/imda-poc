import { useEffect, useState } from 'react'
import { directus } from '../lib/directus'
import { readSingleton } from '@directus/sdk'
import type { HomePage } from '../lib/types'

export function useHomePage() {
  const [data, setData] = useState<HomePage | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    directus
      .request(
        readSingleton('home_page', {
          fields: ['*', 'hero_image.*', 'about_teaser_image.*'],
        })
      )
      .then(setData)
      .catch(setError)
      .finally(() => setLoading(false))
  }, [])

  return { data, loading, error }
}
