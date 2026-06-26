#!/usr/bin/env node
/**
 * Directus provisioning for the IMDA Tender POC.
 * Run: DIRECTUS_TOKEN=xxx npm run setup:directus
 *
 * Creates: design_systems, globals, navigation, pages (+ a `blocks` many-to-any
 * field), and one collection per block (imported from the SAME blocks.config.js
 * the frontend uses). Grants public read + seeds IMDA-style content and two
 * design systems. Re-running is safe — existing collections are skipped.
 */

import { blockSchemas, blockCollections } from '../src/blocks/blocks.config.js'
import { readFileSync } from 'fs'
import { dirname, join } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))

const BASE_URL = process.env.DIRECTUS_URL || 'http://localhost:8055'
const TOKEN = process.env.DIRECTUS_TOKEN
const EMAIL = process.env.DIRECTUS_EMAIL || 'admin@example.com'
const PASSWORD = process.env.DIRECTUS_PASSWORD || 'password'
let cachedToken = TOKEN

async function getToken() {
  if (cachedToken) return cachedToken
  const res = await fetch(`${BASE_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: EMAIL, password: PASSWORD }),
  })
  const json = await res.json()
  cachedToken = json.data?.access_token
  return cachedToken
}

async function api(method, path, body) {
  const token = await getToken()
  const res = await fetch(`${BASE_URL}${path}`, {
    method,
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
  })
  if (!res.ok) {
    const err = await res.text()
    console.warn(`  ⚠️  ${method} ${path} → ${res.status}: ${err.slice(0, 200)}`)
    return null
  }
  return res.json()
}

async function uploadFile(filename) {
  const token = await getToken()
  const ext = filename.split('.').pop()
  const mimes = { webp: 'image/webp', jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png' }
  const filePath = join(__dirname, '../public/images', filename)
  let buf
  try { buf = readFileSync(filePath) } catch {
    console.warn(`  ⚠️  uploadFile: ${filename} not found at ${filePath}`)
    return null
  }
  const fd = new FormData()
  fd.append('file', new Blob([buf], { type: mimes[ext] ?? 'application/octet-stream' }), filename)
  const res = await fetch(`${BASE_URL}/files`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body: fd,
  })
  if (!res.ok) {
    const err = await res.text()
    console.warn(`  ⚠️  upload ${filename} → ${res.status}: ${err.slice(0, 200)}`)
    return null
  }
  return (await res.json()).data?.id ?? null
}

async function importFileFromUrl(url, title) {
  const res = await api('POST', '/files/import', { url, data: { title } })
  return res?.data?.id ?? null
}

// ─── Core collections ────────────────────────────────────────────────────────

const select = (choices, def) => ({
  type: 'string',
  schema: def ? { default_value: def } : {},
  meta: { interface: 'select-dropdown', options: { choices } },
})

const CORE_COLLECTIONS = [
  {
    collection: 'design_systems',
    schema: {},
    meta: { icon: 'palette', note: 'A full look — colors, type, shape — applied at runtime as CSS variables' },
    fields: [
      { field: 'name', type: 'string', meta: { interface: 'input' } },
      { field: 'is_active', type: 'boolean', schema: { default_value: false }, meta: { interface: 'boolean', note: 'The active look. Keep exactly one active.' } },
      { field: 'color_background', type: 'string', meta: { interface: 'select-color' } },
      { field: 'color_surface', type: 'string', meta: { interface: 'select-color' } },
      { field: 'color_surface_alt', type: 'string', meta: { interface: 'select-color' } },
      { field: 'color_primary', type: 'string', meta: { interface: 'select-color' } },
      { field: 'color_primary_contrast', type: 'string', meta: { interface: 'select-color' } },
      { field: 'color_secondary', type: 'string', meta: { interface: 'select-color' } },
      { field: 'color_accent', type: 'string', meta: { interface: 'select-color' } },
      { field: 'color_text', type: 'string', meta: { interface: 'select-color' } },
      { field: 'color_text_muted', type: 'string', meta: { interface: 'select-color' } },
      { field: 'color_border', type: 'string', meta: { interface: 'select-color' } },
      { field: 'font_heading', type: 'string', meta: { interface: 'input', note: "CSS font-family stack" } },
      { field: 'font_body', type: 'string', meta: { interface: 'input', note: 'CSS font-family stack' } },
      { field: 'font_url', type: 'string', meta: { interface: 'input', note: 'Optional Google Fonts stylesheet URL' } },
      { field: 'radius', type: 'string', meta: { interface: 'input', note: 'Base corner radius, e.g. 12px' } },
      { field: 'shadow', type: 'string', meta: { interface: 'input', note: 'CSS box-shadow for cards' } },
      { field: 'border_width', type: 'string', meta: { interface: 'input', note: 'e.g. 1px' } },
    ],
  },
  {
    collection: 'globals',
    schema: {},
    meta: { singleton: true, icon: 'settings', note: 'Global site settings' },
    fields: [
      { field: 'site_name', type: 'string', meta: { interface: 'input' } },
      { field: 'logo', type: 'uuid', schema: {}, meta: { interface: 'file-image', special: ['file'] } },
      { field: 'favicon', type: 'uuid', schema: {}, meta: { interface: 'file-image', special: ['file'], note: 'Browser tab icon (ICO, PNG, or SVG)' } },
      { field: 'footer_text', type: 'text', meta: { interface: 'input-multiline' } },
    ],
  },
  {
    collection: 'navigation',
    schema: {},
    meta: { icon: 'menu', sort_field: 'sort', note: 'Main navbar items' },
    fields: [
      { field: 'sort', type: 'integer', meta: { interface: 'input', hidden: true } },
      { field: 'label', type: 'string', meta: { interface: 'input' } },
      { field: 'url', type: 'string', meta: { interface: 'input', note: 'Internal (/slug) or external (https://...)' } },
    ],
  },
  {
    collection: 'pages',
    schema: {},
    meta: { icon: 'description', note: 'Composable pages — built from blocks' },
    fields: [
      { field: 'status', ...select([{ text: 'Published', value: 'published' }, { text: 'Draft', value: 'draft' }], 'published') },
      { field: 'title', type: 'string', meta: { interface: 'input' } },
      { field: 'slug', type: 'string', meta: { interface: 'input', note: 'URL path, e.g. who-we-are (use "home" for /)' } },
    ],
  },
]

// ─── Many-to-any: pages.blocks ───────────────────────────────────────────────

async function createBlocksM2A() {
  // 1. Alias field on pages.
  let res = await api('POST', '/fields/pages', {
    field: 'blocks',
    type: 'alias',
    meta: { interface: 'list-m2a', special: ['m2a'], options: { enableCreate: true, enableSelect: false } },
  })
  console.log(res ? '  ✅ pages.blocks (M2A field)' : '  ⏭️  pages.blocks field')

  // 2. Junction collection.
  res = await api('POST', '/collections', {
    collection: 'pages_blocks',
    schema: {},
    meta: { hidden: true, icon: 'import_export' },
    fields: [
      { field: 'pages_id', type: 'integer', schema: {}, meta: { hidden: true } },
      { field: 'collection', type: 'string', schema: {}, meta: { hidden: true } },
      { field: 'item', type: 'string', schema: {}, meta: { hidden: true } },
      { field: 'sort', type: 'integer', schema: {}, meta: { hidden: true } },
    ],
  })
  console.log(res ? '  ✅ pages_blocks (junction)' : '  ⏭️  pages_blocks junction')

  // 3. Junction → pages (M2O side of the O2M `blocks`).
  res = await api('POST', '/relations', {
    collection: 'pages_blocks',
    field: 'pages_id',
    related_collection: 'pages',
    schema: { on_delete: 'SET NULL' },
    meta: {
      many_collection: 'pages_blocks',
      many_field: 'pages_id',
      one_collection: 'pages',
      one_field: 'blocks',
      sort_field: 'sort',
      junction_field: 'item',
    },
  })
  console.log(res ? '  ✅ pages_blocks.pages_id → pages' : '  ⏭️  pages_blocks.pages_id')

  // 4. Junction → any block collection (the "any" side).
  res = await api('POST', '/relations', {
    collection: 'pages_blocks',
    field: 'item',
    related_collection: null,
    meta: {
      many_collection: 'pages_blocks',
      many_field: 'item',
      one_collection: null,
      one_collection_field: 'collection',
      one_allowed_collections: blockCollections,
      junction_field: 'pages_id',
      sort_field: 'sort',
    },
  })
  console.log(res ? `  ✅ pages_blocks.item → [${blockCollections.join(', ')}]` : '  ⏭️  pages_blocks.item')
}

// ─── File relations ──────────────────────────────────────────────────────────

function collectFileFields() {
  const map = { globals: ['logo', 'favicon'] }
  for (const b of blockSchemas) {
    const files = b.fields.filter((f) => f.meta?.special?.includes('file')).map((f) => f.field)
    if (files.length) map[b.collection] = files
  }
  return map
}

async function createFileRelations() {
  for (const [collection, fields] of Object.entries(collectFileFields())) {
    for (const field of fields) {
      const res = await api('POST', '/relations', {
        collection,
        field,
        related_collection: 'directus_files',
        schema: { on_delete: 'SET NULL' },
        meta: { many_collection: collection, many_field: field, one_collection: 'directus_files' },
      })
      console.log(res ? `  ✅ ${collection}.${field} → directus_files` : `  ⏭️  ${collection}.${field}`)
    }
  }
}

// ─── Navigation dropdown fields (parent + description + image) ───────────────

async function addNavigationDropdownFields() {
  let res = await api('POST', '/fields/navigation', {
    field: 'parent',
    type: 'integer',
    schema: { is_nullable: true },
    meta: { interface: 'select-dropdown-m2o', note: 'Parent item — leave empty for top-level' },
  })
  console.log(res ? '  ✅ navigation.parent' : '  ⏭️  navigation.parent')

  res = await api('POST', '/fields/navigation', {
    field: 'description',
    type: 'text',
    meta: { interface: 'input-multiline', note: 'Short description shown in the mega-menu panel' },
  })
  console.log(res ? '  ✅ navigation.description' : '  ⏭️  navigation.description')

  res = await api('POST', '/fields/navigation', {
    field: 'image',
    type: 'uuid',
    schema: {},
    meta: { interface: 'file-image', special: ['file'] },
  })
  console.log(res ? '  ✅ navigation.image' : '  ⏭️  navigation.image')

  // Self-referential M2O: navigation.parent → navigation (exposes `children` O2M alias)
  {
    const existing = await api('GET', '/relations/navigation/parent')
    if (existing?.data) {
      const patched = await api('PATCH', '/relations/navigation/parent', {
        meta: { one_collection: 'navigation', one_field: 'children', sort_field: 'sort' },
      })
      console.log(patched ? '  ✅ navigation.parent → navigation (self-ref updated)' : '  ⚠️  navigation.parent relation (patch failed)')
    } else {
      const created = await api('POST', '/relations', {
        collection: 'navigation',
        field: 'parent',
        related_collection: 'navigation',
        schema: { on_delete: 'SET NULL' },
        meta: {
          many_collection: 'navigation',
          many_field: 'parent',
          one_collection: 'navigation',
          one_field: 'children',
          sort_field: 'sort',
        },
      })
      console.log(created ? '  ✅ navigation.parent → navigation (self-ref)' : '  ⚠️  navigation.parent relation (failed)')
    }
  }

  res = await api('POST', '/relations', {
    collection: 'navigation',
    field: 'image',
    related_collection: 'directus_files',
    schema: { on_delete: 'SET NULL' },
    meta: { many_collection: 'navigation', many_field: 'image', one_collection: 'directus_files' },
  })
  console.log(res ? '  ✅ navigation.image → directus_files' : '  ⏭️  navigation.image relation')
}

// ─── Public read permissions ─────────────────────────────────────────────────

// Directus v11: permissions reference a policy ID. Default Public policy:
const PUBLIC_POLICY_ID = 'abf8a154-5b1c-4a46-ac9c-7300570f4f17'

// Fields allowed per collection. navigation needs `children.*` so the
// O2M self-referential alias is traversable by the public policy.
const COLLECTION_FIELDS = {}

async function setPublicPermissions() {
  const collections = [
    'design_systems', 'globals', 'navigation', 'pages', 'pages_blocks',
    'directus_files', ...blockCollections,
  ]
  for (const collection of collections) {
    const fields = COLLECTION_FIELDS[collection] ?? ['*']
    const res = await api('POST', '/permissions', {
      collection,
      action: 'read',
      policy: PUBLIC_POLICY_ID,
      permissions: {},
      fields,
    })
    // POST fails if the permission already exists — find and PATCH it instead
    if (!res) {
      const existing = await api('GET', `/permissions?filter[collection][_eq]=${collection}&filter[action][_eq]=read&filter[policy][_eq]=${PUBLIC_POLICY_ID}&limit=1`)
      const id = existing?.data?.[0]?.id
      if (id) {
        const patched = await api('PATCH', `/permissions/${id}`, { fields })
        console.log(patched ? `  ✅ ${collection} (public read — updated)` : `  ⚠️  ${collection} (patch failed)`)
      } else {
        console.log(`  ⏭️  ${collection}`)
      }
    } else {
      console.log(`  ✅ ${collection} (public read)`)
    }
  }
}

// ─── Seed ────────────────────────────────────────────────────────────────────

async function seedData() {
  const year = new Date().getFullYear()

  // ── Design systems ──────────────────────────────────────────────────────────
  const existingDS = await api('GET', '/items/design_systems?limit=1&fields=id')
  if (existingDS?.data?.length > 0) {
    console.log('  ⏭️  design_systems (already seeded)')
  } else {
    const res = await api('POST', '/items/design_systems', [
      {
        name: 'IMDA', is_active: true,
        color_background: '#ffffff', color_surface: '#f5f3fa', color_surface_alt: '#ebe7f5',
        color_primary: '#5b2a86', color_primary_contrast: '#ffffff',
        color_secondary: '#e6007e', color_accent: '#ff6b35',
        color_text: '#1c1330', color_text_muted: '#6b6478', color_border: '#e2dced',
        font_heading: "'Poppins', system-ui, sans-serif", font_body: "'Inter', system-ui, sans-serif",
        font_url: 'https://fonts.googleapis.com/css2?family=Poppins:wght@500;600;700&family=Inter:wght@400;500;600&display=swap',
        radius: '12px', shadow: '0 10px 30px -10px rgba(43, 26, 107, 0.25)', border_width: '1px',
      },
      {
        name: 'SGDS Clean', is_active: false,
        color_background: '#ffffff', color_surface: '#f0f4f8', color_surface_alt: '#e1e8f0',
        color_primary: '#1357c9', color_primary_contrast: '#ffffff',
        color_secondary: '#00a3a3', color_accent: '#f79009',
        color_text: '#1a1a1a', color_text_muted: '#5b6b7b', color_border: '#d0d9e3',
        font_heading: "'Inter', system-ui, sans-serif", font_body: "'Inter', system-ui, sans-serif",
        font_url: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap',
        radius: '4px', shadow: '0 1px 2px rgba(0, 0, 0, 0.08)', border_width: '1px',
      },
    ])
    console.log(res ? '  ✅ design_systems seeded' : '  ⚠️  design_systems failed')
  }

  // ── Globals (PATCH is always safe) ─────────────────────────────────────────
  const logoId = await importFileFromUrl(
    'https://www.imda.gov.sg/assets/45d45448-2de8-424a-ae25-cf45b181e3d9',
    'IMDA Logo',
  )
  console.log(logoId ? `  ✅ globals logo uploaded → ${logoId}` : '  ⚠️  globals logo upload failed (skipped)')
  const faviconId = await importFileFromUrl(
    'https://www.imda.gov.sg/favicon.ico',
    'IMDA Favicon',
  )
  console.log(faviconId ? `  ✅ globals favicon uploaded → ${faviconId}` : '  ⚠️  globals favicon upload failed (skipped)')
  const gRes = await api('PATCH', '/items/globals', {
    site_name: 'IMDA',
    footer_text: `© ${year} Info-communications Media Development Authority. Proof of concept.`,
    ...(logoId ? { logo: logoId } : {}),
    ...(faviconId ? { favicon: faviconId } : {}),
  })
  console.log(gRes ? '  ✅ globals seeded' : '  ⏭️  globals')

  // ── Navigation ──────────────────────────────────────────────────────────────
  const existingNav = await api('GET', '/items/navigation?limit=1&fields=id')
  if (existingNav?.data?.length > 0) {
    console.log('  ⏭️  navigation (already seeded — delete all items in Directus admin to re-seed)')
  } else {
    const topNavRes = await api('POST', '/items/navigation', [
      { label: 'About IMDA', url: '#', sort: 1, description: "Learn how we as the Infocomm Media Development Authority (IMDA) drive Singapore's digital transformation by building a vibrant digital economy and an inclusive digital society." },
      { label: 'Programmes & Grants', url: '/programmes', sort: 2 },
      { label: 'Regulations & Licences', url: '/regulations', sort: 3, description: 'As a regulator, we seek a vibrant business environment where businesses thrive and consumer interests are protected.' },
      { label: 'Proposal Submission', url: '/proposal-submission', sort: 4 },
      { label: 'Activities', url: '/activities', sort: 5 },
      { label: 'Resources', url: '/resources', sort: 6, description: 'Read shareworthy content and our latest news' },
    ])
    console.log(topNavRes ? '  ✅ navigation top-level seeded' : '  ⚠️  navigation failed')

    if (topNavRes) {
      const topItems = topNavRes.data ?? []
      const byLabel = Object.fromEntries(topItems.map((n) => [n.label, n.id]))

      const aboutParent = byLabel['About IMDA']
      const regulationsParent = byLabel['Regulations & Licences']
      const resourcesParent = byLabel['Resources']

      // Upload About IMDA nav images → collect UUIDs for image field
      const aboutImgIds = {}
      if (aboutParent) {
        console.log('  📤 Uploading About IMDA nav images...')
        for (const f of ['nav-who-we-are.webp', 'nav-research-statistics.webp', 'nav-business-innovation.webp', 'nav-emerging-technologies.webp']) {
          aboutImgIds[f] = await uploadFile(f)
          console.log(aboutImgIds[f] ? `    ✅ ${f} → ${aboutImgIds[f]}` : `    ⚠️  ${f} (skipped)`)
        }
      }

      const children = []
      if (aboutParent) {
        children.push(
          { label: 'Who We Are', url: '/who-we-are', sort: 1, parent: aboutParent, description: 'Our Identity, Leadership and Accolades', image: aboutImgIds['nav-who-we-are.webp'] },
          { label: 'Research & Statistics', url: '/research-statistics', sort: 2, parent: aboutParent, description: "Singapore's Digital Economy and Society, in numbers", image: aboutImgIds['nav-research-statistics.webp'] },
          { label: 'Business Innovation', url: '/business-innovation', sort: 3, parent: aboutParent, description: 'Discover innovation opportunities and the different programmes we offer', image: aboutImgIds['nav-business-innovation.webp'] },
          { label: 'Emerging Technologies & Research', url: '/emerging-technologies', sort: 4, parent: aboutParent, description: 'Enabling businesses and academia with new technologies', image: aboutImgIds['nav-emerging-technologies.webp'] },
        )
      }
      // Upload Regulations & Licences nav images → collect UUIDs
      const regImgIds = {}
      if (regulationsParent) {
        console.log('  📤 Uploading Regulations & Licences nav images...')
        for (const f of ['nav-regulations.webp', 'nav-licences.webp']) {
          regImgIds[f] = await uploadFile(f)
          console.log(regImgIds[f] ? `    ✅ ${f} → ${regImgIds[f]}` : `    ⚠️  ${f} (skipped)`)
        }
      }

      if (regulationsParent) {
        children.push(
          { label: 'Regulations', url: '/regulations', sort: 1, parent: regulationsParent, description: 'IMDA has put in place a number of guidelines, acts, and codes of practices to bring clarity to the industry as well as provide more informed choices for consumers.', image: regImgIds['nav-regulations.webp'] },
          { label: 'Licences', url: '/licences', sort: 2, parent: regulationsParent, description: 'IMDA administers various licences, creating a level playing field for the various industry players and licensees.', image: regImgIds['nav-licences.webp'] },
        )
      }

      // Upload Resources nav images → collect UUIDs
      const resImgIds = {}
      if (resourcesParent) {
        console.log('  📤 Uploading Resources nav images...')
        for (const f of ['nav-blog.webp', 'nav-press-releases.webp', 'nav-innovative-tech.webp']) {
          resImgIds[f] = await uploadFile(f)
          console.log(resImgIds[f] ? `    ✅ ${f} → ${resImgIds[f]}` : `    ⚠️  ${f} (skipped)`)
        }
      }

      if (resourcesParent) {
        children.push(
          { label: 'Blog', url: '/blog', sort: 1, parent: resourcesParent, description: 'Success stories and exclusive thought leadership content by IMDA', image: resImgIds['nav-blog.webp'] },
          { label: 'Press Releases, Factsheets & Speeches', url: '/press-releases', sort: 2, parent: resourcesParent, description: 'Stay up-to-date with our latest press announcements and speeches', image: resImgIds['nav-press-releases.webp'] },
          { label: 'Innovative Tech Companies Directory', url: '/innovative-tech-companies', sort: 3, parent: resourcesParent, description: 'Read about the companies that have been enrolled under IMDA', image: resImgIds['nav-innovative-tech.webp'] },
        )
      }

      if (children.length) {
        const childRes = await api('POST', '/items/navigation', children)
        console.log(childRes ? '  ✅ navigation sub-items seeded' : '  ⚠️  navigation sub-items failed')
      }
    }
  }

  // ── Pages ───────────────────────────────────────────────────────────────────
  const existingPages = await api('GET', '/items/pages?limit=1&fields=id')
  if (existingPages?.data?.length > 0) {
    console.log('  ⏭️  pages (already seeded — delete all items in Directus admin to re-seed)')
    return
  }

  console.log('  📤 Uploading hero carousel images...')
  const heroImgIds = {}
  for (const f of ['hero-1.jpg', 'hero-2.jpg', 'hero-3.jpg', 'hero-4.jpg', 'hero-5.jpg']) {
    heroImgIds[f] = await uploadFile(f)
    console.log(heroImgIds[f] ? `    ✅ ${f} → ${heroImgIds[f]}` : `    ⚠️  ${f} (skipped)`)
  }

  const pages = [
    {
      status: 'published', title: 'Home', slug: 'home',
      blocks: [
        { collection: 'block_hero_carousel', sort: 1, item: {
          autoplay_interval: 0,
          slides: [
            {
              headline: 'Online Safety Assessment Report 2025',
              subheading: 'IMDA identifies both improvements and weaknesses in the Designated Social Media Services\' (DSMSs) online safety measures. See how the DSMSs measure up.',
              image: heroImgIds['hero-1.jpg'],
              cta_label: 'Download the report',
              cta_url: '#',
            },
            {
              headline: 'Keeping Young Users Safe Online',
              subheading: 'From 1 April 2026, designated app stores in Singapore are required to implement age assurance measures to prevent users younger than 18 from accessing and downloading age-inappropriate apps.',
              image: heroImgIds['hero-2.jpg'],
              cta_label: 'Learn more',
              cta_url: '#',
            },
            {
              headline: 'Solve your business challenges through digital',
              subheading: 'Visit SMEs Go Digital (formerly known as CTO-as-a-Service), a one-stop platform that supports SMEs to reduce costs and boost profits.',
              image: heroImgIds['hero-3.jpg'],
              cta_label: 'Learn more',
              cta_url: '#',
            },
            {
              headline: 'Committee of Supply 2026',
              subheading: 'Building Singapore\'s digital capability in a digital age. IMDA\'s priorities focus on thriving together in the digital age and building our digital community.',
              image: heroImgIds['hero-4.jpg'],
              cta_label: 'Learn more',
              cta_url: '#',
            },
            {
              headline: 'Upskill your team to get bigger in tech',
              subheading: 'Stay relevant with tech and AI skills through our training programmes.',
              image: heroImgIds['hero-5.jpg'],
              cta_label: 'Learn more',
              cta_url: '#',
            },
          ],
        } },
        { collection: 'block_card_grid', sort: 2, item: {
          heading: 'What we do', columns: 3,
          cards: [
            { icon: '📡', title: 'Develop Infocomm Media', text: 'Grow a competitive sector and a skilled, future-ready workforce.' },
            { icon: '🛡️', title: 'Regulate & Protect', text: 'Safeguard consumers and enable trusted digital services.', url: '/regulations' },
            { icon: '🚀', title: 'Drive Digital Adoption', text: 'Help businesses and people thrive in a digital-first Singapore.', url: '/programmes' },
          ],
        } },
        { collection: 'block_cta', sort: 3, item: {
          heading: 'Partner with IMDA',
          text: 'Grants and programmes to accelerate your organisation\'s digital journey.',
          button_label: 'View grants', button_url: '/programmes', variant: 'banner',
        } },
      ],
    },
    {
      status: 'published', title: 'Who We Are', slug: 'who-we-are',
      blocks: [
        { collection: 'block_hero', sort: 1, item: {
          eyebrow: 'Who We Are', headline: 'About IMDA',
          subheading: 'The Info-communications Media Development Authority drives Singapore\'s digital transformation, develops talent, and builds a trusted, inclusive digital society.',
          variant: 'split',
        } },
        { collection: 'block_rich_text', sort: 2, item: {
          heading: 'Our Mission', align: 'left',
          body: '<p>We develop a vibrant infocomm media sector that creates good jobs and connects communities. We regulate to protect consumers while enabling innovation.</p><p>From nationwide digital infrastructure to enterprise transformation and digital inclusion, IMDA works across the ecosystem to ready Singapore for the future.</p>',
        } },
        { collection: 'block_card_grid', sort: 3, item: {
          heading: 'Our focus areas', columns: 3,
          cards: [
            { icon: '🌐', title: 'Digital Infrastructure', text: 'World-class connectivity and emerging tech foundations.' },
            { icon: '🎓', title: 'Talent & Skills', text: 'Building a deep pool of digital and media talent.' },
            { icon: '🤝', title: 'Digital Inclusion', text: 'Ensuring no one is left behind in our digital society.' },
          ],
        } },
      ],
    },
    {
      status: 'published', title: 'Programmes & Grants', slug: 'programmes',
      blocks: [
        { collection: 'block_hero', sort: 1, item: {
          eyebrow: 'Programmes & Grants', headline: 'Fuel your digital transformation',
          subheading: 'Support for enterprises, talent and the wider ecosystem at every stage of growth.',
          cta_label: 'See latest news', cta_url: '/news', variant: 'centered',
        } },
        { collection: 'block_card_grid', sort: 2, item: {
          heading: 'Find the right support', columns: 2,
          cards: [
            { icon: '🏢', title: 'SMEs Go Digital', text: 'Adopt digital solutions with pre-approved support.', url: '#' },
            { icon: '💡', title: 'Digital Leaders', text: 'Build digital capabilities to scale regionally.', url: '#' },
            { icon: '🎬', title: 'Media & Content', text: 'Grow Singapore\'s media and creative industries.', url: '#' },
            { icon: '🧑‍💻', title: 'TechSkills Accelerator', text: 'Reskill and place talent into tech roles.', url: '#' },
          ],
        } },
        { collection: 'block_cta', sort: 3, item: {
          heading: 'Not sure where to start?',
          text: 'Speak with our team to find the programme that fits your goals.',
          button_label: 'Contact us', button_url: '/news', variant: 'boxed',
        } },
      ],
    },
    {
      status: 'published', title: 'Regulations & Licensing', slug: 'regulations',
      blocks: [
        { collection: 'block_hero', sort: 1, item: {
          eyebrow: 'Regulations & Licensing', headline: 'Clear rules for a trusted digital ecosystem',
          subheading: 'We license and regulate the infocomm media sector to protect consumers, enable competition, and build trust in digital services.',
          variant: 'split',
        } },
        { collection: 'block_rich_text', sort: 2, item: {
          heading: 'What we regulate', align: 'left',
          body: '<p>IMDA administers legislation across telecommunications, media and data. Our frameworks balance consumer protection with room for innovation.</p><p>From spectrum and connectivity to content standards and online safety, we set the rules that keep Singapore\'s digital ecosystem fair and trusted.</p>',
        } },
        { collection: 'block_card_grid', sort: 3, item: {
          heading: 'Licensing areas', columns: 3,
          cards: [
            { icon: '📶', title: 'Telecommunications', text: 'Licences for network and service providers.' },
            { icon: '📺', title: 'Media & Broadcast', text: 'Standards and licensing for media content.' },
            { icon: '🔐', title: 'Data & Trust', text: 'Frameworks for data protection and online safety.' },
          ],
        } },
        { collection: 'block_cta', sort: 4, item: {
          heading: 'Need a licence?',
          text: 'Find the right licence for your business and apply online.',
          button_label: 'Explore licences', button_url: '/programmes', variant: 'banner',
        } },
      ],
    },
    {
      status: 'published', title: 'News & Resources', slug: 'news',
      blocks: [
        { collection: 'block_hero', sort: 1, item: {
          eyebrow: 'News & Resources', headline: 'Latest from IMDA',
          subheading: 'Announcements, media releases and resources for the infocomm media community.',
          variant: 'centered',
        } },
        { collection: 'block_card_grid', sort: 2, item: {
          heading: 'Highlights', columns: 3,
          cards: [
            { icon: '📰', title: 'Media Releases', text: 'Official announcements and statements.', url: '#' },
            { icon: '📊', title: 'Reports & Insights', text: 'Research on Singapore\'s digital economy.', url: '#' },
            { icon: '📅', title: 'Events', text: 'Conferences, workshops and industry events.', url: '#' },
          ],
        } },
        { collection: 'block_cta', sort: 3, item: {
          heading: 'Stay updated',
          text: 'Subscribe to receive the latest news and resources from IMDA.',
          button_label: 'Subscribe', button_url: '/who-we-are', variant: 'boxed',
        } },
      ],
    },
  ]

  let ok = true
  for (const page of pages) {
    const r = await api('POST', '/items/pages', page)
    if (!r) ok = false
  }
  console.log(ok ? '  ✅ pages + blocks seeded' : '  ⚠️  some pages failed (check M2A setup above)')
}

// ─── Main ────────────────────────────────────────────────────────────────────

async function main() {
  console.log(`\n🔗 Connecting to Directus at ${BASE_URL}\n`)

  console.log('📦 Creating core collections...')
  for (const col of CORE_COLLECTIONS) {
    const res = await api('POST', '/collections', col)
    console.log(res ? `  ✅ ${col.collection}` : `  ⏭️  ${col.collection} (may already exist)`)
  }

  console.log('\n🧱 Creating block collections...')
  for (const b of blockSchemas) {
    const res = await api('POST', '/collections', {
      collection: b.collection,
      schema: {},
      meta: { icon: b.icon, note: `Block: ${b.name}` },
      fields: b.fields,
    })
    console.log(res ? `  ✅ ${b.collection}` : `  ⏭️  ${b.collection} (may already exist)`)
  }

  console.log('\n🔗 Adding navigation dropdown fields...')
  await addNavigationDropdownFields()

  console.log('\n🔗 Creating pages.blocks many-to-any...')
  await createBlocksM2A()

  console.log('\n🔗 Creating file relations...')
  await createFileRelations()

  console.log('\n🔓 Setting public read permissions...')
  await setPublicPermissions()

  console.log('\n🌱 Seeding content...')
  await seedData()

  console.log('\n✨ Setup complete!\n')
  console.log('👉 Next: npm run dev  →  http://localhost:5173\n')
}

main().catch(console.error)
