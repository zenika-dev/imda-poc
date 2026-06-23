import { createContext, useContext } from 'react'
import type { DesignSystem } from './types'

export interface ThemeContextValue {
  systems: DesignSystem[]
  active: DesignSystem | null
  setActiveById: (id: number) => void
}

export const ThemeContext = createContext<ThemeContextValue>({
  systems: [],
  active: null,
  setActiveById: () => {},
})

export function useDesignSystem() {
  return useContext(ThemeContext)
}
