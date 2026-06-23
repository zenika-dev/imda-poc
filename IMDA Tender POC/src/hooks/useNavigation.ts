import { useEffect, useState } from 'react'
import { readItems } from '@directus/sdk'
import { directus } from '../lib/directus'
import type { NavItem } from '../lib/types'

export function useNavigation() {
  const [items, setItems] = useState<NavItem[]>([])

  useEffect(() => {
    directus
      .request(readItems('navigation', { sort: ['sort'], limit: -1 }))
      .then((rows) => setItems(rows as NavItem[]))
      .catch(() => {})
  }, [])

  return items
}
