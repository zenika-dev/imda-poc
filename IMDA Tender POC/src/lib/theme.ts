import type { DesignSystem } from './types'

/**
 * Maps a `design_systems` row to the CSS custom properties declared in index.css.
 * Only defined values are emitted, so partial design systems fall back to the
 * IMDA defaults baked into the @theme block.
 */
export function designSystemToVars(ds: DesignSystem): Record<string, string> {
  const pairs: Array<[string, string | undefined]> = [
    ['--color-background', ds.color_background],
    ['--color-surface', ds.color_surface],
    ['--color-surface-alt', ds.color_surface_alt],
    ['--color-primary', ds.color_primary],
    ['--color-primary-contrast', ds.color_primary_contrast],
    ['--color-secondary', ds.color_secondary],
    ['--color-accent', ds.color_accent],
    ['--color-text', ds.color_text],
    ['--color-text-muted', ds.color_text_muted],
    ['--color-border', ds.color_border],
    ['--font-heading', ds.font_heading],
    ['--font-body', ds.font_body],
    ['--radius-base', ds.radius],
    ['--shadow-card', ds.shadow],
    ['--border-width', ds.border_width],
  ]

  const vars: Record<string, string> = {}
  for (const [key, value] of pairs) {
    if (value) vars[key] = value
  }
  return vars
}

/** Applies a design system's variables to the document root. */
export function applyDesignSystem(ds: DesignSystem) {
  const vars = designSystemToVars(ds)
  const root = document.documentElement
  for (const [key, value] of Object.entries(vars)) {
    root.style.setProperty(key, value)
  }

  // Load web fonts on demand (Google Fonts URL stored on the design system).
  if (ds.font_url) {
    let link = document.getElementById('ds-fonts') as HTMLLinkElement | null
    if (!link) {
      link = document.createElement('link')
      link.id = 'ds-fonts'
      link.rel = 'stylesheet'
      document.head.appendChild(link)
    }
    if (link.href !== ds.font_url) link.href = ds.font_url
  }
}
