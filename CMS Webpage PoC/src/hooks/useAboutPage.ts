import { useEffect, useState } from 'react'
import { directus } from '../lib/directus'
import { readSingleton } from '@directus/sdk'
import type { AboutPage } from '../lib/types'

export function useAboutPage() {
  const [data, setData] = useState<AboutPage | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    directus
      .request(
        readSingleton('about_page', {
          fields: ['*', 'hero_image.*'],
        })
      )
      .then(setData)
      .catch(setError)
      .finally(() => setLoading(false))
  }, [])

  return { data, loading, error }
}
