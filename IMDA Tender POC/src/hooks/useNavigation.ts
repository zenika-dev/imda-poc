import { useEffect, useState } from 'react'
import { readItems } from '@directus/sdk'
import { directus } from '../lib/directus'
import type { NavItem } from '../lib/types'

export function useNavigation() {
  const [items, setItems] = useState<NavItem[]>([])

  useEffect(() => {
    directus
      .request(readItems('navigation', { fields: ['*'], sort: ['sort'], limit: -1 }))
      .then((flat) => {
        const map = new Map<number, NavItem>()
        for (const item of flat) map.set(item.id, { ...(item as NavItem), children: [] })

        const roots: NavItem[] = []
        for (const item of map.values()) {
          const parentId = item.parent
          if (parentId == null) {
            roots.push(item)
          } else if (typeof parentId === 'number' && map.has(parentId)) {
            map.get(parentId)!.children!.push(item)
          } else {
            roots.push(item)
          }
        }
        setItems(roots)
      })
      .catch(() => {})
  }, [])

  return items
}
