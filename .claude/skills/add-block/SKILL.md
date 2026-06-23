---
name: add-block
description: Add a new content block (section type) to the IMDA Tender POC — scaffolds the Directus collection schema, the React component, the registry entry, and the types so content managers can use it. Use when asked to "add a block", "add a section type", "create a new block", or extend the page builder.
---

# Add a block to the IMDA Tender POC

Adds one new block end-to-end so it appears in Directus (as a choice in a page's
`blocks` M2A) and renders on the site. All paths are under `IMDA Tender POC/`.

Read `IMDA Tender POC/CLAUDE.md` first — follow its hard rules (semantic tokens
only, CVA variants, one block signature).

## 1. Gather inputs

Ask the user (or infer from the request):
- **Block name** — Title Case, e.g. `Stat Band`. Derive:
  - `collection` = `block_` + snake_case, e.g. `block_stat_band`
  - component name = PascalCase, e.g. `StatBand`
- **Fields** — name, type (string / text / uuid file / json / integer / select),
  and any select choices or variant options.
- **Material icon** name for the Directus collection (e.g. `bar_chart`).

## 2. Edit the schema SSOT

In `IMDA Tender POC/src/blocks/blocks.config.js`, append a new entry to
`blockSchemas` matching the existing shape (`collection`, `name`, `icon`,
`fields[]`). Use the existing blocks as templates for each field interface:
- string → `{ field, type: 'string', meta: { interface: 'input' } }`
- long text → `meta: { interface: 'input-multiline' }` or `'input-rich-text-html'`
- image → `{ field, type: 'uuid', schema: {}, meta: { interface: 'file-image', special: ['file'] } }`
- repeater → `type: 'json', meta: { interface: 'list', options: { fields: [...] } }`
- variant/select → `type: 'string', schema: { default_value }, meta: { interface: 'select-dropdown', options: { choices } }`

## 3. Add types

In `IMDA Tender POC/src/lib/types.ts`:
- Add an `XBlock` interface (fields optional except required ones, `id: number`).
- Add `XBlock` to the `PageBlock['item']` union.
- Add `block_x: XBlock[]` to the `Schema` interface.

## 4. Create the component

Create `IMDA Tender POC/src/blocks/components/<Name>.tsx`. Template:

```tsx
import { Section } from '../../components/ui/Section'
import type { BlockComponentProps, XBlock } from '../../lib/types'

export function Name({ item }: BlockComponentProps) {
  const data = item as XBlock
  return (
    <Section>
      {/* semantic tokens only: bg-*, text-*, rounded-base, shadow-card, font-heading */}
    </Section>
  )
}
```

Reuse `Section`, `Container`, `Button` from `src/components/ui/`. For images use
`assetUrl` from `src/lib/assets`.

## 5. Register it

In `IMDA Tender POC/src/blocks/manifest.ts`, import the component and add one line
to `blockRegistry`: `block_x: Name,`.

## 6. Provision + verify

- `cd "IMDA Tender POC" && npm run lint && npm run build` — must be clean.
- Re-run provisioning so Directus gets the new collection + M2A registration:
  `DIRECTUS_TOKEN=… npm run setup:directus` (idempotent; only the new block is added).
- Confirm: in Directus, open a page → add a block → the new type is selectable.

Report the new collection name and the file paths you created/edited.
