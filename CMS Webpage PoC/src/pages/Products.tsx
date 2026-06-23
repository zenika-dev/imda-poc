import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useCategories } from '../hooks/useCategories'
import { useProducts } from '../hooks/useProducts'
import { ProductCard } from '../components/ui/ProductCard'
import { SkeletonCard } from '../components/ui/Skeleton'
import type { Category } from '../lib/types'

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams()
  const { data: categories, loading: catsLoading } = useCategories()
  const [activeSlug, setActiveSlug] = useState<string | undefined>(() => searchParams.get('category') ?? undefined)
  const { data: products, loading: productsLoading } = useProducts({ categorySlug: activeSlug })

  // Keep URL in sync with active filter
  useEffect(() => {
    if (activeSlug) {
      setSearchParams({ category: activeSlug }, { replace: true })
    } else {
      setSearchParams({}, { replace: true })
    }
  }, [activeSlug, setSearchParams])

  const handleFilter = (slug: string | undefined) => {
    setActiveSlug(slug)
  }

  return (
    <main className="py-16 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-10">
          <h1 className="font-heading text-4xl md:text-5xl text-primary">Our Products</h1>
          <p className="text-muted mt-2">Discover our curated collection of furniture and décor.</p>
        </div>

        {/* Category filters */}
        <div className="flex flex-wrap gap-3 mb-10">
          <button
            onClick={() => handleFilter(undefined)}
            className={`px-5 py-2 text-sm uppercase tracking-widest transition-colors ${
              !activeSlug
                ? 'bg-primary text-white'
                : 'border border-surface-dark text-muted hover:border-primary hover:text-primary'
            }`}
          >
            All
          </button>
          {catsLoading ? (
            Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="px-5 py-2 bg-surface-dark animate-pulse rounded w-20 h-9" />
            ))
          ) : (
            categories.map((cat: Category) => (
              <button
                key={cat.id}
                onClick={() => handleFilter(cat.slug)}
                className={`px-5 py-2 text-sm uppercase tracking-widest transition-colors ${
                  activeSlug === cat.slug
                    ? 'bg-primary text-white'
                    : 'border border-surface-dark text-muted hover:border-primary hover:text-primary'
                }`}
              >
                {cat.name}
              </button>
            ))
          )}
        </div>

        {/* Products grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {productsLoading
            ? Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} />)
            : products.length === 0
            ? (
              <div className="col-span-full py-20 text-center text-muted">
                <p className="text-lg">No products found.</p>
              </div>
            )
            : products.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </div>
    </main>
  )
}
