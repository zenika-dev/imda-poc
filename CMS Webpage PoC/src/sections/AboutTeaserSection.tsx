import { Button } from '../components/ui/Button'
import { assetUrl } from '../lib/assets'
import type { HomePage } from '../lib/types'

interface AboutTeaserSectionProps {
  data: HomePage
}

export function AboutTeaserSection({ data }: AboutTeaserSectionProps) {
  const imgSrc = assetUrl(data.about_teaser_image, { width: 800, height: 700, fit: 'cover' })

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="aspect-[4/5] overflow-hidden bg-surface-dark">
            {imgSrc ? (
              <img
                src={imgSrc}
                alt="About us"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-surface-dark" />
            )}
          </div>

          {/* Text */}
          <div className="lg:pl-8">
            <p className="text-xs uppercase tracking-widest text-accent mb-4">Our Story</p>
            <h2 className="font-heading text-4xl md:text-5xl text-primary font-medium leading-tight mb-6">
              {data.about_teaser_headline ?? 'Crafted with Purpose'}
            </h2>
            {data.about_teaser_text && (
              <p className="text-muted leading-relaxed mb-8">{data.about_teaser_text}</p>
            )}
            <Button to="/about" variant="primary" size="md">
              {data.about_teaser_cta ?? 'Learn More'}
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
