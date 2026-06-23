import { useEffect, useState } from 'react'
import { readItems } from '@directus/sdk'
import { directus } from '../lib/directus'
import type { DesignSystem } from '../lib/types'
import { applyDesignSystem } from '../lib/theme'
import { ThemeContext } from '../lib/themeContext'

/**
 * Loads design systems from Directus and applies the active one as CSS variables.
 * Switching the active design system reskins the whole site at runtime — no
 * rebuild, no deploy. This is the FE side of "theming = data".
 */
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [systems, setSystems] = useState<DesignSystem[]>([])
  const [active, setActive] = useState<DesignSystem | null>(null)

  useEffect(() => {
    directus
      .request(readItems('design_systems', { limit: -1, sort: ['id'] }))
      .then((rows) => {
        const list = rows as DesignSystem[]
        setSystems(list)
        const initial = list.find((d) => d.is_active) ?? list[0] ?? null
        if (initial) {
          setActive(initial)
          applyDesignSystem(initial)
        }
      })
      .catch(() => {
        // Directus not reachable — fall back to the IMDA defaults in index.css.
      })
  }, [])

  function setActiveById(id: number) {
    const next = systems.find((d) => d.id === id)
    if (next) {
      setActive(next)
      applyDesignSystem(next)
    }
  }

  return (
    <ThemeContext.Provider value={{ systems, active, setActiveById }}>
      {children}
    </ThemeContext.Provider>
  )
}
