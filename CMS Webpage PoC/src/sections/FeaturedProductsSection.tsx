import { SectionHeader } from '../components/ui/SectionHeader'
import { ProductCard } from '../components/ui/ProductCard'
import { SkeletonCard } from '../components/ui/Skeleton'
import { Button } from '../components/ui/Button'
import type { Product } from '../lib/types'

interface FeaturedProductsSectionProps {
  title?: string
  products: Product[]
  loading: boolean
}

export function FeaturedProductsSection({ title, products, loading }: FeaturedProductsSectionProps) {
  return (
    <section className="py-20 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader title={title ?? 'Featured Products'} />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {loading
            ? Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} />)
            : products.slice(0, 8).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
        </div>

        {!loading && (
          <div className="text-center mt-12">
            <Button to="/products" variant="outline" size="md">
              View All Products
            </Button>
          </div>
        )}
      </div>
    </section>
  )
}
