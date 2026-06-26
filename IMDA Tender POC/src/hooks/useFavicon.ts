import { useEffect } from 'react'
import { assetUrl } from '../lib/assets'
import { useGlobals } from './useGlobals'

export function useFavicon() {
  const globals = useGlobals()

  useEffect(() => {
    const url = assetUrl(globals?.favicon)
    if (!url) return

    let link = document.querySelector<HTMLLinkElement>("link[rel~='icon']")
    if (!link) {
      link = document.createElement('link')
      link.rel = 'icon'
      document.head.appendChild(link)
    }
    link.href = url
  }, [globals?.favicon])
}
