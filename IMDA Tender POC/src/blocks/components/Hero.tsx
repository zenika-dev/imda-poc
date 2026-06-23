import { Button } from '../../components/ui/Button'
import { Container } from '../../components/ui/Container'
import { assetUrl } from '../../lib/assets'
import type { BlockComponentProps, HeroBlock } from '../../lib/types'

export function Hero({ item }: BlockComponentProps) {
  const data = item as HeroBlock
  const variant = data.variant ?? 'centered'
  const img = assetUrl(data.image, { width: 1600, height: 900, fit: 'cover' })

  const cta = data.cta_label && (
    <Button to={data.cta_url || '#'} size="lg">{data.cta_label}</Button>
  )

  const eyebrow = data.eyebrow && (
    <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-accent">{data.eyebrow}</p>
  )

  // Split: text on the left, image on the right.
  if (variant === 'split') {
    return (
      <section className="bg-surface">
        <Container className="grid items-center gap-10 py-20 md:grid-cols-2">
          <div>
            {eyebrow}
            <h1 className="text-4xl font-semibold leading-tight md:text-5xl">{data.headline}</h1>
            {data.subheading && <p className="mt-6 text-lg text-text-muted">{data.subheading}</p>}
            {cta && <div className="mt-8">{cta}</div>}
          </div>
          {img && (
            <img src={img} alt={data.headline} className="rounded-base shadow-card" />
          )}
        </Container>
      </section>
    )
  }

  // Full-bleed and centered: image (if any) as background with overlay.
  const full = variant === 'full'
  return (
    <section
      className={`relative flex items-center ${full ? 'min-h-[80vh]' : 'min-h-[55vh]'} ${img ? '' : 'bg-primary text-primary-contrast'}`}
      style={img ? { backgroundImage: `url(${img})`, backgroundSize: 'cover', backgroundPosition: 'center' } : undefined}
    >
      {img && <div className="absolute inset-0 bg-primary/60" />}
      <Container className="relative py-20 text-center text-primary-contrast">
        <div className="mx-auto max-w-3xl">
          {eyebrow}
          <h1 className="text-4xl font-semibold leading-tight md:text-6xl">{data.headline}</h1>
          {data.subheading && <p className="mt-6 text-lg text-primary-contrast/85">{data.subheading}</p>}
          {cta && <div className="mt-8">{cta}</div>}
        </div>
      </Container>
    </section>
  )
}
