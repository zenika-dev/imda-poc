// ─────────────────────────────────────────────────────────────────────────────
// BLOCK SCHEMAS — single source of truth.
//
// This file is imported by BOTH:
//   • scripts/setup-directus.mjs  → creates each block collection + registers it
//     in the pages.blocks M2A `allowed_collections`.
//   • src/blocks/manifest.ts      → maps each collection to its React component.
//
// To add a block: append an entry here, add its component + registry line in
// manifest.ts, and re-run `npm run setup:directus`. The `add-block` skill does
// all three steps for you.
// ─────────────────────────────────────────────────────────────────────────────

/** @type {import('./blocks.config').BlockSchema[]} */
export const blockSchemas = [
  {
    collection: 'block_hero',
    name: 'Hero',
    icon: 'view_carousel',
    fields: [
      { field: 'eyebrow', type: 'string', meta: { interface: 'input' } },
      { field: 'headline', type: 'string', meta: { interface: 'input' } },
      { field: 'subheading', type: 'text', meta: { interface: 'input-multiline' } },
      { field: 'image', type: 'uuid', schema: {}, meta: { interface: 'file-image', special: ['file'] } },
      { field: 'cta_label', type: 'string', meta: { interface: 'input' } },
      { field: 'cta_url', type: 'string', meta: { interface: 'input' } },
      {
        field: 'variant',
        type: 'string',
        schema: { default_value: 'centered' },
        meta: {
          interface: 'select-dropdown',
          options: { choices: [
            { text: 'Centered', value: 'centered' },
            { text: 'Split', value: 'split' },
            { text: 'Full bleed', value: 'full' },
          ] },
        },
      },
    ],
  },
  {
    collection: 'block_rich_text',
    name: 'Rich Text',
    icon: 'article',
    fields: [
      { field: 'heading', type: 'string', meta: { interface: 'input' } },
      { field: 'body', type: 'text', meta: { interface: 'input-rich-text-html' } },
      {
        field: 'align',
        type: 'string',
        schema: { default_value: 'left' },
        meta: {
          interface: 'select-dropdown',
          options: { choices: [
            { text: 'Left', value: 'left' },
            { text: 'Center', value: 'center' },
          ] },
        },
      },
    ],
  },
  {
    collection: 'block_card_grid',
    name: 'Card Grid',
    icon: 'grid_view',
    fields: [
      { field: 'heading', type: 'string', meta: { interface: 'input' } },
      { field: 'subheading', type: 'text', meta: { interface: 'input-multiline' } },
      {
        field: 'columns',
        type: 'integer',
        schema: { default_value: 3 },
        meta: {
          interface: 'select-dropdown',
          options: { choices: [
            { text: '2 columns', value: 2 },
            { text: '3 columns', value: 3 },
            { text: '4 columns', value: 4 },
          ] },
        },
      },
      {
        field: 'cards',
        type: 'json',
        meta: {
          interface: 'list',
          options: {
            fields: [
              { field: 'icon', type: 'string', name: 'Icon', meta: { interface: 'input', note: 'Emoji or short label' } },
              { field: 'title', type: 'string', name: 'Title', meta: { interface: 'input' } },
              { field: 'text', type: 'string', name: 'Text', meta: { interface: 'input-multiline' } },
              { field: 'url', type: 'string', name: 'Link URL', meta: { interface: 'input' } },
            ],
          },
        },
      },
    ],
  },
  {
    collection: 'block_hero_carousel',
    name: 'Hero Carousel',
    icon: 'view_carousel',
    fields: [
      {
        field: 'slides',
        type: 'json',
        meta: {
          interface: 'list',
          options: {
            fields: [
              { field: 'headline', type: 'string', name: 'Headline', meta: { interface: 'input' } },
              { field: 'subheading', type: 'string', name: 'Subheading', meta: { interface: 'input-multiline' } },
              { field: 'image', type: 'string', name: 'Background Image URL', meta: { interface: 'input', note: 'Full image URL (https://...) or Directus file UUID' } },
              { field: 'cta_label', type: 'string', name: 'Button Label', meta: { interface: 'input' } },
              { field: 'cta_url', type: 'string', name: 'Button URL', meta: { interface: 'input' } },
            ],
          },
        },
      },
      {
        field: 'autoplay_interval',
        type: 'integer',
        schema: { default_value: 5000 },
        meta: { interface: 'input', note: 'Autoplay interval in ms (0 = off)' },
      },
    ],
  },
  {
    collection: 'block_cta',
    name: 'Call To Action',
    icon: 'ads_click',
    fields: [
      { field: 'heading', type: 'string', meta: { interface: 'input' } },
      { field: 'text', type: 'text', meta: { interface: 'input-multiline' } },
      { field: 'button_label', type: 'string', meta: { interface: 'input' } },
      { field: 'button_url', type: 'string', meta: { interface: 'input' } },
      {
        field: 'variant',
        type: 'string',
        schema: { default_value: 'banner' },
        meta: {
          interface: 'select-dropdown',
          options: { choices: [
            { text: 'Banner', value: 'banner' },
            { text: 'Boxed', value: 'boxed' },
          ] },
        },
      },
    ],
  },
]

/** Collection names of every block — used for the M2A allowed_collections list. */
export const blockCollections = blockSchemas.map((b) => b.collection)
