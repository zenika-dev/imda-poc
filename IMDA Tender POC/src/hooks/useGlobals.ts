import { useEffect, useState } from 'react'
import { readSingleton } from '@directus/sdk'
import { directus } from '../lib/directus'
import type { Globals } from '../lib/types'

export function useGlobals() {
  const [data, setData] = useState<Globals | null>(null)

  useEffect(() => {
    directus
      .request(readSingleton('globals', { fields: ['*', 'logo.*', 'favicon.*'] }))
      .then((d) => setData(d as Globals))
      .catch(() => {})
  }, [])

  return data
}
