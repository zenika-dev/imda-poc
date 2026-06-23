import { useEffect, useState } from 'react'
import { directus } from '../lib/directus'
import { readItems } from '@directus/sdk'
import type { TeamMember } from '../lib/types'

export function useTeamMembers() {
  const [data, setData] = useState<TeamMember[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    directus
      .request(
        readItems('team_members', {
          fields: ['*', 'photo.*'],
          sort: ['sort'],
        })
      )
      .then(setData)
      .catch(setError)
      .finally(() => setLoading(false))
  }, [])

  return { data, loading, error }
}
