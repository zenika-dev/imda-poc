import { blockRegistry } from './manifest'
import type { PageBlock } from '../lib/types'

/**
 * Renders an ordered list of M2A page blocks by looking each one up in the
 * registry. Unknown block types are skipped (e.g. a collection added in Directus
 * before its component ships).
 */
export function BlockRenderer({ blocks }: { blocks?: PageBlock[] }) {
  if (!blocks?.length) return null
  return (
    <>
      {blocks.map((block) => {
        const Component = blockRegistry[block.collection]
        if (!Component || !block.item) return null
        return <Component key={`${block.collection}-${block.id}`} item={block.item} />
      })}
    </>
  )
}
