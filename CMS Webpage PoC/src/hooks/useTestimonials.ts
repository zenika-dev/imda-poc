import { useEffect, useState } from 'react'
import { directus } from '../lib/directus'
import { readItems } from '@directus/sdk'
import type { Testimonial } from '../lib/types'

export function useTestimonials() {
  const [data, setData] = useState<Testimonial[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    directus
      .request(
        readItems('testimonials', {
          fields: ['*', 'avatar.*'],
          sort: ['sort'],
        })
      )
      .then(setData)
      .catch(setError)
      .finally(() => setLoading(false))
  }, [])

  return { data, loading, error }
}
