// TypeScript types matching Directus collections

export interface DirectusFile {
  id: string
  filename_download: string
  title?: string
  type: string
  width?: number
  height?: number
}

// ─── Singletons ───────────────────────────────────────────────────────────────

export interface Settings {
  site_name: string
  tagline?: string
  logo?: string | DirectusFile
  favicon?: string | DirectusFile
  footer_copyright?: string
  footer_tagline?: string
  social_instagram?: string
  social_facebook?: string
  social_pinterest?: string
}

export interface HomePage {
  hero_headline: string
  hero_subheading?: string
  hero_image?: string | DirectusFile
  hero_cta_label?: string
  hero_cta_link?: string
  collections_title?: string
  collections_subtitle?: string
  featured_title?: string
  about_teaser_headline?: string
  about_teaser_text?: string
  about_teaser_image?: string | DirectusFile
  about_teaser_cta?: string
  features_title?: string
  testimonials_title?: string
}

export interface AboutPage {
  hero_headline?: string
  hero_image?: string | DirectusFile
  story_headline?: string
  story_text?: string
  mission_headline?: string
  mission_text?: string
  team_title?: string
}

// ─── Regular Collections ──────────────────────────────────────────────────────

export interface Category {
  id: number
  name: string
  slug: string
  image?: string | DirectusFile
  description?: string
  sort?: number
  status: 'published' | 'draft'
}

export interface Product {
  id: number
  name: string
  slug: string
  description?: string
  price: number
  compare_at_price?: number
  image?: string | DirectusFile
  gallery?: ProductFile[]
  category?: number | Category
  featured: boolean
  status: 'published' | 'draft' | 'archived'
  sort?: number
}

export interface ProductFile {
  id: number
  products_id: number
  directus_files_id: string | DirectusFile
}

export interface Feature {
  id: number
  icon: string
  title: string
  description?: string
  sort?: number
}

export interface Testimonial {
  id: number
  author_name: string
  author_role?: string
  quote: string
  avatar?: string | DirectusFile
  rating?: number
  sort?: number
}

export interface TeamMember {
  id: number
  name: string
  role?: string
  bio?: string
  photo?: string | DirectusFile
  sort?: number
}

// ─── SDK Schema ───────────────────────────────────────────────────────────────

export interface Schema {
  settings: Settings
  home_page: HomePage
  about_page: AboutPage
  categories: Category[]
  products: Product[]
  features: Feature[]
  testimonials: Testimonial[]
  team_members: TeamMember[]
}
