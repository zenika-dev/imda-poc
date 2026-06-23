import { Link } from 'react-router-dom'
import { assetUrl } from '../../lib/assets'
import type { Product, Category } from '../../lib/types'

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const category = product.category as Category | undefined
  const imgSrc = assetUrl(product.image, { width: 600, height: 750, fit: 'cover' })

  return (
    <Link to={`/products`} className="group block">
      <div className="relative overflow-hidden bg-surface aspect-[3/4]">
        {imgSrc ? (
          <img
            src={imgSrc}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full bg-surface-dark flex items-center justify-center text-muted text-sm">
            No Image
          </div>
        )}
        {product.compare_at_price && product.compare_at_price > product.price && (
          <span className="absolute top-3 left-3 bg-accent text-white text-xs px-2 py-1 uppercase tracking-wide">
            Sale
          </span>
        )}
      </div>
      <div className="mt-3">
        {category && (
          <p className="text-xs uppercase tracking-widest text-muted mb-1">{category.name}</p>
        )}
        <h3 className="font-heading text-lg text-primary group-hover:text-accent transition-colors">
          {product.name}
        </h3>
        <div className="flex items-center gap-2 mt-1">
          <span className="text-primary font-medium">${product.price.toFixed(2)}</span>
          {product.compare_at_price && product.compare_at_price > product.price && (
            <span className="text-muted line-through text-sm">${product.compare_at_price.toFixed(2)}</span>
          )}
        </div>
      </div>
    </Link>
  )
}
