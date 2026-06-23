import { useEffect, useState } from 'react'
import { directus } from '../lib/directus'
import { readSingleton } from '@directus/sdk'
import type { Settings } from '../lib/types'

export function useSettings() {
  const [data, setData] = useState<Settings | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    directus
      .request(readSingleton('settings', { fields: ['*', 'logo.*', 'favicon.*'] }))
      .then(setData)
      .catch(setError)
      .finally(() => setLoading(false))
  }, [])

  return { data, loading, error }
}
