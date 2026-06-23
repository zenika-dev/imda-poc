#!/usr/bin/env node
/**
 * Directus Collection Setup Script
 * Run: DIRECTUS_TOKEN=xxx npm run setup:directus
 */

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

// ─── Collections with fields bundled in creation payload ───────────────────────
// Including schema:{} forces Directus to create the actual DB table.
// Including fields[] creates all fields atomically in one request.

const COLLECTIONS = [
  // ── Singletons ──────────────────────────────────────────────────────────────
  {
    collection: 'settings',
    schema: {},
    meta: { singleton: true, icon: 'settings', note: 'Global site settings' },
    fields: [
      { field: 'site_name', type: 'string', meta: { interface: 'input' } },
      { field: 'tagline', type: 'string', meta: { interface: 'input' } },
      { field: 'logo', type: 'uuid', schema: {}, meta: { interface: 'file-image', special: ['file'] } },
      { field: 'favicon', type: 'uuid', schema: {}, meta: { interface: 'file-image', special: ['file'] } },
      { field: 'footer_copyright', type: 'string', meta: { interface: 'input' } },
      { field: 'footer_tagline', type: 'text', meta: { interface: 'input-multiline' } },
      { field: 'social_instagram', type: 'string', meta: { interface: 'input' } },
      { field: 'social_facebook', type: 'string', meta: { interface: 'input' } },
      { field: 'social_pinterest', type: 'string', meta: { interface: 'input' } },
    ],
  },
  {
    collection: 'home_page',
    schema: {},
    meta: { singleton: true, icon: 'home', note: 'Home page content' },
    fields: [
      { field: 'hero_headline', type: 'string', meta: { interface: 'input' } },
      { field: 'hero_subheading', type: 'text', meta: { interface: 'input-multiline' } },
      { field: 'hero_image', type: 'uuid', schema: {}, meta: { interface: 'file-image', special: ['file'] } },
      { field: 'hero_cta_label', type: 'string', meta: { interface: 'input' } },
      { field: 'hero_cta_link', type: 'string', meta: { interface: 'input' } },
      { field: 'collections_title', type: 'string', meta: { interface: 'input' } },
      { field: 'collections_subtitle', type: 'text', meta: { interface: 'input-multiline' } },
      { field: 'featured_title', type: 'string', meta: { interface: 'input' } },
      { field: 'about_teaser_headline', type: 'string', meta: { interface: 'input' } },
      { field: 'about_teaser_text', type: 'text', meta: { interface: 'input-multiline' } },
      { field: 'about_teaser_image', type: 'uuid', schema: {}, meta: { interface: 'file-image', special: ['file'] } },
      { field: 'about_teaser_cta', type: 'string', meta: { interface: 'input' } },
      { field: 'features_title', type: 'string', meta: { interface: 'input' } },
      { field: 'testimonials_title', type: 'string', meta: { interface: 'input' } },
    ],
  },
  {
    collection: 'about_page',
    schema: {},
    meta: { singleton: true, icon: 'info', note: 'About page content' },
    fields: [
      { field: 'hero_headline', type: 'string', meta: { interface: 'input' } },
      { field: 'hero_image', type: 'uuid', schema: {}, meta: { interface: 'file-image', special: ['file'] } },
      { field: 'story_headline', type: 'string', meta: { interface: 'input' } },
      { field: 'story_text', type: 'text', meta: { interface: 'input-rich-text-html' } },
      { field: 'mission_headline', type: 'string', meta: { interface: 'input' } },
      { field: 'mission_text', type: 'text', meta: { interface: 'input-rich-text-html' } },
      { field: 'team_title', type: 'string', meta: { interface: 'input' } },
    ],
  },
  // ── Regular Collections ──────────────────────────────────────────────────────
  {
    collection: 'categories',
    schema: {},
    meta: { icon: 'category', sort_field: 'sort' },
    fields: [
      { field: 'status', type: 'string', schema: { default_value: 'published' }, meta: { interface: 'select-dropdown', options: { choices: [{ text: 'Published', value: 'published' }, { text: 'Draft', value: 'draft' }] } } },
      { field: 'sort', type: 'integer', meta: { interface: 'input', hidden: true } },
      { field: 'name', type: 'string', meta: { interface: 'input' } },
      { field: 'slug', type: 'string', meta: { interface: 'input', note: 'URL-safe e.g. living-room' } },
      { field: 'image', type: 'uuid', schema: {}, meta: { interface: 'file-image', special: ['file'] } },
      { field: 'description', type: 'text', meta: { interface: 'input-multiline' } },
    ],
  },
  {
    collection: 'products',
    schema: {},
    meta: { icon: 'shopping_bag', sort_field: 'sort' },
    fields: [
      { field: 'status', type: 'string', schema: { default_value: 'published' }, meta: { interface: 'select-dropdown', options: { choices: [{ text: 'Published', value: 'published' }, { text: 'Draft', value: 'draft' }, { text: 'Archived', value: 'archived' }] } } },
      { field: 'sort', type: 'integer', meta: { interface: 'input', hidden: true } },
      { field: 'featured', type: 'boolean', schema: { default_value: false }, meta: { interface: 'boolean' } },
      { field: 'name', type: 'string', meta: { interface: 'input' } },
      { field: 'slug', type: 'string', meta: { interface: 'input' } },
      { field: 'description', type: 'text', meta: { interface: 'input-rich-text-html' } },
      { field: 'price', type: 'decimal', schema: {}, meta: { interface: 'input' } },
      { field: 'compare_at_price', type: 'decimal', schema: {}, meta: { interface: 'input', note: 'Original price for showing discount' } },
      { field: 'image', type: 'uuid', schema: {}, meta: { interface: 'file-image', special: ['file'] } },
    ],
  },
  {
    collection: 'features',
    schema: {},
    meta: { icon: 'star', sort_field: 'sort' },
    fields: [
      { field: 'sort', type: 'integer', meta: { interface: 'input', hidden: true } },
      { field: 'icon', type: 'string', meta: { interface: 'input', note: 'One of: truck, star, shield, refresh, heart, support' } },
      { field: 'title', type: 'string', meta: { interface: 'input' } },
      { field: 'description', type: 'text', meta: { interface: 'input-multiline' } },
    ],
  },
  {
    collection: 'testimonials',
    schema: {},
    meta: { icon: 'format_quote', sort_field: 'sort' },
    fields: [
      { field: 'sort', type: 'integer', meta: { interface: 'input', hidden: true } },
      { field: 'author_name', type: 'string', meta: { interface: 'input' } },
      { field: 'author_role', type: 'string', meta: { interface: 'input' } },
      { field: 'quote', type: 'text', meta: { interface: 'input-multiline' } },
      { field: 'avatar', type: 'uuid', schema: {}, meta: { interface: 'file-image', special: ['file'] } },
      { field: 'rating', type: 'integer', schema: { default_value: 5 }, meta: { interface: 'input', note: '1-5' } },
    ],
  },
  {
    collection: 'team_members',
    schema: {},
    meta: { icon: 'people', sort_field: 'sort' },
    fields: [
      { field: 'sort', type: 'integer', meta: { interface: 'input', hidden: true } },
      { field: 'name', type: 'string', meta: { interface: 'input' } },
      { field: 'role', type: 'string', meta: { interface: 'input' } },
      { field: 'bio', type: 'text', meta: { interface: 'input-multiline' } },
      { field: 'photo', type: 'uuid', schema: {}, meta: { interface: 'file-image', special: ['file'] } },
    ],
  },
]

// ─── File relations ──────────────────────────────────────────────────────────────
// Inline `special:['file']` fields create the column + metadata but NOT the M2O
// relation/FK to directus_files. These must be registered explicitly via POST /relations.

const FILE_FIELDS = {
  settings: ['logo', 'favicon'],
  home_page: ['hero_image', 'about_teaser_image'],
  about_page: ['hero_image'],
  categories: ['image'],
  products: ['image'],
  testimonials: ['avatar'],
  team_members: ['photo'],
}

async function createFileRelations() {
  for (const [collection, fields] of Object.entries(FILE_FIELDS)) {
    for (const field of fields) {
      const res = await api('POST', '/relations', {
        collection,
        field,
        related_collection: 'directus_files',
        schema: { on_delete: 'SET NULL' },
        meta: { many_collection: collection, many_field: field, one_collection: 'directus_files' },
      })
      console.log(res ? `  ✅ ${collection}.${field} → directus_files (file)` : `  ⏭️  ${collection}.${field} → directus_files (file)`)
    }
  }
}

// ─── Relations ─────────────────────────────────────────────────────────────────

async function createRelations() {
  // products.category → categories (M2O)
  let res = await api('POST', '/fields/products', {
    field: 'category',
    type: 'integer',
    schema: {},
    meta: { interface: 'select-dropdown-m2o', special: ['m2o'] },
  })
  console.log(res ? '  ✅ products.category field' : '  ⏭️  products.category field')

  res = await api('POST', '/relations', {
    collection: 'products',
    field: 'category',
    related_collection: 'categories',
    schema: { on_delete: 'SET NULL' },
    meta: { many_collection: 'products', many_field: 'category', one_collection: 'categories' },
  })
  console.log(res ? '  ✅ products.category → categories (M2O)' : '  ⏭️  products.category → categories (M2O)')

  // products ↔ directus_files (M2M via products_files)
  res = await api('POST', '/fields/products', {
    field: 'gallery',
    type: 'alias',
    meta: { interface: 'files', special: ['files'] },
  })
  console.log(res ? '  ✅ products.gallery (M2M)' : '  ⏭️  products.gallery (M2M)')
}

// ─── Public permissions ─────────────────────────────────────────────────────────

const PUBLIC_COLLECTIONS = [
  'settings', 'home_page', 'about_page',
  'categories', 'products', 'features', 'testimonials', 'team_members',
  'products_files', 'directus_files',
]

// Directus v11: permissions must reference a policy ID, not role.
// Public policy = abf8a154-5b1c-4a46-ac9c-7300570f4f17 ($t:public_label)
const PUBLIC_POLICY_ID = 'abf8a154-5b1c-4a46-ac9c-7300570f4f17'

async function setPublicPermissions() {
  for (const collection of PUBLIC_COLLECTIONS) {
    const res = await api('POST', '/permissions', {
      collection,
      action: 'read',
      policy: PUBLIC_POLICY_ID,
      permissions: {},
      fields: ['*'],
    })
    console.log(res ? `  ✅ ${collection} (public read)` : `  ⏭️  ${collection}`)
  }
}

// ─── Seed data ─────────────────────────────────────────────────────────────────

async function seedData() {
  // Singletons in Directus v11: use PATCH with the singleton's auto-created row ID (always 1)
  let res = await api('PATCH', '/items/settings/1', {
    site_name: 'Luminate',
    tagline: 'Refined Furniture for Modern Living',
    footer_copyright: `© ${new Date().getFullYear()} Luminate. All rights reserved.`,
    footer_tagline: 'Curating beautiful furniture and décor for homes that inspire.',
    social_instagram: 'https://instagram.com',
    social_facebook: 'https://facebook.com',
    social_pinterest: 'https://pinterest.com',
  })
  console.log(res ? '  ✅ settings seeded' : '  ⏭️  settings')

  res = await api('PATCH', '/items/home_page/1', {
    hero_headline: 'Elevate Your Living Space',
    hero_subheading: 'Discover handcrafted furniture and décor that transforms every room into a sanctuary.',
    hero_cta_label: 'Shop Now',
    hero_cta_link: '/products',
    collections_title: 'Our Collections',
    collections_subtitle: 'Explore our carefully curated categories, each designed with a distinct aesthetic in mind.',
    featured_title: 'Featured Products',
    about_teaser_headline: 'Crafted with Purpose, Designed to Last',
    about_teaser_text: 'Every piece in our collection is thoughtfully designed and built to stand the test of time. We partner with skilled artisans who share our passion for quality and sustainability.',
    about_teaser_cta: 'Our Story',
    features_title: 'Why Choose Luminate',
    testimonials_title: 'What Our Customers Say',
  })
  console.log(res ? '  ✅ home_page seeded' : '  ⏭️  home_page')

  res = await api('PATCH', '/items/about_page/1', {
    hero_headline: 'About Luminate',
    story_headline: 'Our Story',
    story_text: '<p>Founded in 2015, Luminate began as a small studio dedicated to bringing thoughtfully designed furniture to modern homes. What started as a passion project quickly grew into a beloved brand trusted by thousands of homeowners.</p><p>We believe that great design should be accessible — that beautiful, well-crafted pieces can transform not just a room, but the way you live in it.</p>',
    mission_headline: 'Our Mission',
    mission_text: '<p>Our mission is simple: create furniture that marries form and function, built to last generations. We work exclusively with sustainable materials and ethical manufacturing partners who share our values.</p><p>Every piece carries a promise of quality, backed by our lifetime craftsmanship guarantee.</p>',
    team_title: 'Meet the Team',
  })
  console.log(res ? '  ✅ about_page seeded' : '  ⏭️  about_page')

  // categories — fetch IDs after creation for product FK linking
  const cats = await api('POST', '/items/categories', [
    { name: 'Living Room', slug: 'living-room', description: 'Sofas, armchairs, coffee tables and more.', status: 'published', sort: 1 },
    { name: 'Bedroom', slug: 'bedroom', description: 'Beds, nightstands and bedroom essentials.', status: 'published', sort: 2 },
    { name: 'Dining', slug: 'dining', description: 'Dining tables, chairs and sideboards.', status: 'published', sort: 3 },
  ])
  console.log(cats ? '  ✅ categories seeded' : '  ⏭️  categories')

  // Fetch actual category IDs (sorted by sort field to get [living-room, bedroom, dining] order)
  const catsData = await api('GET', '/items/categories?sort=sort&fields=id,slug')
  const catIds = catsData?.data?.map(c => c.id) ?? [1, 2, 3]

  // products — seed one by one to avoid batch FK resolution issues
  const productList = [
    { name: 'Aria Sofa', slug: 'aria-sofa', price: 1299, compare_at_price: 1599, category: catIds[0], featured: true, status: 'published', sort: 1, description: '<p>A contemporary sofa with clean lines and premium upholstery.</p>' },
    { name: 'Ember Armchair', slug: 'ember-armchair', price: 649, category: catIds[0], featured: true, status: 'published', sort: 2 },
    { name: 'Oak Coffee Table', slug: 'oak-coffee-table', price: 449, compare_at_price: 549, category: catIds[0], featured: false, status: 'published', sort: 3 },
    { name: 'Linen Bed Frame', slug: 'linen-bed-frame', price: 899, category: catIds[1], featured: true, status: 'published', sort: 4 },
    { name: 'Walnut Nightstand', slug: 'walnut-nightstand', price: 299, category: catIds[1], featured: false, status: 'published', sort: 5 },
    { name: 'Canvas Dining Table', slug: 'canvas-dining-table', price: 1149, compare_at_price: 1349, category: catIds[2], featured: true, status: 'published', sort: 6 },
    { name: 'Windsor Dining Chair', slug: 'windsor-dining-chair', price: 199, category: catIds[2], featured: false, status: 'published', sort: 7 },
    { name: 'Marble Sideboard', slug: 'marble-sideboard', price: 749, category: catIds[2], featured: false, status: 'published', sort: 8 },
  ]
  let allOk = true
  for (const product of productList) {
    const r = await api('POST', '/items/products', product)
    if (!r) allOk = false
  }
  console.log(allOk ? '  ✅ products seeded' : '  ⚠️  some products failed')

  res = await api('POST', '/items/features', [
    { icon: 'truck', title: 'Free Delivery', description: 'Complimentary delivery on all orders over $500, with white-glove installation available.', sort: 1 },
    { icon: 'shield', title: 'Quality Guarantee', description: 'Every piece is backed by our lifetime craftsmanship guarantee.', sort: 2 },
    { icon: 'refresh', title: 'Easy Returns', description: '30-day hassle-free returns. If you\'re not in love with your piece, we\'ll make it right.', sort: 3 },
    { icon: 'star', title: 'Curated Design', description: 'Our in-house designers handpick every product to ensure it meets our exacting aesthetic standards.', sort: 4 },
    { icon: 'heart', title: 'Sustainably Made', description: 'We partner only with manufacturers who use responsibly sourced materials and ethical practices.', sort: 5 },
    { icon: 'support', title: '24/7 Support', description: 'Our dedicated team is always here to help — from choosing the right piece to post-purchase care.', sort: 6 },
  ])
  console.log(res ? '  ✅ features seeded' : '  ⏭️  features')

  res = await api('POST', '/items/testimonials', [
    { author_name: 'Sarah M.', author_role: 'Interior Designer', quote: 'The Aria Sofa completely transformed my living room. The quality is exceptional — it feels like a piece that will last decades.', rating: 5, sort: 1 },
    { author_name: 'James T.', author_role: 'Homeowner', quote: 'I was initially hesitant to buy furniture online, but Luminate exceeded every expectation. Delivery was seamless and the table is stunning.', rating: 5, sort: 2 },
    { author_name: 'Priya K.', author_role: 'Architect', quote: 'I recommend Luminate to all my clients. The attention to detail and the use of sustainable materials aligns perfectly with modern design values.', rating: 5, sort: 3 },
  ])
  console.log(res ? '  ✅ testimonials seeded' : '  ⏭️  testimonials')

  res = await api('POST', '/items/team_members', [
    { name: 'Elena Vasquez', role: 'Founder & Creative Director', bio: 'With a background in industrial design, Elena founded Luminate to bring her vision of accessible, beautiful furniture to life.', sort: 1 },
    { name: 'Marcus Chen', role: 'Head of Product', bio: 'Marcus oversees the entire product lifecycle — from initial sketches to the final piece arriving at your door.', sort: 2 },
    { name: 'Amara Obi', role: 'Lead Designer', bio: 'Amara brings a global perspective to every design, drawing inspiration from her travels across Europe and West Africa.', sort: 3 },
  ])
  console.log(res ? '  ✅ team_members seeded' : '  ⏭️  team_members')
}

// ─── Main ──────────────────────────────────────────────────────────────────────

async function main() {
  console.log(`\n🔗 Connecting to Directus at ${BASE_URL}\n`)

  console.log('📦 Creating collections (with fields)...')
  for (const col of COLLECTIONS) {
    const res = await api('POST', '/collections', col)
    if (res) {
      const fieldNames = (col.fields || []).map(f => f.field)
      console.log(`  ✅ ${col.collection} [${fieldNames.join(', ')}]`)
    } else {
      console.log(`  ⏭️  ${col.collection} (may already exist)`)
    }
  }

  console.log('\n🔗 Creating file relations...')
  await createFileRelations()

  console.log('\n🔗 Creating relations...')
  await createRelations()

  console.log('\n🔓 Setting public read permissions...')
  await setPublicPermissions()

  console.log('\n🌱 Seeding sample data...')
  await seedData()

  console.log('\n✨ Setup complete!\n')
  console.log('👉 Next steps:')
  console.log('   1. Open http://localhost:8055/admin to add images')
  console.log('   2. Run: npm run dev')
  console.log('   3. Visit http://localhost:5173\n')
}

main().catch(console.error)
