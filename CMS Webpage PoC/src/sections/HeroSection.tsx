import { Button } from '../components/ui/Button'
import { assetUrl } from '../lib/assets'
import type { HomePage } from '../lib/types'

interface HeroSectionProps {
  data: HomePage
}

export function HeroSection({ data }: HeroSectionProps) {
  const bgSrc = assetUrl(data.hero_image, { width: 1920, height: 900, fit: 'cover' })

  return (
    <section
      className="relative min-h-[85vh] flex items-center justify-start bg-surface-dark overflow-hidden"
      style={bgSrc ? { backgroundImage: `url(${bgSrc})`, backgroundSize: 'cover', backgroundPosition: 'center' } : undefined}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-primary/40" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="max-w-xl">
          <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl text-white font-medium leading-tight mb-6">
            {data.hero_headline}
          </h1>
          {data.hero_subheading && (
            <p className="text-white/80 text-lg mb-8 leading-relaxed">{data.hero_subheading}</p>
          )}
          {data.hero_cta_label && (
            <Button
              to={data.hero_cta_link ?? '/products'}
              variant="outline"
              size="lg"
              className="border-white text-white hover:bg-white hover:text-primary"
            >
              {data.hero_cta_label}
            </Button>
          )}
        </div>
      </div>
    </section>
  )
}
