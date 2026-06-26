import type { ComponentType } from 'react'
import type { BlockComponentProps } from '../lib/types'
import { blockSchemas, blockCollections } from './blocks.config.js'
import { Hero } from './components/Hero'
import { HeroCarousel } from './components/HeroCarousel'
import { RichText } from './components/RichText'
import { CardGrid } from './components/CardGrid'
import { Cta } from './components/Cta'

/**
 * Maps each block collection name → its React component. Paired with the schema
 * SSOT in blocks.config.js. The `add-block` skill adds one line here per block.
 */
export const blockRegistry: Record<string, ComponentType<BlockComponentProps>> = {
  block_hero: Hero,
  block_hero_carousel: HeroCarousel,
  block_rich_text: RichText,
  block_card_grid: CardGrid,
  block_cta: Cta,
}

export { blockSchemas, blockCollections }
