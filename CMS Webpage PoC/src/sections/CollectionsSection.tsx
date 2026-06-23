import { Link } from 'react-router-dom'
import { SectionHeader } from '../components/ui/SectionHeader'
import { Skeleton } from '../components/ui/Skeleton'
import { assetUrl } from '../lib/assets'
import type { Category } from '../lib/types'

interface CollectionsSectionProps {
  title?: string
  subtitle?: string
  categories: Category[]
  loading: boolean
}

export function CollectionsSection({ title, subtitle, categories, loading }: CollectionsSectionProps) {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title={title ?? 'Our Collections'}
          subtitle={subtitle}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {loading
            ? Array.from({ length: 3 }).map((_, i) => (
                <Skeleton key={i} className="aspect-[3/4] w-full" />
              ))
            : categories.map((cat) => {
                const imgSrc = assetUrl(cat.image, { width: 600, height: 800, fit: 'cover' })
                return (
                  <Link
                    key={cat.id}
                    to={`/products?category=${cat.slug}`}
                    className="group relative overflow-hidden aspect-[3/4] block bg-surface-dark"
                  >
                    {imgSrc && (
                      <img
                        src={imgSrc}
                        alt={cat.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-transparent to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <h3 className="font-heading text-2xl text-white">{cat.name}</h3>
                      {cat.description && (
                        <p className="text-white/70 text-sm mt-1">{cat.description}</p>
                      )}
                      <span className="inline-block mt-3 text-xs uppercase tracking-widest text-accent border-b border-accent pb-0.5">
                        Shop Now
                      </span>
                    </div>
                  </Link>
                )
              })}
        </div>
      </div>
    </section>
  )
}
