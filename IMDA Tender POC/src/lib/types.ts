// TypeScript types matching Directus collections.
// The block item types intentionally mirror the field definitions in
// src/blocks/blocks.config.js (the single source of truth for block schemas).

export interface DirectusFile {
  id: string
  filename_download: string
  title?: string
  type: string
  width?: number
  height?: number
}

// ─── Theming ────────────────────────────────────────────────────────────────

/**
 * One full "look" — colors, type, shape — stored as data so it can be edited
 * in Directus and applied at runtime as CSS variables. See src/lib/theme.ts.
 */
export interface DesignSystem {
  id: number
  name: string
  is_active: boolean
  color_background?: string
  color_surface?: string
  color_surface_alt?: string
  color_primary?: string
  color_primary_contrast?: string
  color_secondary?: string
  color_accent?: string
  color_text?: string
  color_text_muted?: string
  color_border?: string
  font_heading?: string
  font_body?: string
  font_url?: string
  radius?: string
  shadow?: string
  border_width?: string
}

// ─── Site chrome ──────────────────────────────────────────────────────────────

export interface Globals {
  site_name: string
  logo?: string | DirectusFile
  favicon?: string | DirectusFile
  footer_text?: string
}

export interface NavItem {
  id: number
  label: string
  url: string
  sort?: number
  description?: string
  image?: string | DirectusFile
  parent?: number | null
  children?: NavItem[]
}

// ─── Blocks ───────────────────────────────────────────────────────────────────

export interface HeroBlock {
  id: number
  eyebrow?: string
  headline: string
  subheading?: string
  image?: string | DirectusFile
  cta_label?: string
  cta_url?: string
  variant?: 'centered' | 'split' | 'full'
}

export interface RichTextBlock {
  id: number
  heading?: string
  body?: string
  align?: 'left' | 'center'
}

export interface Card {
  title?: string
  text?: string
  icon?: string
  url?: string
}

export interface CardGridBlock {
  id: number
  heading?: string
  subheading?: string
  columns?: number
  cards?: Card[]
}

export interface HeroCarouselSlide {
  headline: string
  subheading?: string
  image?: string
  cta_label?: string
  cta_url?: string
}

export interface HeroCarouselBlock {
  id: number
  slides?: HeroCarouselSlide[]
  autoplay_interval?: number
}

export interface CtaBlock {
  id: number
  heading?: string
  text?: string
  button_label?: string
  button_url?: string
  variant?: 'banner' | 'boxed'
}

/** A row in the pages_blocks M2A junction: which collection + the resolved item. */
export interface PageBlock {
  id: number
  collection: string
  sort?: number
  item: HeroBlock | HeroCarouselBlock | RichTextBlock | CardGridBlock | CtaBlock
}

export interface Page {
  id: number
  status: string
  title: string
  slug: string
  blocks?: PageBlock[]
}

/**
 * Every block component receives this. The renderer passes the resolved M2A
 * item; each component narrows it to its own block type (e.g. `item as HeroBlock`).
 */
export type BlockComponentProps = { item: PageBlock['item'] }

// ─── SDK schema ─────────────────────────────────────────────────────────────

export interface Schema {
  globals: Globals
  design_systems: DesignSystem[]
  navigation: NavItem[]
  pages: Page[]
  block_hero: HeroBlock[]
  block_hero_carousel: HeroCarouselBlock[]
  block_rich_text: RichTextBlock[]
  block_card_grid: CardGridBlock[]
  block_cta: CtaBlock[]
}
